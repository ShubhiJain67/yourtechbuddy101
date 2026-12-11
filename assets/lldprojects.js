/* LLD projects: full walkthroughs of the common machine coding / LLD interview problems.
   Each project: requirements (FR, NFR), questions to ask, entities, design patterns, must-know points, and runnable Java for the core.
   project.mock is the slug of its AI mock interview (practice/session.html?p=<slug>); project.gh a folder in the course repo. */
(function () {
  window.YTBLLDProjects = {
    "key": "projects",
    "title": "Projects",
    "short": "Projects",
    "intro": "Real LLD interview problems, start to finish: requirements, questions to ask, entities, patterns, the traps, and code for the core. Try each one yourself first.",
    "items": [
      {
        "key": "parking-lot",
        "name": "Parking Lot",
        "line": "A multi-floor lot with different spot sizes, tickets at the gate and fees at exit.",
        "project": {
          "difficulty": "Easy",
          "mock": "parking-lot",
          "gh": "projects/parkinglot",
          "fr": [
            "Park a vehicle (bike, car, truck) in a spot that fits it and issue a ticket",
            "Exit with the ticket and pay a fee based on time parked",
            "Show how many free spots of each size are left",
            "Support several floors and several entry/exit gates"
          ],
          "nfr": [
            "Two cars arriving at once must never get the same spot",
            "Finding a spot should be fast even with thousands of spots",
            "Pricing rules must be easy to change without touching the lot"
          ],
          "questions": [
            "Which vehicle types and spot sizes are there? Can a bike use a car spot?",
            "How is the fee calculated: per hour, flat rate, different on weekends?",
            "How many floors and gates? Is there a display board of free spots?",
            "What happens when the lot is full? Do we need reservations or EV charging?",
            "How is payment done: cash, card, UPI at the gate?"
          ],
          "entities": [
            {
              "name": "ParkingLot",
              "info": "Owns the floors and spots, parks and releases vehicles"
            },
            {
              "name": "Floor / Spot",
              "info": "A spot has a size and holds at most one vehicle"
            },
            {
              "name": "Vehicle",
              "info": "A plate and a size"
            },
            {
              "name": "Ticket",
              "info": "Vehicle, spot and entry time; returned at exit"
            },
            {
              "name": "PricingStrategy",
              "info": "Turns time parked into a fee"
            },
            {
              "name": "SpotFinder",
              "info": "Decides which free spot a vehicle gets"
            }
          ],
          "patterns": [
            {
              "name": "Strategy",
              "why": "Pricing (hourly, flat, weekend) and spot choice (smallest fit, nearest gate) are swappable"
            },
            {
              "name": "Factory",
              "why": "Create the right Vehicle or Spot from a type"
            },
            {
              "name": "Singleton",
              "why": "One ParkingLot per building, if the interviewer wants a single entry point"
            },
            {
              "name": "Observer",
              "why": "Update the free-spot display board when a spot changes"
            }
          ],
          "must": [
            "Make park() thread-safe: lock the spot (or the find-and-take step), never just check then take",
            "Ticket stores entry time; the fee is computed at exit, not stored",
            "Keep free spots per size in a set or queue so finding one is O(1), not a scan",
            "A bike may fit a bigger spot but a truck never fits a small one: write that rule in one place",
            "Lost ticket and full-lot cases are common follow-ups"
          ],
          "impl": {
            "title": "Park with a spot strategy, exit with a pricing strategy",
            "java": "import java.util.*;\n\nenum Size { SMALL, MEDIUM, LARGE }\n\nclass Spot {\n    final String id; final Size size; Vehicle parked;\n    Spot(String id, Size size) { this.id = id; this.size = size; }\n    boolean fits(Vehicle v) { return parked == null && size.ordinal() >= v.size.ordinal(); }\n}\n\nclass Vehicle {\n    final String plate; final Size size;\n    Vehicle(String plate, Size size) { this.plate = plate; this.size = size; }\n}\n\nclass Ticket {\n    final String id; final Vehicle vehicle; final Spot spot; final long entryHour;\n    Ticket(String id, Vehicle v, Spot s, long h) { this.id = id; vehicle = v; spot = s; entryHour = h; }\n}\n\ninterface PricingStrategy { int fee(Size size, long hours); }        // Strategy: swap pricing rules\nclass HourlyPricing implements PricingStrategy {\n    public int fee(Size s, long h) { int rate = new int[]{20, 40, 60}[s.ordinal()]; return (int) Math.max(1, h) * rate; }\n}\n\ninterface SpotFinder { Optional<Spot> find(List<Spot> spots, Vehicle v); }  // Strategy: how a spot is chosen\nclass SmallestFirst implements SpotFinder {\n    public Optional<Spot> find(List<Spot> spots, Vehicle v) {\n        return spots.stream().filter(s -> s.fits(v)).min(Comparator.comparing(s -> s.size));\n    }\n}\n\nclass ParkingLot {\n    private final List<Spot> spots; private final Map<String, Ticket> active = new HashMap<>();\n    private final PricingStrategy pricing; private final SpotFinder finder; private int next = 1;\n    ParkingLot(List<Spot> spots, PricingStrategy p, SpotFinder f) { this.spots = spots; pricing = p; finder = f; }\n\n    synchronized Ticket park(Vehicle v, long hour) {       // synchronized: two cars can't get the same spot\n        Spot s = finder.find(spots, v).orElseThrow(() -> new IllegalStateException(\"Lot full for \" + v.size));\n        s.parked = v;\n        Ticket t = new Ticket(\"T\" + next++, v, s, hour);\n        active.put(t.id, t);\n        return t;\n    }\n    synchronized int exit(String ticketId, long hour) {\n        Ticket t = active.remove(ticketId);\n        if (t == null) throw new IllegalArgumentException(\"Unknown ticket\");\n        t.spot.parked = null;\n        return pricing.fee(t.vehicle.size, hour - t.entryHour);\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        List<Spot> spots = List.of(new Spot(\"S1\", Size.SMALL), new Spot(\"M1\", Size.MEDIUM), new Spot(\"L1\", Size.LARGE));\n        ParkingLot lot = new ParkingLot(new ArrayList<>(spots), new HourlyPricing(), new SmallestFirst());\n        Ticket bike = lot.park(new Vehicle(\"BIKE-1\", Size.SMALL), 9);\n        Ticket car = lot.park(new Vehicle(\"CAR-1\", Size.MEDIUM), 9);\n        System.out.println(bike.vehicle.plate + \" -> \" + bike.spot.id + \", \" + car.vehicle.plate + \" -> \" + car.spot.id);\n        System.out.println(\"Car pays \" + lot.exit(car.id, 12));      // 3 hours x 40\n        try { lot.park(new Vehicle(\"TRUCK-1\", Size.LARGE), 10); lot.park(new Vehicle(\"TRUCK-2\", Size.LARGE), 10); }\n        catch (IllegalStateException e) { System.out.println(e.getMessage()); }\n    }\n}"
          }
        }
      },
      {
        "key": "lru-cache",
        "name": "LRU Cache",
        "line": "A fixed-size cache that throws out the least recently used item when it is full.",
        "project": {
          "difficulty": "Easy",
          "mock": "lru-cache",
          "gh": "projects/lrucache",
          "fr": [
            "get(key) returns the value or nothing, and marks the key as recently used",
            "put(key, value) adds or updates, and marks it as recently used",
            "When full, evict the least recently used key before adding a new one"
          ],
          "nfr": [
            "get and put must both be O(1)",
            "Safe to use from several threads",
            "Capacity is fixed when the cache is created"
          ],
          "questions": [
            "What is the capacity, and is it in number of items or bytes?",
            "Do entries also expire after a time (TTL)?",
            "Single-threaded or used by many threads at once?",
            "Should eviction tell anyone (a callback or a metric)?",
            "Is LFU (least frequently used) also needed, or only LRU?"
          ],
          "entities": [
            {
              "name": "LRUCache",
              "info": "The public get / put API"
            },
            {
              "name": "HashMap<key, Node>",
              "info": "Finds a node in O(1)"
            },
            {
              "name": "Doubly linked list",
              "info": "Order of use: most recent at the head, least recent at the tail"
            },
            {
              "name": "Node",
              "info": "Key, value, prev and next pointers"
            }
          ],
          "patterns": [
            {
              "name": "Strategy",
              "why": "Make the eviction policy (LRU, LFU, FIFO) pluggable if the interviewer asks for more than one"
            },
            {
              "name": "Decorator",
              "why": "Add TTL, metrics or logging around a basic cache without changing it"
            }
          ],
          "must": [
            "HashMap alone cannot tell you the oldest key; the linked list alone cannot find a key fast. You need both",
            "Use dummy head and tail nodes so there are no null checks when adding or removing",
            "Store the key inside the node, so eviction can also remove it from the map",
            "Synchronize get and put (or use a lock): get also changes the list order, so it is a write too",
            "LinkedHashMap with accessOrder=true is the one-line answer; say you know it, then build it by hand"
          ],
          "impl": {
            "title": "HashMap plus a doubly linked list, both operations O(1)",
            "java": "import java.util.HashMap;\nimport java.util.Map;\n\nclass LRUCache<K, V> {\n    private class Node { K key; V val; Node prev, next; Node(K k, V v) { key = k; val = v; } }\n    private final int capacity;\n    private final Map<K, Node> map = new HashMap<>();\n    private final Node head = new Node(null, null), tail = new Node(null, null);   // sentinels: no null checks\n\n    LRUCache(int capacity) { this.capacity = capacity; head.next = tail; tail.prev = head; }\n\n    public synchronized V get(K key) {\n        Node n = map.get(key);\n        if (n == null) return null;\n        moveToFront(n);                       // used now, so it's the most recent\n        return n.val;\n    }\n\n    public synchronized void put(K key, V val) {\n        Node n = map.get(key);\n        if (n != null) { n.val = val; moveToFront(n); return; }\n        if (map.size() == capacity) {         // evict the least recently used: the one just before tail\n            Node lru = tail.prev;\n            unlink(lru);\n            map.remove(lru.key);\n            System.out.println(\"evicted \" + lru.key);\n        }\n        n = new Node(key, val);\n        map.put(key, n);\n        addFront(n);\n    }\n\n    private void unlink(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }\n    private void addFront(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }\n    private void moveToFront(Node n) { unlink(n); addFront(n); }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        LRUCache<String, Integer> cache = new LRUCache<>(2);\n        cache.put(\"a\", 1);\n        cache.put(\"b\", 2);\n        cache.get(\"a\");               // a is now most recent\n        cache.put(\"c\", 3);            // evicts b\n        System.out.println(\"a=\" + cache.get(\"a\") + \" b=\" + cache.get(\"b\") + \" c=\" + cache.get(\"c\"));\n    }\n}"
          }
        }
      },
      {
        "key": "tic-tac-toe",
        "name": "Tic-Tac-Toe",
        "line": "Two players take turns on an N x N board; three in a row wins.",
        "project": {
          "difficulty": "Easy",
          "mock": "tic-tac-toe",
          "gh": "projects/tictactoe",
          "fr": [
            "Two players take turns placing X and O",
            "Reject moves outside the board or on a taken cell",
            "Detect a win (row, column, either diagonal) or a draw",
            "Support boards bigger than 3 x 3"
          ],
          "nfr": [
            "Checking for a win after a move should be O(1), not a scan of the board",
            "Easy to add a computer player later"
          ],
          "questions": [
            "Only 3 x 3, or any N x N? Do you need K in a row on a bigger board?",
            "Two humans, or one against the computer?",
            "Should we support undo or a replay of moves?",
            "How are players identified, and who goes first?"
          ],
          "entities": [
            {
              "name": "Game",
              "info": "Turn order, runs the moves, decides the result"
            },
            {
              "name": "Board",
              "info": "Cells, validates and places a move, checks for a win"
            },
            {
              "name": "Player",
              "info": "Name and mark (X or O)"
            },
            {
              "name": "Move",
              "info": "Row and column"
            }
          ],
          "patterns": [
            {
              "name": "Strategy",
              "why": "A Player can be human or AI behind one interface"
            },
            {
              "name": "Command",
              "why": "Store moves as objects to support undo"
            },
            {
              "name": "Factory",
              "why": "Create a game with the right board size and players"
            }
          ],
          "must": [
            "Track running counts per row, column and diagonal (+1 for X, -1 for O): a win is a count of N, checked in O(1)",
            "Validate every move before changing the board",
            "Keep the board free of input/output so it is easy to test",
            "Draw = board full and no winner"
          ],
          "impl": {
            "title": "A board that detects a win in O(1) per move",
            "java": "class Board {\n    private final char[][] cells; private final int n; private int filled;\n    private final int[] rows, cols; private int diag, anti;    // running sums: +1 for X, -1 for O\n    Board(int n) {\n        this.n = n; cells = new char[n][n]; rows = new int[n]; cols = new int[n];\n        for (char[] r : cells) java.util.Arrays.fill(r, '.');\n    }\n    // returns true if this move wins. O(1) per move instead of scanning the board\n    boolean place(int r, int c, char mark) {\n        if (r < 0 || c < 0 || r >= n || c >= n || cells[r][c] != '.') throw new IllegalArgumentException(\"Invalid move \" + r + \",\" + c);\n        cells[r][c] = mark; filled++;\n        int d = mark == 'X' ? 1 : -1;\n        rows[r] += d; cols[c] += d;\n        if (r == c) diag += d;\n        if (r + c == n - 1) anti += d;\n        return Math.abs(rows[r]) == n || Math.abs(cols[c]) == n || Math.abs(diag) == n || Math.abs(anti) == n;\n    }\n    boolean full() { return filled == n * n; }\n    void print() { for (char[] r : cells) System.out.println(new String(r)); }\n}\n\nclass Player { final String name; final char mark; Player(String n, char m) { name = n; mark = m; } }\n\nclass Game {\n    private final Board board = new Board(3); private final Player[] players; private int turn = 0;\n    Game(Player a, Player b) { players = new Player[]{a, b}; }\n    String play(int[][] moves) {\n        for (int[] m : moves) {\n            Player p = players[turn];\n            if (board.place(m[0], m[1], p.mark)) { board.print(); return p.name + \" wins\"; }\n            if (board.full()) return \"Draw\";\n            turn = 1 - turn;\n        }\n        return \"In progress\";\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Game g = new Game(new Player(\"Asha\", 'X'), new Player(\"Ravi\", 'O'));\n        System.out.println(g.play(new int[][]{{0, 0}, {1, 1}, {0, 1}, {2, 2}, {0, 2}}));\n    }\n}"
          }
        }
      },
      {
        "key": "snake-ladder",
        "name": "Snake and Ladder",
        "line": "Players roll a dice and race to the last cell; snakes send you down, ladders take you up.",
        "project": {
          "difficulty": "Easy",
          "mock": "snake-ladder",
          "gh": "projects/snakesandladder",
          "fr": [
            "Two or more players take turns rolling a dice",
            "Move forward by the roll; land on a snake or ladder and jump",
            "You must land exactly on the last cell to win",
            "Configure board size, snakes and ladders"
          ],
          "nfr": [
            "Game logic testable without randomness",
            "Easy to change rules (several dice, a roll of 6 gives another turn)"
          ],
          "questions": [
            "How many players and dice? Does a 6 give another turn?",
            "Do you need an exact roll to finish, or does overshooting count?",
            "Can a snake and a ladder start on the same cell? Can they chain?",
            "Is the board always 100 cells?"
          ],
          "entities": [
            {
              "name": "Game",
              "info": "Turn queue and the game loop"
            },
            {
              "name": "Board",
              "info": "Size and a map of jumps (snakes and ladders)"
            },
            {
              "name": "Player",
              "info": "Name and position"
            },
            {
              "name": "Dice",
              "info": "Returns a roll"
            }
          ],
          "patterns": [
            {
              "name": "Strategy",
              "why": "Dice behind an interface: random in the game, fixed in tests"
            },
            {
              "name": "Builder",
              "why": "Build a board with its snakes and ladders step by step"
            }
          ],
          "must": [
            "Snakes and ladders are both just \"from -> to\" jumps: one map handles both",
            "Use a queue for turns: take the player from the front, put them at the back",
            "Inject the dice so the game can be tested with known rolls",
            "Validate the board: no jump out of range, no loops"
          ],
          "impl": {
            "title": "One jump map for snakes and ladders, a turn queue and a testable dice",
            "java": "import java.util.*;\n\ninterface Dice { int roll(); }\nclass FixedDice implements Dice {                 // a fixed sequence makes the game testable\n    private final Iterator<Integer> it; FixedDice(Integer... v) { it = Arrays.asList(v).iterator(); }\n    public int roll() { return it.next(); }\n}\n\nclass Board {\n    final int size; private final Map<Integer, Integer> jumps = new HashMap<>();  // snakes and ladders are both just jumps\n    Board(int size) { this.size = size; }\n    Board snake(int from, int to) { jumps.put(from, to); return this; }\n    Board ladder(int from, int to) { jumps.put(from, to); return this; }\n    int next(int pos, int roll) {\n        int p = pos + roll;\n        if (p > size) return pos;                 // must land exactly on the last cell\n        return jumps.getOrDefault(p, p);\n    }\n}\n\nclass Game {\n    private final Board board; private final Dice dice; private final Deque<String> turns; private final Map<String, Integer> pos = new HashMap<>();\n    Game(Board b, Dice d, List<String> players) { board = b; dice = d; turns = new ArrayDeque<>(players); players.forEach(p -> pos.put(p, 0)); }\n    String play() {\n        while (true) {\n            String p = turns.poll();\n            int roll = dice.roll(), from = pos.get(p), to = board.next(from, roll);\n            pos.put(p, to);\n            System.out.println(p + \" rolls \" + roll + \": \" + from + \" -> \" + to);\n            if (to == board.size) return p + \" wins\";\n            turns.add(p);\n        }\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Board b = new Board(20).ladder(3, 15).snake(17, 4);\n        Game g = new Game(b, new FixedDice(3, 4, 2, 6, 6, 5, 5, 5), List.of(\"Asha\", \"Ravi\"));\n        System.out.println(g.play());\n    }\n}"
          }
        }
      },
      {
        "key": "vending-machine",
        "name": "Vending Machine",
        "line": "Insert money, pick an item, get the item and your change.",
        "project": {
          "difficulty": "Easy",
          "mock": "vending-machine",
          "gh": null,
          "fr": [
            "Insert coins or notes and see the balance",
            "Select an item; dispense it if paid enough and in stock",
            "Return change, or a refund on cancel",
            "Restock items and cash (admin)"
          ],
          "nfr": [
            "Each button does the right thing for the machine's current state",
            "Never dispense without full payment, never lose the customer's money"
          ],
          "questions": [
            "Which coins and notes are accepted? Card or UPI too?",
            "What if the machine cannot make exact change?",
            "Can the user cancel and get a refund at any time?",
            "One item per transaction, or several?"
          ],
          "entities": [
            {
              "name": "VendingMachine",
              "info": "Holds the state, balance and inventory"
            },
            {
              "name": "State",
              "info": "Idle, HasMoney, Dispensing, OutOfService"
            },
            {
              "name": "Item / Slot",
              "info": "Name, price, count"
            },
            {
              "name": "CashBox",
              "info": "Coins and notes, makes change"
            }
          ],
          "patterns": [
            {
              "name": "State",
              "why": "Each state decides what insert, select and cancel do, instead of a big if/else"
            },
            {
              "name": "Singleton",
              "why": "One machine instance per device, if asked"
            },
            {
              "name": "Strategy",
              "why": "How change is made (greedy, fewest coins)"
            }
          ],
          "must": [
            "Draw the state diagram first: interviewers love seeing it",
            "Only reduce stock and keep the money after the item is dispensed",
            "Check you can make change before accepting the selection",
            "Cancel at any point returns the full balance"
          ],
          "impl": {
            "title": "The State pattern driving insert and select",
            "java": "import java.util.*;\n\ninterface State {                                  // State pattern: each state decides what a button does\n    default void insert(Machine m, int coin) { System.out.println(\"Can't insert now\"); }\n    default void select(Machine m, String code) { System.out.println(\"Insert money first\"); }\n}\nclass Idle implements State {\n    public void insert(Machine m, int coin) { m.balance += coin; m.state = new HasMoney(); System.out.println(\"Balance \" + m.balance); }\n}\nclass HasMoney implements State {\n    public void insert(Machine m, int coin) { m.balance += coin; System.out.println(\"Balance \" + m.balance); }\n    public void select(Machine m, String code) {\n        Item item = m.items.get(code);\n        if (item == null || item.count == 0) { System.out.println(code + \" is sold out\"); return; }\n        if (m.balance < item.price) { System.out.println(\"Need \" + (item.price - m.balance) + \" more\"); return; }\n        item.count--;\n        int change = m.balance - item.price;\n        m.balance = 0; m.state = new Idle();\n        System.out.println(\"Dispensed \" + item.name + \", change \" + change);\n    }\n}\n\nclass Item { final String name; final int price; int count; Item(String n, int p, int c) { name = n; price = p; count = c; } }\n\nclass Machine {\n    State state = new Idle(); int balance; final Map<String, Item> items = new HashMap<>();\n    void insert(int coin) { state.insert(this, coin); }\n    void select(String code) { state.select(this, code); }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Machine m = new Machine();\n        m.items.put(\"A1\", new Item(\"Chips\", 30, 1));\n        m.select(\"A1\");\n        m.insert(20);\n        m.select(\"A1\");\n        m.insert(20);\n        m.select(\"A1\");\n        m.insert(50);\n        m.select(\"A1\");\n    }\n}"
          }
        }
      },
      {
        "key": "logging-framework",
        "name": "Logging Framework",
        "line": "Log messages at different levels to the console, files or a remote service.",
        "project": {
          "difficulty": "Easy",
          "mock": "logging-framework",
          "gh": null,
          "fr": [
            "Log at levels DEBUG, INFO, WARN, ERROR",
            "Filter out messages below a configured level",
            "Send each message to one or more outputs (console, file, remote)",
            "Configurable message format (time, level, thread, message)"
          ],
          "nfr": [
            "Safe to call from many threads at once",
            "Logging must not slow the app down much (async option)",
            "Adding a new output must not change existing code"
          ],
          "questions": [
            "Which levels, and can the level change at runtime?",
            "Which outputs: console, file, network? File rotation?",
            "Sync or async: is losing a few logs on a crash acceptable?",
            "One global logger or one per class (like SLF4J)?"
          ],
          "entities": [
            {
              "name": "Logger",
              "info": "The API: debug, info, error, and the level filter"
            },
            {
              "name": "Level",
              "info": "An ordered enum"
            },
            {
              "name": "Appender",
              "info": "Writes a line somewhere: console, file, remote"
            },
            {
              "name": "Formatter",
              "info": "Turns a log event into text"
            },
            {
              "name": "LogEvent",
              "info": "Level, message, time, thread"
            }
          ],
          "patterns": [
            {
              "name": "Singleton",
              "why": "One configured logger shared by the app"
            },
            {
              "name": "Strategy",
              "why": "Appenders and formatters are swappable"
            },
            {
              "name": "Chain of Responsibility",
              "why": "Handlers per level, each passing the message on"
            },
            {
              "name": "Observer",
              "why": "Appenders subscribe to log events"
            }
          ],
          "must": [
            "Check the level first and return early: filtered logs should cost almost nothing",
            "Appenders list must be safe to read while another thread adds one (CopyOnWriteArrayList)",
            "File appender writes must be synchronized or go through a queue",
            "For async logging, a bounded queue and a background thread, and say what happens when it is full"
          ],
          "impl": {
            "title": "A singleton logger with level filtering and pluggable appenders",
            "java": "import java.util.*;\n\nenum Level { DEBUG, INFO, WARN, ERROR }\n\ninterface Appender { void write(String line); }                     // Strategy: where logs go\nclass ConsoleAppender implements Appender { public void write(String l) { System.out.println(l); } }\nclass MemoryAppender implements Appender {\n    final List<String> lines = new ArrayList<>();\n    public synchronized void write(String l) { lines.add(l); }\n}\n\nclass Logger {\n    private static final Logger INSTANCE = new Logger();                // Singleton: one configured logger\n    static Logger get() { return INSTANCE; }\n    private Logger() {}\n\n    private volatile Level min = Level.INFO;\n    private final List<Appender> appenders = new java.util.concurrent.CopyOnWriteArrayList<>();\n    void setLevel(Level l) { min = l; }\n    void add(Appender a) { appenders.add(a); }\n\n    void log(Level level, String msg) {\n        if (level.ordinal() < min.ordinal()) return;                    // filtered out cheaply\n        String line = \"[\" + level + \"] \" + Thread.currentThread().getName() + \": \" + msg;\n        for (Appender a : appenders) a.write(line);\n    }\n    void info(String m) { log(Level.INFO, m); }\n    void debug(String m) { log(Level.DEBUG, m); }\n    void error(String m) { log(Level.ERROR, m); }\n}\n\nclass Main {\n    public static void main(String[] args) throws InterruptedException {\n        Logger log = Logger.get();\n        MemoryAppender mem = new MemoryAppender();\n        log.add(new ConsoleAppender());\n        log.add(mem);\n        log.debug(\"hidden: below INFO\");\n        log.info(\"server started\");\n        Thread t = new Thread(() -> log.error(\"payment failed\"), \"worker-1\");\n        t.start(); t.join();\n        System.out.println(\"Memory appender kept \" + mem.lines.size() + \" lines\");\n    }\n}"
          }
        }
      },
      {
        "key": "library-management",
        "name": "Library Management",
        "line": "Members search, borrow and return books, and pay fines when late.",
        "project": {
          "difficulty": "Easy",
          "mock": "library-management",
          "gh": null,
          "fr": [
            "Search books by title, author or subject",
            "Borrow an available copy, with a limit per member",
            "Return a copy and charge a fine if late",
            "Reserve a book that is out, and notify when it comes back",
            "Librarians add books and manage members"
          ],
          "nfr": [
            "Two members can never borrow the same copy",
            "Search should stay fast as the catalogue grows"
          ],
          "questions": [
            "How many books can a member borrow, and for how long?",
            "How are fines calculated, and is there a maximum?",
            "Do we need reservations and notifications?",
            "Several branches, or one library?"
          ],
          "entities": [
            {
              "name": "Book",
              "info": "Title, author, ISBN: the work itself"
            },
            {
              "name": "BookItem",
              "info": "One physical copy with a barcode and status"
            },
            {
              "name": "Member",
              "info": "Their loans and fines"
            },
            {
              "name": "Loan",
              "info": "Copy, member, due date"
            },
            {
              "name": "Library",
              "info": "Search, borrow, return"
            },
            {
              "name": "FinePolicy",
              "info": "Days late to fine"
            }
          ],
          "patterns": [
            {
              "name": "Strategy",
              "why": "Fine rules swap without touching the library"
            },
            {
              "name": "Observer",
              "why": "Notify members waiting for a reserved book"
            },
            {
              "name": "Factory",
              "why": "Create different member types (student, staff) with different limits"
            }
          ],
          "must": [
            "Separate Book (the title) from BookItem (a copy): this is what interviewers check first",
            "Borrow must be atomic: check the copy is free and assign it in one locked step",
            "Due date is set at borrow time; the fine is computed at return",
            "Enforce the loan limit on the member"
          ],
          "impl": {
            "title": "Book vs BookItem, borrowing with limits, and fines on return",
            "java": "import java.time.LocalDate;\nimport java.util.*;\n\nclass Book { final String isbn, title, author; Book(String i, String t, String a) { isbn = i; title = t; author = a; } }\nclass BookItem {                                   // one physical copy of a Book\n    final String barcode; final Book book; Member borrowedBy; LocalDate due;\n    BookItem(String b, Book book) { barcode = b; this.book = book; }\n}\nclass Member { final String id; final List<BookItem> loans = new ArrayList<>(); Member(String id) { this.id = id; } }\n\ninterface FinePolicy { int fine(long daysLate); }\nclass PerDayFine implements FinePolicy { public int fine(long d) { return (int) Math.max(0, d) * 10; } }\n\nclass Library {\n    static final int MAX_LOANS = 2, LOAN_DAYS = 14;\n    private final Map<String, BookItem> items = new HashMap<>(); private final FinePolicy fines;\n    Library(FinePolicy f) { fines = f; }\n    void add(BookItem i) { items.put(i.barcode, i); }\n\n    List<BookItem> search(String text) {\n        String q = text.toLowerCase();\n        return items.values().stream().filter(i -> i.borrowedBy == null)\n            .filter(i -> i.book.title.toLowerCase().contains(q) || i.book.author.toLowerCase().contains(q)).toList();\n    }\n    synchronized void borrow(Member m, String barcode, LocalDate today) {\n        BookItem i = items.get(barcode);\n        if (i.borrowedBy != null) throw new IllegalStateException(\"Already borrowed\");\n        if (m.loans.size() >= MAX_LOANS) throw new IllegalStateException(\"Loan limit reached\");\n        i.borrowedBy = m; i.due = today.plusDays(LOAN_DAYS); m.loans.add(i);\n    }\n    synchronized int giveBack(String barcode, LocalDate today) {\n        BookItem i = items.get(barcode);\n        int fine = fines.fine(today.toEpochDay() - i.due.toEpochDay());\n        i.borrowedBy.loans.remove(i); i.borrowedBy = null; i.due = null;\n        return fine;\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Library lib = new Library(new PerDayFine());\n        Book b = new Book(\"111\", \"Clean Code\", \"Robert Martin\");\n        lib.add(new BookItem(\"C1\", b)); lib.add(new BookItem(\"C2\", b));\n        Member asha = new Member(\"asha\");\n        LocalDate d = LocalDate.of(2026, 1, 1);\n        lib.borrow(asha, \"C1\", d);\n        System.out.println(\"Copies still free for 'clean': \" + lib.search(\"clean\").size());\n        System.out.println(\"Fine after returning 3 days late: \" + lib.giveBack(\"C1\", d.plusDays(17)));\n    }\n}"
          }
        }
      },
      {
        "key": "elevator",
        "name": "Elevator System",
        "line": "Several elevators serve the floors of a building and decide who answers each call.",
        "project": {
          "difficulty": "Medium",
          "mock": "elevator",
          "gh": null,
          "fr": [
            "Call an elevator from a floor (up or down button)",
            "Choose a floor from inside the elevator",
            "Assign each hall call to one elevator",
            "Move elevators and stop at requested floors in a sensible order"
          ],
          "nfr": [
            "Low waiting time; no request should wait forever",
            "The scheduling algorithm can be changed",
            "Handle many calls arriving at once safely"
          ],
          "questions": [
            "How many elevators and floors?",
            "What matters most: waiting time, travel time or energy?",
            "Are there capacity limits, VIP or service modes?",
            "What happens in an emergency or when an elevator is under maintenance?"
          ],
          "entities": [
            {
              "name": "Building / Controller",
              "info": "Receives calls and assigns them"
            },
            {
              "name": "Elevator",
              "info": "Current floor, direction, sorted set of stops"
            },
            {
              "name": "Request",
              "info": "Floor and direction"
            },
            {
              "name": "Dispatcher",
              "info": "Picks the elevator for a hall call"
            },
            {
              "name": "Direction / State",
              "info": "UP, DOWN, IDLE, MAINTENANCE"
            }
          ],
          "patterns": [
            {
              "name": "Strategy",
              "why": "Dispatching (nearest idle, least busy, zones) is swappable"
            },
            {
              "name": "State",
              "why": "Elevator behaviour per state: moving, idle, doors open, maintenance"
            },
            {
              "name": "Observer",
              "why": "Floor displays and buttons react to elevator moves"
            },
            {
              "name": "Command",
              "why": "Each request as an object in a queue"
            }
          ],
          "must": [
            "Use the SCAN/LOOK idea: keep moving in one direction while there are stops that way, then turn around",
            "Keep stops in a sorted set so the next stop up or down is a fast lookup",
            "Separate the controller (assigning) from the elevator (moving)",
            "Requests can arrive from many threads: guard the stop sets"
          ],
          "impl": {
            "title": "SCAN-style movement and a swappable dispatcher",
            "java": "import java.util.*;\n\nenum Dir { UP, DOWN, IDLE }\n\nclass Elevator {\n    final int id; int floor = 0; Dir dir = Dir.IDLE;\n    final TreeSet<Integer> stops = new TreeSet<>();\n    Elevator(int id) { this.id = id; }\n\n    // SCAN / LOOK: keep going in one direction while there are stops that way, then turn around\n    void step() {\n        if (stops.isEmpty()) { dir = Dir.IDLE; return; }\n        if (dir == Dir.IDLE) dir = stops.first() >= floor ? Dir.UP : Dir.DOWN;\n        Integer target = dir == Dir.UP ? stops.ceiling(floor) : stops.floor(floor);\n        if (target == null) { dir = dir == Dir.UP ? Dir.DOWN : Dir.UP; return; }\n        floor += Integer.compare(target, floor);\n        if (floor == target) { stops.remove(target); System.out.println(\"Elevator \" + id + \" stops at \" + floor); }\n    }\n}\n\ninterface Dispatcher { Elevator pick(List<Elevator> all, int floor); }   // Strategy: which car answers a call\nclass NearestIdleFirst implements Dispatcher {\n    public Elevator pick(List<Elevator> all, int floor) {\n        return all.stream().min(Comparator.comparingInt((Elevator e) -> e.stops.isEmpty() ? 0 : 1)\n            .thenComparingInt(e -> Math.abs(e.floor - floor))).get();\n    }\n}\n\nclass Building {\n    final List<Elevator> cars; final Dispatcher dispatcher;\n    Building(int n, Dispatcher d) { cars = new ArrayList<>(); for (int i = 1; i <= n; i++) cars.add(new Elevator(i)); dispatcher = d; }\n    void call(int floor) { Elevator e = dispatcher.pick(cars, floor); e.stops.add(floor); System.out.println(\"Call at \" + floor + \" -> elevator \" + e.id); }\n    void tick(int times) { for (int i = 0; i < times; i++) cars.forEach(Elevator::step); }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Building b = new Building(2, new NearestIdleFirst());\n        b.call(5);\n        b.call(2);\n        b.cars.get(0).stops.add(8);       // someone inside elevator 1 presses 8\n        b.tick(10);\n    }\n}"
          }
        }
      },
      {
        "key": "splitwise",
        "name": "Splitwise (Expense Sharing)",
        "line": "Friends add shared expenses and see who owes whom.",
        "project": {
          "difficulty": "Medium",
          "mock": "splitwise",
          "gh": "projects/splitwise",
          "fr": [
            "Add an expense paid by one person and split among several",
            "Split equally, by exact amounts or by percentages",
            "Show each person's balance and who owes whom",
            "Settle up with the fewest payments",
            "Groups of people"
          ],
          "nfr": [
            "Amounts must always add up exactly (no money created or lost by rounding)",
            "New split types without changing existing code"
          ],
          "questions": [
            "Which split types: equal, exact, percentage, shares?",
            "Groups, or only between two people?",
            "Do we need the minimum number of payments to settle?",
            "Several currencies? How do we round paise?"
          ],
          "entities": [
            {
              "name": "User",
              "info": "A person"
            },
            {
              "name": "Expense",
              "info": "Payer, amount, participants, split type"
            },
            {
              "name": "Split",
              "info": "Equal, Exact, Percent: computes each share"
            },
            {
              "name": "Ledger / BalanceSheet",
              "info": "Net balance per person"
            },
            {
              "name": "Group",
              "info": "A set of users and their expenses"
            }
          ],
          "patterns": [
            {
              "name": "Strategy",
              "why": "Each split type is its own class behind one interface"
            },
            {
              "name": "Factory",
              "why": "Create the right Split from the user's choice"
            },
            {
              "name": "Observer",
              "why": "Notify people when an expense involving them is added"
            }
          ],
          "must": [
            "Store one net balance per person, not a full who-owes-whom table, then compute payments from it",
            "Validate splits: exact amounts must add up to the total, percentages to 100",
            "Handle rounding so shares add up exactly (give the leftover paise to one person)",
            "Settling with fewest payments: repeatedly match the biggest debtor with the biggest creditor"
          ],
          "impl": {
            "title": "Split strategies and settling up with the fewest payments",
            "java": "import java.util.*;\n\ninterface Split { Map<String, Double> shares(double amount, List<String> users, List<Double> values); }  // Strategy\nclass EqualSplit implements Split {\n    public Map<String, Double> shares(double amt, List<String> u, List<Double> v) {\n        Map<String, Double> m = new LinkedHashMap<>(); u.forEach(x -> m.put(x, amt / u.size())); return m;\n    }\n}\nclass PercentSplit implements Split {\n    public Map<String, Double> shares(double amt, List<String> u, List<Double> v) {\n        if (Math.abs(v.stream().mapToDouble(Double::doubleValue).sum() - 100) > 0.01) throw new IllegalArgumentException(\"Percents must add to 100\");\n        Map<String, Double> m = new LinkedHashMap<>(); for (int i = 0; i < u.size(); i++) m.put(u.get(i), amt * v.get(i) / 100); return m;\n    }\n}\n\nclass Ledger {\n    private final Map<String, Double> net = new TreeMap<>();      // + is owed money, - owes money\n    void addExpense(String paidBy, double amount, Split split, List<String> users, List<Double> values) {\n        split.shares(amount, users, values).forEach((u, share) -> net.merge(u, -share, Double::sum));\n        net.merge(paidBy, amount, Double::sum);\n    }\n    // settle up with the fewest payments: match the biggest debtor with the biggest creditor\n    List<String> settle() {\n        PriorityQueue<Map.Entry<String, Double>> owe = new PriorityQueue<>(Map.Entry.comparingByValue());\n        PriorityQueue<Map.Entry<String, Double>> get = new PriorityQueue<>(Map.Entry.<String, Double>comparingByValue().reversed());\n        net.forEach((u, v) -> { if (v < -0.01) owe.add(new AbstractMap.SimpleEntry<>(u, v)); else if (v > 0.01) get.add(new AbstractMap.SimpleEntry<>(u, v)); });\n        List<String> pays = new ArrayList<>();\n        while (!owe.isEmpty() && !get.isEmpty()) {\n            var d = owe.poll(); var c = get.poll(); double amt = Math.min(-d.getValue(), c.getValue());\n            pays.add(d.getKey() + \" pays \" + c.getKey() + \" \" + Math.round(amt));\n            if (-d.getValue() - amt > 0.01) owe.add(new AbstractMap.SimpleEntry<>(d.getKey(), d.getValue() + amt));\n            if (c.getValue() - amt > 0.01) get.add(new AbstractMap.SimpleEntry<>(c.getKey(), c.getValue() - amt));\n        }\n        return pays;\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Ledger l = new Ledger();\n        List<String> trip = List.of(\"Asha\", \"Ravi\", \"Meera\");\n        l.addExpense(\"Asha\", 900, new EqualSplit(), trip, List.of());\n        l.addExpense(\"Ravi\", 600, new PercentSplit(), trip, List.of(50.0, 25.0, 25.0));\n        l.settle().forEach(System.out::println);\n    }\n}"
          }
        }
      },
      {
        "key": "rate-limiter",
        "name": "Rate Limiter",
        "line": "Allow each user only so many requests per second.",
        "project": {
          "difficulty": "Medium",
          "mock": "rate-limiter",
          "gh": "projects/ratelimiter",
          "fr": [
            "Decide for each request whether it is allowed or rejected",
            "Limits per user, API key or IP",
            "Different limits for different endpoints or plans",
            "Tell the caller when to retry"
          ],
          "nfr": [
            "The check must be very fast (it runs on every request)",
            "Thread-safe; users must not block each other",
            "The algorithm can be swapped"
          ],
          "questions": [
            "Which algorithm: token bucket, fixed window, sliding window?",
            "Limit per user, per IP, per endpoint, or all of them?",
            "Single server, or must it work across many servers (then Redis)?",
            "What do we return when limited: 429 with Retry-After?",
            "Are short bursts allowed?"
          ],
          "entities": [
            {
              "name": "RateLimiter",
              "info": "allow(key) -> yes / no"
            },
            {
              "name": "TokenBucket",
              "info": "Tokens refill at a steady rate; a request takes one"
            },
            {
              "name": "SlidingWindowLog",
              "info": "Timestamps of recent requests"
            },
            {
              "name": "Rule / Config",
              "info": "Limit, window and which endpoints it covers"
            }
          ],
          "patterns": [
            {
              "name": "Strategy",
              "why": "Token bucket, fixed window, sliding window behind one interface"
            },
            {
              "name": "Factory",
              "why": "Create the limiter from config"
            },
            {
              "name": "Singleton",
              "why": "One limiter registry per service"
            },
            {
              "name": "Decorator",
              "why": "Wrap a request handler with rate limiting"
            }
          ],
          "must": [
            "Token bucket allows short bursts; sliding window is the most accurate; fixed window has the \"double at the edge\" problem",
            "Lock per user (or use atomics), never one global lock",
            "Refill tokens lazily when a request arrives instead of with a timer",
            "Pass the current time in, so the limiter is testable",
            "Mention Redis plus a Lua script for the distributed version"
          ],
          "impl": {
            "title": "Token bucket and sliding window behind one interface",
            "java": "import java.util.*;\nimport java.util.concurrent.ConcurrentHashMap;\n\ninterface RateLimiter { boolean allow(String user, long nowMs); }     // Strategy: swap the algorithm\n\nclass TokenBucket implements RateLimiter {\n    private final int capacity; private final double refillPerMs;\n    private final Map<String, double[]> buckets = new ConcurrentHashMap<>();   // user -> {tokens, lastRefill}\n    TokenBucket(int capacity, int perSecond) { this.capacity = capacity; refillPerMs = perSecond / 1000.0; }\n    public boolean allow(String user, long now) {\n        double[] b = buckets.computeIfAbsent(user, u -> new double[]{capacity, now});\n        synchronized (b) {                                 // per-user lock: users never block each other\n            b[0] = Math.min(capacity, b[0] + (now - b[1]) * refillPerMs);\n            b[1] = now;\n            if (b[0] >= 1) { b[0]--; return true; }\n            return false;\n        }\n    }\n}\n\nclass SlidingWindowLog implements RateLimiter {\n    private final int limit; private final long windowMs;\n    private final Map<String, Deque<Long>> logs = new ConcurrentHashMap<>();\n    SlidingWindowLog(int limit, long windowMs) { this.limit = limit; this.windowMs = windowMs; }\n    public boolean allow(String user, long now) {\n        Deque<Long> q = logs.computeIfAbsent(user, u -> new ArrayDeque<>());\n        synchronized (q) {\n            while (!q.isEmpty() && q.peekFirst() <= now - windowMs) q.pollFirst();\n            if (q.size() < limit) { q.addLast(now); return true; }\n            return false;\n        }\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        RateLimiter tb = new TokenBucket(3, 1);              // burst of 3, then 1 per second\n        StringBuilder s = new StringBuilder(\"Token bucket: \");\n        for (long t : new long[]{0, 10, 20, 30, 1100}) s.append(tb.allow(\"u1\", t) ? \"Y\" : \"N\");\n        System.out.println(s);                               // YYYNY\n        RateLimiter sw = new SlidingWindowLog(2, 1000);\n        s = new StringBuilder(\"Sliding window: \");\n        for (long t : new long[]{0, 500, 900, 1001, 1600}) s.append(sw.allow(\"u1\", t) ? \"Y\" : \"N\");\n        System.out.println(s);                               // YYNYY\n    }\n}"
          }
        }
      },
      {
        "key": "amazon-locker",
        "name": "Amazon Locker",
        "line": "Parcels are dropped into self-service lockers and picked up with a code.",
        "project": {
          "difficulty": "Medium",
          "mock": "amazon-locker",
          "gh": "projects/locker",
          "fr": [
            "Assign a free locker of the right size to a parcel",
            "Generate a one-time pickup code and send it to the customer",
            "Open the locker when the right code is entered",
            "Free the locker after pickup, or return the parcel when the code expires"
          ],
          "nfr": [
            "Two parcels can never be put in the same locker",
            "Codes must be hard to guess and used once only"
          ],
          "questions": [
            "Which locker sizes, and can a small parcel use a big locker?",
            "How long is a parcel held before it is returned?",
            "Can the customer pick up several parcels with one code?",
            "Do delivery agents also use codes to open lockers?"
          ],
          "entities": [
            {
              "name": "LockerStation",
              "info": "A location with many lockers"
            },
            {
              "name": "Locker",
              "info": "Size and status, holds one parcel"
            },
            {
              "name": "Parcel",
              "info": "Size and owner"
            },
            {
              "name": "PickupCode",
              "info": "Code, locker, expiry"
            },
            {
              "name": "NotificationService",
              "info": "Sends the code"
            }
          ],
          "patterns": [
            {
              "name": "Strategy",
              "why": "How a locker is chosen (smallest fit, closest to the entrance)"
            },
            {
              "name": "State",
              "why": "Locker states: free, reserved, occupied, out of service"
            },
            {
              "name": "Observer",
              "why": "Notify the customer when the parcel is placed"
            }
          ],
          "must": [
            "Choosing and reserving a locker must be one atomic step",
            "Generate random codes and check they are unique among active ones",
            "Every code has an expiry; expired parcels free the locker",
            "A wrong code never reveals anything about the locker"
          ],
          "impl": {
            "title": "Smallest-fit locker assignment and one-time pickup codes",
            "java": "import java.util.*;\n\nenum Size { S, M, L }\nclass Locker { final String id; final Size size; String parcel; Locker(String id, Size s) { this.id = id; size = s; } }\nclass Pickup { final String code; final Locker locker; final long expiresAt; Pickup(String c, Locker l, long e) { code = c; locker = l; expiresAt = e; } }\n\nclass LockerStation {\n    private final List<Locker> lockers; private final Map<String, Pickup> byCode = new HashMap<>();\n    private final Random rnd = new Random(7); static final long HOLD_MS = 3 * 24 * 3600_000L;\n    LockerStation(List<Locker> l) { lockers = l; }\n\n    // smallest free locker that fits; synchronized so two deliveries never get the same locker\n    synchronized String deliver(String parcel, Size size, long now) {\n        Locker l = lockers.stream().filter(x -> x.parcel == null && x.size.ordinal() >= size.ordinal())\n            .min(Comparator.comparing(x -> x.size)).orElseThrow(() -> new IllegalStateException(\"No locker free for \" + size));\n        l.parcel = parcel;\n        String code;\n        do { code = String.format(\"%06d\", rnd.nextInt(1_000_000)); } while (byCode.containsKey(code));\n        byCode.put(code, new Pickup(code, l, now + HOLD_MS));\n        return code;\n    }\n    synchronized String pickup(String code, long now) {\n        Pickup p = byCode.remove(code);\n        if (p == null) return \"Wrong code\";\n        if (now > p.expiresAt) { p.locker.parcel = null; return \"Code expired, parcel returned to sender\"; }\n        String parcel = p.locker.parcel; p.locker.parcel = null;\n        return \"Locker \" + p.locker.id + \" opens: \" + parcel;\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        LockerStation st = new LockerStation(List.of(new Locker(\"A1\", Size.S), new Locker(\"B1\", Size.M), new Locker(\"C1\", Size.L)));\n        String c1 = st.deliver(\"Book\", Size.S, 0), c2 = st.deliver(\"Shoes\", Size.M, 0);\n        System.out.println(st.pickup(c1, 1000));\n        System.out.println(st.pickup(\"000000\", 1000));\n        System.out.println(st.pickup(c2, 4L * 24 * 3600_000));\n    }\n}"
          }
        }
      },
      {
        "key": "file-system",
        "name": "In-memory File System",
        "line": "Folders and files in a tree, with mkdir, ls, write and read.",
        "project": {
          "difficulty": "Medium",
          "mock": "file-system",
          "gh": "projects/filesystem",
          "fr": [
            "mkdir creates folders, including missing parents",
            "ls lists a folder's contents",
            "Create, write to and read files",
            "Get the size of a file or a whole folder",
            "Delete and move files or folders"
          ],
          "nfr": [
            "Path lookups are fast (proportional to the path depth)",
            "Files and folders are treated the same where it makes sense"
          ],
          "questions": [
            "Do we need permissions, owners or timestamps?",
            "Should ls be sorted?",
            "What happens on write to a path whose folders do not exist?",
            "Search by name or extension?"
          ],
          "entities": [
            {
              "name": "Node",
              "info": "Common parent of file and folder: name, size"
            },
            {
              "name": "File",
              "info": "Content"
            },
            {
              "name": "Directory",
              "info": "Children by name"
            },
            {
              "name": "FileSystem",
              "info": "Resolves paths, runs the commands"
            }
          ],
          "patterns": [
            {
              "name": "Composite",
              "why": "File and Directory share one Node type; a folder's size is the sum of its children"
            },
            {
              "name": "Visitor",
              "why": "Run operations like search or size over the tree"
            },
            {
              "name": "Command",
              "why": "Each shell command as an object, for undo or history"
            }
          ],
          "must": [
            "The Composite pattern is the heart of this problem: say it by name",
            "Directory children in a map (TreeMap if ls must be sorted)",
            "Split paths on \"/\" and walk from the root; handle \"/\" and empty parts",
            "Prevent writing a file where a folder exists, and the other way round"
          ],
          "impl": {
            "title": "The Composite pattern: files and folders in one tree",
            "java": "import java.util.*;\n\nabstract class Node {                                  // Composite: files and folders share one type\n    final String name; Node(String n) { name = n; }\n    abstract int size();\n    abstract void print(String indent);\n}\nclass FileNode extends Node {\n    String content = \"\"; FileNode(String n) { super(n); }\n    int size() { return content.length(); }\n    void print(String in) { System.out.println(in + name + \" (\" + size() + \")\"); }\n}\nclass Dir extends Node {\n    final Map<String, Node> children = new TreeMap<>(); Dir(String n) { super(n); }\n    int size() { return children.values().stream().mapToInt(Node::size).sum(); }\n    void print(String in) { System.out.println(in + name + \"/ (\" + size() + \")\"); children.values().forEach(c -> c.print(in + \"  \")); }\n}\n\nclass FileSystem {\n    final Dir root = new Dir(\"\");\n    private Dir dir(String path, boolean create) {\n        Dir cur = root;\n        for (String part : path.split(\"/\")) {\n            if (part.isEmpty()) continue;\n            Node next = cur.children.get(part);\n            if (next == null && create) { next = new Dir(part); cur.children.put(part, next); }\n            if (!(next instanceof Dir d)) throw new IllegalArgumentException(\"No such folder: \" + path);\n            cur = d;\n        }\n        return cur;\n    }\n    void mkdir(String path) { dir(path, true); }\n    void write(String path, String text) {\n        int i = path.lastIndexOf('/'); Dir parent = dir(path.substring(0, i), true);\n        Node n = parent.children.computeIfAbsent(path.substring(i + 1), FileNode::new);\n        if (!(n instanceof FileNode f)) throw new IllegalArgumentException(path + \" is a folder\");\n        f.content += text;\n    }\n    List<String> ls(String path) { return new ArrayList<>(dir(path, false).children.keySet()); }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        FileSystem fs = new FileSystem();\n        fs.mkdir(\"/home/asha\");\n        fs.write(\"/home/asha/notes.txt\", \"hello\");\n        fs.write(\"/home/asha/notes.txt\", \" world\");\n        fs.write(\"/tmp/log.txt\", \"boot\");\n        System.out.println(\"ls /home/asha -> \" + fs.ls(\"/home/asha\"));\n        fs.root.print(\"\");\n    }\n}"
          }
        }
      },
      {
        "key": "atm",
        "name": "ATM Machine",
        "line": "Insert a card, enter a PIN, withdraw cash with the right notes.",
        "project": {
          "difficulty": "Medium",
          "mock": "atm",
          "gh": null,
          "fr": [
            "Insert card and verify the PIN, blocking the card after 3 wrong tries",
            "Check balance, withdraw and deposit",
            "Dispense cash using the notes the machine has",
            "Print or show a receipt"
          ],
          "nfr": [
            "Never dispense cash without debiting the account, and never debit without dispensing",
            "Each screen only allows the actions that make sense"
          ],
          "questions": [
            "Which notes does the machine hold?",
            "What if it cannot make the exact amount?",
            "Daily withdrawal limits?",
            "What if the network to the bank fails mid-transaction?"
          ],
          "entities": [
            {
              "name": "ATM",
              "info": "Holds the state and the session"
            },
            {
              "name": "Card / Account",
              "info": "PIN and balance (from the bank)"
            },
            {
              "name": "CashDispenser",
              "info": "Notes per denomination, works out which notes to give"
            },
            {
              "name": "Transaction",
              "info": "Withdrawal, deposit, balance check"
            },
            {
              "name": "BankService",
              "info": "Verifies PIN, debits and credits"
            }
          ],
          "patterns": [
            {
              "name": "State",
              "why": "Idle, CardInserted, Authenticated, Dispensing: each allows different actions"
            },
            {
              "name": "Chain of Responsibility",
              "why": "2000s, then 500s, then 200s: each handler gives what it can and passes the rest on"
            },
            {
              "name": "Strategy",
              "why": "Different transaction types"
            }
          ],
          "must": [
            "Work out the notes first, then debit, then dispense; if notes are not available, change nothing",
            "Count wrong PIN tries per card and block after 3",
            "Reject actions not allowed in the current state",
            "Mention what happens if dispensing fails after the debit (reverse the transaction)"
          ],
          "impl": {
            "title": "ATM states, PIN tries, and dispensing notes safely",
            "java": "import java.util.*;\n\nclass Account { int balance; final String pin; Account(String pin, int b) { this.pin = pin; balance = b; } }\n\nclass CashDispenser {                                   // greedy over notes; works for Indian denominations\n    private final TreeMap<Integer, Integer> notes = new TreeMap<>(Comparator.reverseOrder());\n    CashDispenser(Map<Integer, Integer> n) { notes.putAll(n); }\n    synchronized Map<Integer, Integer> dispense(int amount) {\n        Map<Integer, Integer> out = new LinkedHashMap<>(); int left = amount;\n        for (var e : notes.entrySet()) { int k = Math.min(left / e.getKey(), e.getValue()); if (k > 0) { out.put(e.getKey(), k); left -= k * e.getKey(); } }\n        if (left != 0) throw new IllegalStateException(\"Can't make \" + amount + \" with the notes in the machine\");\n        out.forEach((note, k) -> notes.merge(note, -k, Integer::sum));   // only take notes once we know it works\n        return out;\n    }\n}\n\nclass ATM {\n    enum State { IDLE, CARD_IN, AUTHENTICATED }\n    private State state = State.IDLE; private Account card; private int tries;\n    private final CashDispenser cash;\n    ATM(CashDispenser c) { cash = c; }\n    void insert(Account a) { require(State.IDLE); card = a; tries = 0; state = State.CARD_IN; }\n    void pin(String p) {\n        require(State.CARD_IN);\n        if (card.pin.equals(p)) { state = State.AUTHENTICATED; System.out.println(\"PIN ok\"); }\n        else if (++tries == 3) { System.out.println(\"Card blocked\"); eject(); }\n        else System.out.println(\"Wrong PIN, \" + (3 - tries) + \" tries left\");\n    }\n    void withdraw(int amt) {\n        require(State.AUTHENTICATED);\n        if (amt > card.balance) { System.out.println(\"Insufficient balance\"); return; }\n        Map<Integer, Integer> notes = cash.dispense(amt);       // throws before the balance changes\n        card.balance -= amt;\n        System.out.println(\"Dispensed \" + notes + \", balance \" + card.balance);\n    }\n    void eject() { card = null; state = State.IDLE; }\n    private void require(State s) { if (state != s) throw new IllegalStateException(\"Not allowed in state \" + state); }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        ATM atm = new ATM(new CashDispenser(Map.of(500, 2, 200, 5, 100, 5)));\n        Account acc = new Account(\"1234\", 5000);\n        atm.insert(acc);\n        atm.pin(\"0000\");\n        atm.pin(\"1234\");\n        atm.withdraw(1700);\n        try { atm.withdraw(50); } catch (IllegalStateException e) { System.out.println(e.getMessage()); }\n        atm.eject();\n    }\n}"
          }
        }
      },
      {
        "key": "meeting-scheduler",
        "name": "Meeting Room Scheduler",
        "line": "Book meeting rooms for time slots without double-booking.",
        "project": {
          "difficulty": "Medium",
          "mock": "meeting-scheduler",
          "gh": null,
          "fr": [
            "Book a room for a start and end time with a number of people",
            "Never allow two overlapping bookings in one room",
            "Find free rooms for a slot and capacity",
            "Cancel a booking and notify attendees"
          ],
          "nfr": [
            "Two people booking the same room and slot at once: only one succeeds",
            "Checking for conflicts is fast even with many bookings"
          ],
          "questions": [
            "Fixed slots (30 minutes) or any start and end time?",
            "Recurring meetings?",
            "Pick the room for the user, or let them choose?",
            "Do we need calendar invites and reminders?"
          ],
          "entities": [
            {
              "name": "Room",
              "info": "Name, capacity, sorted bookings"
            },
            {
              "name": "Booking / Meeting",
              "info": "Room, start, end, organiser, attendees"
            },
            {
              "name": "Scheduler",
              "info": "Finds rooms and books them"
            },
            {
              "name": "NotificationService",
              "info": "Invites and cancellations"
            }
          ],
          "patterns": [
            {
              "name": "Strategy",
              "why": "Room choice: smallest that fits, closest, best equipped"
            },
            {
              "name": "Observer",
              "why": "Attendees are notified about changes"
            },
            {
              "name": "Builder",
              "why": "Build a meeting with its many optional fields"
            }
          ],
          "must": [
            "Two intervals overlap if start1 < end2 and start2 < end1",
            "Keep each room's bookings in a TreeMap by start time: check only the booking before and after, O(log n)",
            "Check and book under the room's lock so two requests cannot both pass the check",
            "Prefer the smallest room that fits, to keep big rooms free"
          ],
          "impl": {
            "title": "Conflict-free booking with a TreeMap per room",
            "java": "import java.util.*;\n\nclass Room {\n    final String name; final int capacity;\n    private final TreeMap<Integer, Integer> bookings = new TreeMap<>();   // start -> end, sorted by start\n    Room(String n, int c) { name = n; capacity = c; }\n\n    // free if the meeting before ends by our start and the meeting after starts after our end: O(log n)\n    synchronized boolean tryBook(int start, int end) {\n        Map.Entry<Integer, Integer> before = bookings.floorEntry(start);\n        Map.Entry<Integer, Integer> after = bookings.ceilingEntry(start);\n        if (before != null && before.getValue() > start) return false;\n        if (after != null && after.getKey() < end) return false;\n        bookings.put(start, end);\n        return true;\n    }\n}\n\nclass Scheduler {\n    private final List<Room> rooms;\n    Scheduler(List<Room> r) { rooms = r; }\n    // smallest room that fits and is free\n    Optional<String> book(int start, int end, int people) {\n        return rooms.stream().filter(r -> r.capacity >= people).sorted(Comparator.comparingInt(r -> r.capacity))\n            .filter(r -> r.tryBook(start, end)).map(r -> r.name).findFirst();\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Scheduler s = new Scheduler(List.of(new Room(\"Small\", 4), new Room(\"Big\", 10)));\n        System.out.println(\"10-11, 3 people: \" + s.book(10, 11, 3).orElse(\"none\"));\n        System.out.println(\"10-12, 3 people: \" + s.book(10, 12, 3).orElse(\"none\"));   // Small is taken at 10, so Big\n        System.out.println(\"11-12, 8 people: \" + s.book(11, 12, 8).orElse(\"none\"));   // Big is taken until 12\n        System.out.println(\"13-14, 8 people: \" + s.book(13, 14, 8).orElse(\"none\"));\n    }\n}"
          }
        }
      },
      {
        "key": "pub-sub",
        "name": "Pub-Sub / Message Queue",
        "line": "Publishers send messages to topics; subscribers receive them.",
        "project": {
          "difficulty": "Medium",
          "mock": "pub-sub",
          "gh": null,
          "fr": [
            "Create topics",
            "Publish messages to a topic",
            "Subscribe and unsubscribe to topics",
            "Deliver every message to every current subscriber of its topic"
          ],
          "nfr": [
            "Messages to one subscriber arrive in the order they were published",
            "A slow subscriber must not slow down the others",
            "Safe with many publishers and subscribers at once"
          ],
          "questions": [
            "At-most-once or at-least-once delivery? Do subscribers acknowledge?",
            "Do messages need to be kept (replay, offsets like Kafka)?",
            "Push to subscribers, or do they pull?",
            "Ordering per topic, per subscriber, or not needed?"
          ],
          "entities": [
            {
              "name": "Broker",
              "info": "Topics and delivery"
            },
            {
              "name": "Topic",
              "info": "Name and its subscribers"
            },
            {
              "name": "Message",
              "info": "Payload and metadata"
            },
            {
              "name": "Publisher / Subscriber",
              "info": "Send and receive"
            }
          ],
          "patterns": [
            {
              "name": "Observer",
              "why": "Subscribers are notified when a message is published: the core of this problem"
            },
            {
              "name": "Singleton",
              "why": "One broker per process"
            },
            {
              "name": "Strategy",
              "why": "Delivery policy: push, pull, retry"
            }
          ],
          "must": [
            "Use a thread-safe list for subscribers (CopyOnWriteArrayList) since reads far outnumber changes",
            "One delivery queue or single thread per subscriber keeps order and isolates slow consumers",
            "Say what happens when a subscriber fails: retry, dead-letter queue, or drop",
            "Compare with Kafka: partitions and offsets give replay and ordering"
          ],
          "impl": {
            "title": "Topics with ordered, isolated delivery per subscriber",
            "java": "import java.util.*;\nimport java.util.concurrent.*;\n\ninterface Subscriber { String name(); void onMessage(String topic, String msg); }\n\nclass Topic {\n    final String name; private final List<Subscriber> subs = new CopyOnWriteArrayList<>();\n    Topic(String n) { name = n; }\n    void subscribe(Subscriber s) { subs.add(s); }\n    void unsubscribe(Subscriber s) { subs.remove(s); }\n    List<Subscriber> subscribers() { return subs; }\n}\n\nclass Broker {\n    private final Map<String, Topic> topics = new ConcurrentHashMap<>();\n    // one single-thread executor per subscriber: messages stay in order for each subscriber,\n    // and a slow subscriber doesn't hold up the others\n    private final Map<String, ExecutorService> lanes = new ConcurrentHashMap<>();\n    Topic topic(String name) { return topics.computeIfAbsent(name, Topic::new); }\n    void publish(String topic, String msg) {\n        for (Subscriber s : topic(topic).subscribers())\n            lanes.computeIfAbsent(s.name(), k -> Executors.newSingleThreadExecutor()).submit(() -> s.onMessage(topic, msg));\n    }\n    void shutdown() throws InterruptedException { for (ExecutorService e : lanes.values()) { e.shutdown(); e.awaitTermination(1, TimeUnit.SECONDS); } }\n}\n\nclass Main {\n    record Printer(String name) implements Subscriber {\n        public void onMessage(String topic, String msg) { System.out.println(name + \" got [\" + topic + \"] \" + msg); }\n    }\n    public static void main(String[] args) throws InterruptedException {\n        Broker b = new Broker();\n        Subscriber email = new Printer(\"email\"), sms = new Printer(\"sms\");\n        b.topic(\"orders\").subscribe(email);\n        b.topic(\"orders\").subscribe(sms);\n        b.publish(\"orders\", \"order 1 placed\");\n        b.topic(\"orders\").unsubscribe(sms);\n        b.publish(\"orders\", \"order 1 shipped\");\n        b.shutdown();\n    }\n}"
          }
        }
      },
      {
        "key": "digital-wallet",
        "name": "Digital Wallet (Paytm)",
        "line": "Top up a wallet, send money to friends and see your history.",
        "project": {
          "difficulty": "Medium",
          "mock": "digital-wallet",
          "gh": null,
          "fr": [
            "Create a wallet for a user",
            "Top up from a bank or card",
            "Transfer money to another user",
            "See transaction history",
            "Refund or reverse a transaction"
          ],
          "nfr": [
            "Balances must always be correct: no money created or lost",
            "A retried request must not charge twice (idempotency)",
            "Concurrent transfers must not deadlock"
          ],
          "questions": [
            "Limits per transaction or per day?",
            "Do we need KYC levels with different limits?",
            "How are failures from the bank handled?",
            "Are offers or cashback in scope?"
          ],
          "entities": [
            {
              "name": "Wallet",
              "info": "Owner and balance"
            },
            {
              "name": "Transaction",
              "info": "From, to, amount, status, id"
            },
            {
              "name": "WalletService",
              "info": "Top-up, transfer, history"
            },
            {
              "name": "PaymentGateway",
              "info": "Bank or card top-ups"
            },
            {
              "name": "Ledger",
              "info": "An append-only record of every change"
            }
          ],
          "patterns": [
            {
              "name": "Strategy",
              "why": "Top-up sources: card, UPI, net banking"
            },
            {
              "name": "State",
              "why": "Transaction status: pending, success, failed, reversed"
            },
            {
              "name": "Observer",
              "why": "Notify both users after a transfer"
            },
            {
              "name": "Command",
              "why": "A transaction object that can be undone (reversal)"
            }
          ],
          "must": [
            "Store money in paise as long, never double",
            "Debit and credit together under both wallets' locks, taken in a fixed order to avoid deadlock",
            "Idempotency key on every transfer, so a network retry is ignored",
            "Keep an append-only ledger: balances can be rebuilt from it"
          ],
          "impl": {
            "title": "Safe transfers: fixed lock order and idempotency keys",
            "java": "import java.util.*;\nimport java.util.concurrent.atomic.AtomicLong;\n\nclass Wallet {\n    final String user; long balance;                    // paise, not rupees: never use double for money\n    final List<String> history = new ArrayList<>();\n    Wallet(String u) { user = u; }\n}\n\nclass WalletService {\n    private final Map<String, Wallet> wallets = new HashMap<>();\n    private final Set<String> seenRequests = new HashSet<>();       // idempotency: a retried request isn't applied twice\n    private final AtomicLong txIds = new AtomicLong();\n    Wallet open(String user) { return wallets.computeIfAbsent(user, Wallet::new); }\n\n    void topUp(String user, long paise) { Wallet w = open(user); synchronized (w) { w.balance += paise; w.history.add(\"+\" + paise + \" top-up\"); } }\n\n    String transfer(String requestId, String from, String to, long paise) {\n        synchronized (seenRequests) { if (!seenRequests.add(requestId)) return \"duplicate request ignored\"; }\n        Wallet a = wallets.get(from), b = wallets.get(to);\n        Wallet first = a.user.compareTo(b.user) < 0 ? a : b, second = first == a ? b : a;   // fixed lock order: no deadlock\n        synchronized (first) {\n            synchronized (second) {\n                if (a.balance < paise) return \"failed: insufficient balance\";\n                a.balance -= paise; b.balance += paise;               // both change together, under both locks\n                long id = txIds.incrementAndGet();\n                a.history.add(\"-\" + paise + \" to \" + to + \" tx\" + id);\n                b.history.add(\"+\" + paise + \" from \" + from + \" tx\" + id);\n                return \"ok tx\" + id;\n            }\n        }\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        WalletService s = new WalletService();\n        s.open(\"asha\"); s.open(\"ravi\");\n        s.topUp(\"asha\", 50_000);\n        System.out.println(s.transfer(\"req-1\", \"asha\", \"ravi\", 20_000));\n        System.out.println(s.transfer(\"req-1\", \"asha\", \"ravi\", 20_000));    // network retry\n        System.out.println(s.transfer(\"req-2\", \"ravi\", \"asha\", 90_000));\n        System.out.println(\"asha history \" + s.open(\"asha\").history);\n    }\n}"
          }
        }
      },
      {
        "key": "shopping-cart",
        "name": "Shopping Cart and Checkout (Amazon)",
        "line": "Add products to a cart, apply coupons and check out.",
        "project": {
          "difficulty": "Medium",
          "mock": "shopping-cart",
          "gh": null,
          "fr": [
            "Add, remove and change quantities in a cart",
            "Calculate the total with discounts, coupons and tax",
            "Check out: reserve stock, take payment, create an order",
            "Show order status"
          ],
          "nfr": [
            "Never sell more units than are in stock",
            "Pricing rules change often and must be easy to add"
          ],
          "questions": [
            "Can several coupons be combined?",
            "When is stock reserved: on add to cart, or at checkout?",
            "What if payment fails after stock is reserved?",
            "Guest checkout, saved carts across devices?"
          ],
          "entities": [
            {
              "name": "Product",
              "info": "Id, name, price"
            },
            {
              "name": "Cart / CartItem",
              "info": "Products and quantities"
            },
            {
              "name": "Discount / Coupon",
              "info": "Rules that lower the price"
            },
            {
              "name": "Inventory",
              "info": "Stock per product, reserve and release"
            },
            {
              "name": "Order",
              "info": "Items, total, status"
            },
            {
              "name": "PaymentService",
              "info": "Charges the user"
            }
          ],
          "patterns": [
            {
              "name": "Strategy",
              "why": "Each discount type (percent, flat, buy X get Y) is a strategy"
            },
            {
              "name": "Decorator",
              "why": "Stack discounts on a price"
            },
            {
              "name": "Observer",
              "why": "Notify the user and the warehouse when the order changes"
            },
            {
              "name": "Factory",
              "why": "Create the right payment method"
            }
          ],
          "must": [
            "Reserve stock at checkout for all items or none, atomically",
            "If payment fails, release the reserved stock",
            "Calculate prices on the server from current prices, never trust the client total",
            "Cap percentage coupons and check minimum order values"
          ],
          "impl": {
            "title": "Discount strategies and all-or-nothing stock reservation",
            "java": "import java.util.*;\n\nrecord Product(String id, String name, long price) {}\n\ninterface Discount { long apply(long subtotal, Map<Product, Integer> items); String label(); }   // Strategy\nrecord PercentOff(int pct, long cap) implements Discount {\n    public long apply(long s, Map<Product, Integer> i) { return Math.min(s * pct / 100, cap); }\n    public String label() { return pct + \"% off (max \" + cap + \")\"; }\n}\nrecord FlatOff(long amount, long minOrder) implements Discount {\n    public long apply(long s, Map<Product, Integer> i) { return s >= minOrder ? amount : 0; }\n    public String label() { return amount + \" off over \" + minOrder; }\n}\n\nclass Inventory {\n    private final Map<String, Integer> stock = new HashMap<>();\n    void add(String id, int n) { stock.merge(id, n, Integer::sum); }\n    // reserve everything or nothing, so two checkouts can't both take the last unit\n    synchronized boolean reserve(Map<Product, Integer> items) {\n        for (var e : items.entrySet()) if (stock.getOrDefault(e.getKey().id(), 0) < e.getValue()) return false;\n        items.forEach((p, n) -> stock.merge(p.id(), -n, Integer::sum));\n        return true;\n    }\n}\n\nclass Cart {\n    final Map<Product, Integer> items = new LinkedHashMap<>(); Discount coupon;\n    void add(Product p, int n) { items.merge(p, n, Integer::sum); }\n    long subtotal() { return items.entrySet().stream().mapToLong(e -> e.getKey().price() * e.getValue()).sum(); }\n    long total() { long s = subtotal(); return s - (coupon == null ? 0 : coupon.apply(s, items)); }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Inventory inv = new Inventory();\n        Product phone = new Product(\"p1\", \"Phone\", 20_000), cover = new Product(\"p2\", \"Cover\", 500);\n        inv.add(\"p1\", 1); inv.add(\"p2\", 10);\n        Cart a = new Cart(); a.add(phone, 1); a.add(cover, 2);\n        a.coupon = new PercentOff(10, 1500);\n        System.out.println(\"Subtotal \" + a.subtotal() + \", with \" + a.coupon.label() + \": \" + a.total());\n        System.out.println(\"Checkout A: \" + (inv.reserve(a.items) ? \"order placed\" : \"out of stock\"));\n        Cart b = new Cart(); b.add(phone, 1);\n        System.out.println(\"Checkout B: \" + (inv.reserve(b.items) ? \"order placed\" : \"out of stock\"));\n    }\n}"
          }
        }
      },
      {
        "key": "hotel-booking",
        "name": "Hotel Booking",
        "line": "Guests search rooms by dates, book, pay and cancel.",
        "project": {
          "difficulty": "Medium",
          "mock": "hotel-booking",
          "gh": null,
          "fr": [
            "Search available rooms by dates, type and guests",
            "Book a room for a date range and pay",
            "Cancel with a refund policy",
            "Hotel staff manage rooms and prices"
          ],
          "nfr": [
            "A room can never be booked twice for the same night",
            "Pricing can vary by season or day of week"
          ],
          "questions": [
            "Are dates check-in to check-out (the last day is free)?",
            "Book a room type, or a specific room?",
            "Cancellation and refund rules?",
            "Several hotels (a chain), or one?"
          ],
          "entities": [
            {
              "name": "Hotel",
              "info": "Rooms and bookings"
            },
            {
              "name": "Room",
              "info": "Number, type, booked nights"
            },
            {
              "name": "Booking",
              "info": "Guest, room, dates, price, status"
            },
            {
              "name": "Guest",
              "info": "Who books"
            },
            {
              "name": "PricingStrategy",
              "info": "Price for a room type and dates"
            },
            {
              "name": "Payment",
              "info": "For the booking"
            }
          ],
          "patterns": [
            {
              "name": "Strategy",
              "why": "Pricing: weekend, season, member discounts"
            },
            {
              "name": "State",
              "why": "Booking status: held, confirmed, cancelled, checked in"
            },
            {
              "name": "Observer",
              "why": "Confirmation and reminder messages"
            },
            {
              "name": "Factory",
              "why": "Create room types"
            }
          ],
          "must": [
            "A booking covers nights from check-in up to (not including) check-out",
            "Search and book in one locked step, or re-check availability while holding the lock",
            "Hold a room for a few minutes during payment, then release it if unpaid",
            "Cancelling frees exactly the booked nights"
          ],
          "impl": {
            "title": "Night-by-night availability, weekend pricing and cancellation",
            "java": "import java.time.LocalDate;\nimport java.util.*;\n\nenum RoomType { STANDARD, DELUXE }\nclass Room {\n    final String no; final RoomType type; final Set<LocalDate> booked = new HashSet<>();\n    Room(String no, RoomType t) { this.no = no; type = t; }\n    boolean freeFor(LocalDate in, LocalDate out) { return in.datesUntil(out).noneMatch(booked::contains); }   // checkout day is free\n}\nrecord Booking(String id, String guest, Room room, LocalDate in, LocalDate out, long price) {}\n\ninterface Pricing { long price(RoomType t, LocalDate in, LocalDate out); }\nclass WeekendPricing implements Pricing {\n    public long price(RoomType t, LocalDate in, LocalDate out) {\n        long base = t == RoomType.DELUXE ? 6000 : 3000;\n        return in.datesUntil(out).mapToLong(d -> d.getDayOfWeek().getValue() >= 6 ? base * 12 / 10 : base).sum();\n    }\n}\n\nclass Hotel {\n    private final List<Room> rooms; private final Pricing pricing; private final Map<String, Booking> bookings = new HashMap<>(); private int next = 1;\n    Hotel(List<Room> r, Pricing p) { rooms = r; pricing = p; }\n    List<Room> search(RoomType t, LocalDate in, LocalDate out) { return rooms.stream().filter(r -> r.type == t && r.freeFor(in, out)).toList(); }\n    synchronized Booking book(String guest, RoomType t, LocalDate in, LocalDate out) {   // check and book in one step\n        Room r = search(t, in, out).stream().findFirst().orElseThrow(() -> new IllegalStateException(\"No \" + t + \" room free\"));\n        in.datesUntil(out).forEach(r.booked::add);\n        Booking b = new Booking(\"B\" + next++, guest, r, in, out, pricing.price(t, in, out));\n        bookings.put(b.id(), b);\n        return b;\n    }\n    synchronized void cancel(String id) { Booking b = bookings.remove(id); b.in().datesUntil(b.out()).forEach(b.room().booked::remove); }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Hotel h = new Hotel(List.of(new Room(\"101\", RoomType.STANDARD), new Room(\"201\", RoomType.DELUXE)), new WeekendPricing());\n        LocalDate fri = LocalDate.of(2026, 12, 11), sun = fri.plusDays(2);\n        Booking b = h.book(\"Asha\", RoomType.DELUXE, fri, sun);\n        System.out.println(b.id() + \" room \" + b.room().no + \" price \" + b.price());\n        try { h.book(\"Ravi\", RoomType.DELUXE, fri.plusDays(1), sun.plusDays(1)); } catch (IllegalStateException e) { System.out.println(\"Ravi: \" + e.getMessage()); }\n        h.cancel(b.id());\n        System.out.println(\"After cancel, Ravi gets room \" + h.book(\"Ravi\", RoomType.DELUXE, fri.plusDays(1), sun.plusDays(1)).room().no);\n    }\n}"
          }
        }
      },
      {
        "key": "bookmyshow",
        "name": "BookMyShow (Movie Ticket Booking)",
        "line": "Pick a movie, a show and seats; hold them while you pay.",
        "project": {
          "difficulty": "Hard",
          "mock": "bookmyshow",
          "gh": "projects/movieticketbooking",
          "fr": [
            "Browse movies, cinemas and shows by city",
            "See the seat map for a show",
            "Select seats and hold them for a few minutes",
            "Pay to confirm, or the hold expires",
            "Cancel a booking"
          ],
          "nfr": [
            "Two users can never book the same seat",
            "Held seats are released automatically when the hold expires",
            "Handles a rush when a big movie opens"
          ],
          "questions": [
            "How long is a seat held during payment?",
            "Can a user book seats that are not next to each other?",
            "Seat types with different prices?",
            "Offers, coupons, food?",
            "Cancellation rules?"
          ],
          "entities": [
            {
              "name": "Movie / Cinema / Screen",
              "info": "What and where"
            },
            {
              "name": "Show",
              "info": "A movie on a screen at a time, with its seats"
            },
            {
              "name": "Seat",
              "info": "Free, held or booked; who holds it and until when"
            },
            {
              "name": "Booking",
              "info": "User, show, seats, amount, status"
            },
            {
              "name": "PaymentService",
              "info": "Charges the user"
            }
          ],
          "patterns": [
            {
              "name": "State",
              "why": "Seat: free, held, booked; Booking: pending, confirmed, cancelled"
            },
            {
              "name": "Strategy",
              "why": "Pricing per seat type, time or day"
            },
            {
              "name": "Observer",
              "why": "Notify the user on confirmation"
            },
            {
              "name": "Factory",
              "why": "Create different seat types"
            }
          ],
          "must": [
            "Hold all chosen seats or none, as one atomic step per show",
            "A hold has an expiry; an expired hold counts as free",
            "Confirm only if the same user still holds every seat and the hold has not expired",
            "Say how you scale: lock per show, or a database row lock / optimistic locking with a version"
          ],
          "impl": {
            "title": "Atomic seat holds with expiry, then confirm on payment",
            "java": "import java.util.*;\nimport java.util.concurrent.ConcurrentHashMap;\n\nenum SeatState { FREE, HELD, BOOKED }\nclass Seat { final String id; SeatState state = SeatState.FREE; String heldBy; long holdUntil; Seat(String id) { this.id = id; } }\n\nclass Show {\n    final String movie; final Map<String, Seat> seats = new LinkedHashMap<>();\n    Show(String movie, String... ids) { this.movie = movie; for (String s : ids) seats.put(s, new Seat(s)); }\n\n    // hold all requested seats or none, for a few minutes while the user pays\n    synchronized boolean hold(String user, List<String> ids, long now, long holdMs) {\n        for (String id : ids) {\n            Seat s = seats.get(id);\n            boolean expired = s.state == SeatState.HELD && s.holdUntil < now;\n            if (s.state == SeatState.BOOKED || (s.state == SeatState.HELD && !expired)) return false;\n        }\n        for (String id : ids) { Seat s = seats.get(id); s.state = SeatState.HELD; s.heldBy = user; s.holdUntil = now + holdMs; }\n        return true;\n    }\n    synchronized boolean confirm(String user, List<String> ids, long now) {\n        for (String id : ids) { Seat s = seats.get(id); if (s.state != SeatState.HELD || !user.equals(s.heldBy) || s.holdUntil < now) return false; }\n        ids.forEach(id -> seats.get(id).state = SeatState.BOOKED);     // payment succeeded\n        return true;\n    }\n}\n\nclass Main {\n    public static void main(String[] args) throws InterruptedException {\n        Show show = new Show(\"Inception\", \"A1\", \"A2\", \"A3\");\n        List<String> want = List.of(\"A1\", \"A2\");\n        Map<String, Boolean> got = new ConcurrentHashMap<>();\n        Thread asha = new Thread(() -> got.put(\"asha\", show.hold(\"asha\", want, 0, 300_000)));\n        Thread ravi = new Thread(() -> got.put(\"ravi\", show.hold(\"ravi\", want, 0, 300_000)));\n        asha.start(); ravi.start(); asha.join(); ravi.join();\n        System.out.println(\"Both tried A1,A2 at once: \" + got);              // exactly one true\n        String winner = got.get(\"asha\") ? \"asha\" : \"ravi\";\n        System.out.println(winner + \" pays in time: \" + show.confirm(winner, want, 60_000));\n        System.out.println(\"Meera wants A2,A3 later (A2 is sold): \" + show.hold(\"meera\", List.of(\"A2\", \"A3\"), 400_000, 300_000));\n    }\n}"
          }
        }
      },
      {
        "key": "chess",
        "name": "Chess",
        "line": "Two players move pieces on an 8x8 board until checkmate.",
        "project": {
          "difficulty": "Hard",
          "mock": "chess",
          "gh": "projects/chess",
          "fr": [
            "Set up the board and alternate turns",
            "Validate moves for each piece type",
            "Capture pieces; reject moves onto your own piece",
            "Detect check, checkmate and stalemate",
            "Special moves: castling, en passant, promotion"
          ],
          "nfr": [
            "Adding or changing a piece's rules must not touch other pieces",
            "Moves can be undone and replayed"
          ],
          "questions": [
            "Do we need check and checkmate, or only legal moves?",
            "Which special moves are in scope?",
            "Undo, move history, a timer?",
            "Human against human, or against an AI?"
          ],
          "entities": [
            {
              "name": "Game",
              "info": "Turn, players, history, result"
            },
            {
              "name": "Board",
              "info": "8x8 cells, path checks"
            },
            {
              "name": "Piece",
              "info": "Colour and how it moves; one subclass per type"
            },
            {
              "name": "Move",
              "info": "From, to, piece, captured piece"
            },
            {
              "name": "Player",
              "info": "Colour and name"
            }
          ],
          "patterns": [
            {
              "name": "Strategy / polymorphism",
              "why": "Each piece type knows its own legal moves"
            },
            {
              "name": "Command",
              "why": "Moves as objects, for undo and history"
            },
            {
              "name": "Memento",
              "why": "Save and restore the board"
            },
            {
              "name": "Factory",
              "why": "Create the starting position"
            }
          ],
          "must": [
            "Put canMove in each Piece subclass, not one big switch",
            "Sliding pieces (rook, bishop, queen) need a clear path; the knight jumps",
            "A move is illegal if it leaves your own king in check: simulate it, test, undo",
            "Keep a move history to support undo and repetition rules"
          ],
          "impl": {
            "title": "Piece classes with their own move rules, and turn validation",
            "java": "import java.util.*;\n\nenum Color { WHITE, BLACK }\nabstract class Piece {\n    final Color color; Piece(Color c) { color = c; }\n    abstract boolean canMove(Board b, int r1, int c1, int r2, int c2);       // each piece knows its own moves\n    abstract char symbol();\n    char show() { return color == Color.WHITE ? Character.toUpperCase(symbol()) : symbol(); }\n}\nclass Rook extends Piece {\n    Rook(Color c) { super(c); } char symbol() { return 'r'; }\n    boolean canMove(Board b, int r1, int c1, int r2, int c2) { return (r1 == r2 || c1 == c2) && b.pathClear(r1, c1, r2, c2); }\n}\nclass Bishop extends Piece {\n    Bishop(Color c) { super(c); } char symbol() { return 'b'; }\n    boolean canMove(Board b, int r1, int c1, int r2, int c2) { return Math.abs(r1 - r2) == Math.abs(c1 - c2) && b.pathClear(r1, c1, r2, c2); }\n}\nclass Knight extends Piece {\n    Knight(Color c) { super(c); } char symbol() { return 'n'; }\n    boolean canMove(Board b, int r1, int c1, int r2, int c2) { int dr = Math.abs(r1 - r2), dc = Math.abs(c1 - c2); return dr * dc == 2; }\n}\nclass King extends Piece {\n    King(Color c) { super(c); } char symbol() { return 'k'; }\n    boolean canMove(Board b, int r1, int c1, int r2, int c2) { return Math.max(Math.abs(r1 - r2), Math.abs(c1 - c2)) == 1; }\n}\n\nclass Board {\n    final Piece[][] g = new Piece[8][8];\n    boolean pathClear(int r1, int c1, int r2, int c2) {\n        int dr = Integer.signum(r2 - r1), dc = Integer.signum(c2 - c1);\n        for (int r = r1 + dr, c = c1 + dc; r != r2 || c != c2; r += dr, c += dc) if (g[r][c] != null) return false;\n        return true;\n    }\n}\n\nclass Game {\n    final Board board = new Board(); Color turn = Color.WHITE; final Deque<String> moves = new ArrayDeque<>();\n    String move(int r1, int c1, int r2, int c2) {\n        Piece p = board.g[r1][c1], target = board.g[r2][c2];\n        if (p == null || p.color != turn) return \"Not your piece\";\n        if (target != null && target.color == turn) return \"Can't capture your own piece\";\n        if (!p.canMove(board, r1, c1, r2, c2)) return \"Illegal move for \" + p.getClass().getSimpleName();\n        board.g[r2][c2] = p; board.g[r1][c1] = null;\n        moves.push(p.show() + \"\" + r1 + c1 + \"-\" + r2 + c2);\n        turn = turn == Color.WHITE ? Color.BLACK : Color.WHITE;\n        return \"OK\" + (target != null ? \", captured \" + target.getClass().getSimpleName() : \"\");\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Game g = new Game();\n        g.board.g[0][0] = new Rook(Color.WHITE); g.board.g[0][4] = new King(Color.WHITE); g.board.g[0][1] = new Knight(Color.WHITE);\n        g.board.g[7][0] = new Rook(Color.BLACK); g.board.g[7][4] = new King(Color.BLACK); g.board.g[5][2] = new Bishop(Color.BLACK);\n        System.out.println(g.move(0, 0, 7, 0));    // white rook takes black rook up the file\n        System.out.println(g.move(7, 4, 7, 6));    // black king tries 2 steps\n        System.out.println(g.move(5, 2, 2, 5));    // black bishop\n        System.out.println(g.move(0, 1, 2, 2));    // white knight\n        List<String> order = new ArrayList<>(g.moves); Collections.reverse(order);   // kept newest-first for undo\n        System.out.println(\"Moves so far: \" + order);\n    }\n}"
          }
        }
      },
      {
        "key": "food-delivery",
        "name": "Food Delivery (Zomato / Swiggy)",
        "line": "Customers order from restaurants; delivery partners pick up and deliver.",
        "project": {
          "difficulty": "Hard",
          "mock": "food-delivery",
          "gh": null,
          "fr": [
            "Browse restaurants and menus, and build a cart from one restaurant",
            "Place an order and pay",
            "Restaurant accepts and prepares the order",
            "Assign a delivery partner, track pickup and delivery",
            "Customer, restaurant and partner see live status"
          ],
          "nfr": [
            "An order only moves through valid status changes",
            "Partner assignment rules can change",
            "Status changes reach all apps quickly"
          ],
          "questions": [
            "Can a cart mix restaurants?",
            "How is a partner chosen: nearest, least busy, rating?",
            "What can be cancelled, and until when?",
            "Do we need ETAs and live location?"
          ],
          "entities": [
            {
              "name": "Customer / Restaurant / DeliveryPartner",
              "info": "The three actors"
            },
            {
              "name": "Menu / Item",
              "info": "What can be ordered"
            },
            {
              "name": "Cart",
              "info": "Items from one restaurant"
            },
            {
              "name": "Order",
              "info": "Items, status, partner, payment"
            },
            {
              "name": "AssignmentStrategy",
              "info": "Chooses a partner"
            },
            {
              "name": "NotificationService",
              "info": "Pushes status changes"
            }
          ],
          "patterns": [
            {
              "name": "State",
              "why": "Order lifecycle: placed, accepted, preparing, picked up, delivered, cancelled"
            },
            {
              "name": "Strategy",
              "why": "Partner assignment and delivery fee rules"
            },
            {
              "name": "Observer",
              "why": "Customer, restaurant and partner apps follow the order"
            },
            {
              "name": "Factory",
              "why": "Create payment methods"
            }
          ],
          "must": [
            "Write the allowed status changes in one table and reject everything else",
            "Assigning a partner must be atomic, so a partner never gets two orders by mistake",
            "Cancellation is allowed only before pickup",
            "Use events (Observer / a queue) so apps update without polling"
          ],
          "impl": {
            "title": "An order state machine with observers and partner assignment",
            "java": "import java.util.*;\n\nenum Status { PLACED, ACCEPTED, PREPARING, PICKED_UP, DELIVERED, CANCELLED }\n\nclass Order {\n    private static final Map<Status, Set<Status>> NEXT = Map.of(           // allowed state changes, in one place\n        Status.PLACED, EnumSet.of(Status.ACCEPTED, Status.CANCELLED),\n        Status.ACCEPTED, EnumSet.of(Status.PREPARING, Status.CANCELLED),\n        Status.PREPARING, EnumSet.of(Status.PICKED_UP),\n        Status.PICKED_UP, EnumSet.of(Status.DELIVERED),\n        Status.DELIVERED, EnumSet.noneOf(Status.class), Status.CANCELLED, EnumSet.noneOf(Status.class));\n    final String id; Status status = Status.PLACED; String partner;\n    private final List<OrderListener> listeners = new ArrayList<>();\n    Order(String id) { this.id = id; }\n    void listen(OrderListener l) { listeners.add(l); }\n    synchronized void move(Status to) {\n        if (!NEXT.get(status).contains(to)) throw new IllegalStateException(status + \" -> \" + to + \" not allowed\");\n        status = to;\n        listeners.forEach(l -> l.changed(this));                          // Observer: customer, restaurant, partner apps\n    }\n}\ninterface OrderListener { void changed(Order o); }\n\nrecord Partner(String name, double km, boolean free) {}\ninterface Assignment { Optional<Partner> pick(List<Partner> partners); }     // Strategy: nearest, fairest, highest rated...\nclass NearestFree implements Assignment {\n    public Optional<Partner> pick(List<Partner> ps) { return ps.stream().filter(Partner::free).min(Comparator.comparingDouble(Partner::km)); }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Order o = new Order(\"O1\");\n        o.listen(x -> System.out.println(\"Customer app: order \" + x.id + \" is \" + x.status));\n        o.move(Status.ACCEPTED);\n        o.move(Status.PREPARING);\n        Partner p = new NearestFree().pick(List.of(new Partner(\"Ravi\", 2.5, true), new Partner(\"Meera\", 0.8, false), new Partner(\"Kabir\", 1.2, true))).get();\n        o.partner = p.name();\n        System.out.println(\"Assigned \" + p.name());\n        o.move(Status.PICKED_UP);\n        try { o.move(Status.CANCELLED); } catch (IllegalStateException e) { System.out.println(\"Rejected: \" + e.getMessage()); }\n        o.move(Status.DELIVERED);\n    }\n}"
          }
        }
      },
      {
        "key": "cab-booking",
        "name": "Cab Booking (Uber / Ola)",
        "line": "Riders request rides, nearby drivers are matched, the trip runs and is paid.",
        "project": {
          "difficulty": "Hard",
          "mock": "cab-booking",
          "gh": null,
          "fr": [
            "Rider requests a ride with pickup, drop and vehicle type",
            "Match a nearby free driver, who accepts or rejects",
            "Trip lifecycle: accepted, started, completed, cancelled",
            "Calculate the fare, with surge pricing",
            "Ratings for riders and drivers"
          ],
          "nfr": [
            "A driver is never matched to two trips at once",
            "Matching is fast even with many drivers",
            "Fare rules differ by city and vehicle type"
          ],
          "questions": [
            "How is \"nearby\" decided, and how far do we search?",
            "What if a driver rejects or no driver is found?",
            "How is surge calculated?",
            "Shared rides, scheduled rides?",
            "Cancellation fees?"
          ],
          "entities": [
            {
              "name": "Rider / Driver",
              "info": "Driver has location, vehicle, availability"
            },
            {
              "name": "Trip",
              "info": "Rider, driver, route, state, fare"
            },
            {
              "name": "MatchingStrategy",
              "info": "Finds a driver"
            },
            {
              "name": "FareStrategy",
              "info": "Base, per km, surge"
            },
            {
              "name": "LocationService",
              "info": "Driver locations, nearest search"
            }
          ],
          "patterns": [
            {
              "name": "Strategy",
              "why": "Matching (nearest, best rated) and fares per vehicle type"
            },
            {
              "name": "State",
              "why": "Trip states and which actions each allows"
            },
            {
              "name": "Observer",
              "why": "Rider sees driver location and trip updates"
            },
            {
              "name": "Factory",
              "why": "Create vehicle types"
            }
          ],
          "must": [
            "Matching must mark the driver busy in the same atomic step",
            "Use a spatial index (geohash, quadtree) to find nearby drivers, not a scan of all drivers",
            "Retry with the next driver on reject or timeout",
            "Fare is computed at the end from the actual trip, multiplied by surge"
          ],
          "impl": {
            "title": "Nearest free driver matching, trip states and fare strategies",
            "java": "import java.util.*;\n\nenum TripState { REQUESTED, ACCEPTED, STARTED, COMPLETED }\nclass Driver { final String name; double x, y; boolean busy; Driver(String n, double x, double y) { name = n; this.x = x; this.y = y; } }\nclass Trip {\n    final String rider; final double fromX, fromY, toX, toY; Driver driver; TripState state = TripState.REQUESTED;\n    Trip(String r, double fx, double fy, double tx, double ty) { rider = r; fromX = fx; fromY = fy; toX = tx; toY = ty; }\n    double km() { return Math.hypot(toX - fromX, toY - fromY); }\n}\n\ninterface FareStrategy { long fare(Trip t, double surge); }             // Strategy: per vehicle type / city\nclass MiniFare implements FareStrategy { public long fare(Trip t, double surge) { return Math.round((50 + 12 * t.km()) * surge); } }\n\nclass Dispatch {\n    private final List<Driver> drivers;\n    Dispatch(List<Driver> d) { drivers = d; }\n    // nearest free driver; synchronized so one driver never gets two trips at once\n    synchronized Optional<Driver> match(Trip t) {\n        Optional<Driver> d = drivers.stream().filter(x -> !x.busy).min(Comparator.comparingDouble(x -> Math.hypot(x.x - t.fromX, x.y - t.fromY)));\n        d.ifPresent(x -> { x.busy = true; t.driver = x; t.state = TripState.ACCEPTED; });\n        return d;\n    }\n    synchronized long complete(Trip t, FareStrategy fares, double surge) {\n        if (t.state != TripState.STARTED) throw new IllegalStateException(\"Trip not started\");\n        t.state = TripState.COMPLETED; t.driver.busy = false; t.driver.x = t.toX; t.driver.y = t.toY;\n        return fares.fare(t, surge);\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Dispatch d = new Dispatch(List.of(new Driver(\"Ravi\", 0, 5), new Driver(\"Kabir\", 1, 1)));\n        Trip a = new Trip(\"Asha\", 0, 0, 3, 4), b = new Trip(\"Meera\", 0, 0, 6, 8), c = new Trip(\"Dev\", 0, 0, 1, 1);\n        System.out.println(\"Asha gets \" + d.match(a).map(x -> x.name).orElse(\"no driver\"));\n        System.out.println(\"Meera gets \" + d.match(b).map(x -> x.name).orElse(\"no driver\"));\n        System.out.println(\"Dev gets \" + d.match(c).map(x -> x.name).orElse(\"no driver\"));\n        a.state = TripState.STARTED;\n        System.out.println(\"Asha pays \" + d.complete(a, new MiniFare(), 1.5));\n        System.out.println(\"Dev retries, gets \" + d.match(c).map(x -> x.name).orElse(\"no driver\"));\n    }\n}"
          }
        }
      }
    ]
  };
})();
