/* LLD topic pages: OOP fundamentals, Design principles, Concurrency (in the order of the YouTube Concurrency playlist).
   Each topic: a one-line idea, the key points, a runnable Java example (class Main), what interviewers
   look for, and a practice task. `lesson` words find the matching lesson in the LLD course.
   Shown by lld/index.html?t=<section>&p=<topic>. */
(function () {
  const S = [
    {
      key: 'oop', title: 'OOP fundamentals', short: 'OOP',
      intro: 'The building blocks every LLD answer stands on: how objects hold state, hide it, share behaviour and relate to each other.',
      lesson: ['oop', 'object oriented', 'foundations', 'what is low level design'],
      items: [
        {
          key: 'classes-objects', name: 'Classes and objects',
          line: 'A class is the blueprint; an object is one thing built from it, with its own state.',
          points: [
            'A class groups data (fields) with the behaviour (methods) that works on that data.',
            'Each object has its own copy of the fields: two BankAccount objects have separate balances.',
            'Constructors set an object up in a valid state from the start, so it is never half-made.',
            'static members belong to the class, not to any one object (for example a shared counter).',
          ],
          code: { title: 'Two accounts, separate state', java: `class BankAccount {
    private static int created = 0;   // shared by all accounts
    private final String owner;
    private double balance;

    BankAccount(String owner, double opening) {
        this.owner = owner;
        this.balance = opening;
        created++;
    }
    void deposit(double amount) { balance += amount; }
    double balance() { return balance; }
    static int created() { return created; }
}

class Main {
    public static void main(String[] args) {
        BankAccount a = new BankAccount("Asha", 100);
        BankAccount b = new BankAccount("Ravi", 50);
        a.deposit(25);
        System.out.println("Asha: " + a.balance());   // 125.0
        System.out.println("Ravi: " + b.balance());   // 50.0, untouched
        System.out.println("Accounts made: " + BankAccount.created());
    }
}` },
          tip: 'Interviewers check that every object starts valid. Put required values in the constructor and mark fields that never change as final.',
          practice: 'Write a Book class with title, author and a copiesAvailable count. Add borrow() and giveBack(), and refuse to borrow when no copies are left.',
        },
        {
          key: 'encapsulation', name: 'Encapsulation',
          line: 'Keep the data private and let the object control every change to it.',
          points: [
            'Fields are private; the outside world uses methods that enforce the rules.',
            'The object can never be put into an invalid state, like a negative balance.',
            'You can change how data is stored later without breaking the code that uses it.',
            'Getters for everything plus setters for everything is not encapsulation: expose behaviour, not fields.',
          ],
          code: { title: 'The account protects its balance', java: `class Account {
    private double balance;   // nobody outside can set this directly

    void deposit(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("Deposit must be positive");
        balance += amount;
    }
    boolean withdraw(double amount) {
        if (amount <= 0 || amount > balance) return false;   // rule lives in one place
        balance -= amount;
        return true;
    }
    double balance() { return balance; }
}

class Main {
    public static void main(String[] args) {
        Account acc = new Account();
        acc.deposit(100);
        System.out.println("Withdraw 30: " + acc.withdraw(30));    // true
        System.out.println("Withdraw 500: " + acc.withdraw(500));  // false, balance stays valid
        System.out.println("Balance: " + acc.balance());           // 70.0
    }
}` },
          tip: 'If your design has public fields or a setter for every field, expect the question "who stops this from going negative?" Show the rule inside the class.',
          practice: 'Make a Temperature class that stores Celsius privately and only accepts values above -273.15. Add getters for Celsius and Fahrenheit.',
        },
        {
          key: 'abstraction', name: 'Abstraction',
          line: 'Show what an object does and hide how it does it.',
          points: [
            'Callers depend on a simple contract, such as pay(amount), not on the details behind it.',
            'In Java this is usually an interface or an abstract class.',
            'It keeps the rest of the system simple: the checkout code does not care whether it is UPI or a card.',
            'Encapsulation hides the data; abstraction hides the complexity.',
          ],
          code: { title: 'Checkout only knows "pay"', java: `interface PaymentMethod {
    boolean pay(double amount);
}

class UpiPayment implements PaymentMethod {
    private final String upiId;
    UpiPayment(String upiId) { this.upiId = upiId; }
    public boolean pay(double amount) {
        System.out.println("Collect request of " + amount + " sent to " + upiId);
        return true;
    }
}

class CardPayment implements PaymentMethod {
    public boolean pay(double amount) {
        System.out.println("Card charged " + amount + " after OTP check");
        return true;
    }
}

class Checkout {
    // Depends on the idea of paying, not on any one payment method
    void complete(double total, PaymentMethod method) {
        if (method.pay(total)) System.out.println("Order placed");
    }
}

class Main {
    public static void main(String[] args) {
        Checkout c = new Checkout();
        c.complete(499, new UpiPayment("asha@okbank"));
        c.complete(1299, new CardPayment());
    }
}` },
          tip: 'Name the abstraction after what it means to the business (PaymentMethod, Notifier), not after a technology.',
          practice: 'Create a Notifier interface with send(user, message) and implement Email and SMS versions. A Reminder class should work with either.',
        },
        {
          key: 'inheritance', name: 'Inheritance',
          line: 'A subclass is a more specific kind of its parent and reuses its code.',
          points: [
            'Use it only for a true "is-a" relationship: a SavingsAccount is an Account.',
            'The subclass can add fields and override methods; super calls the parent version.',
            'Deep inheritance trees are fragile: a change in the parent can break every child.',
            'Java allows one parent class but many interfaces.',
          ],
          code: { title: 'A savings account adds interest', java: `class Account {
    protected double balance;
    Account(double balance) { this.balance = balance; }
    void monthEnd() { }                       // default: nothing happens
    double balance() { return balance; }
}

class SavingsAccount extends Account {
    private final double monthlyRate;
    SavingsAccount(double balance, double monthlyRate) {
        super(balance);                       // reuse the parent's setup
        this.monthlyRate = monthlyRate;
    }
    @Override
    void monthEnd() { balance += balance * monthlyRate; }
}

class Main {
    public static void main(String[] args) {
        Account plain = new Account(1000);
        Account savings = new SavingsAccount(1000, 0.01);
        plain.monthEnd();
        savings.monthEnd();
        System.out.println("Plain: " + plain.balance());      // 1000.0
        System.out.println("Savings: " + savings.balance());  // 1010.0
    }
}` },
          tip: 'Be ready to defend each "extends". If the honest answer is "it has a" rather than "it is a", use composition instead.',
          practice: 'Model Employee with a monthlyPay() method, then Manager (adds a bonus) and Intern (fixed stipend). Print the pay for a mixed list.',
        },
        {
          key: 'polymorphism', name: 'Polymorphism',
          line: 'One call, different behaviour depending on the actual object.',
          points: [
            'Runtime polymorphism: an overridden method is chosen from the real object type, even through a parent reference.',
            'Compile-time polymorphism: overloading, where the method is picked by its parameter types.',
            'It lets you add new types without touching the code that loops over them.',
            'It is what makes Strategy, State and most other patterns work.',
          ],
          code: { title: 'The same call, three behaviours', java: `import java.util.List;

abstract class Shape {
    abstract double area();
}
class Circle extends Shape {
    private final double r;
    Circle(double r) { this.r = r; }
    double area() { return Math.PI * r * r; }
}
class Square extends Shape {
    private final double side;
    Square(double side) { this.side = side; }
    double area() { return side * side; }
}

class Printer {
    // overloading: chosen at compile time by parameter type
    static void show(int value) { System.out.println("int " + value); }
    static void show(String value) { System.out.println("text " + value); }
}

class Main {
    public static void main(String[] args) {
        List<Shape> shapes = List.of(new Circle(1), new Square(3));
        for (Shape s : shapes) {
            // overriding: chosen at runtime from the actual object
            System.out.printf("%s area = %.2f%n", s.getClass().getSimpleName(), s.area());
        }
        Printer.show(42);
        Printer.show("hello");
    }
}` },
          tip: 'A classic question: "which runs at runtime, overloading or overriding?" Overriding. Overloading is resolved by the compiler.',
          practice: 'Build a list of Vehicle objects (Bike, Car, Truck) where each returns its own toll. Total the tolls for a mixed list without any if/else on the type.',
        },
        {
          key: 'interface-vs-abstract', name: 'Interface vs abstract class',
          line: 'An interface is a contract; an abstract class is a partly built parent.',
          points: [
            'Interface: what a type can do. A class can implement many of them.',
            'Abstract class: shared state and code for closely related classes. A class can extend only one.',
            'Prefer interfaces for roles (Payable, Comparable); use an abstract class to share real implementation.',
            'Since Java 8, interfaces can have default methods, but still no instance fields.',
          ],
          code: { title: 'Roles as interfaces, shared code in a base class', java: `interface Chargeable { void charge(int minutes); }
interface Trackable { String location(); }

abstract class Vehicle implements Trackable {
    protected final String plate;          // shared state
    Vehicle(String plate) { this.plate = plate; }
    public String location() { return plate + " at gate 2"; }   // shared code
    abstract int wheels();
}

class ElectricCar extends Vehicle implements Chargeable {
    ElectricCar(String plate) { super(plate); }
    int wheels() { return 4; }
    public void charge(int minutes) { System.out.println(plate + " charging for " + minutes + " min"); }
}

class Main {
    public static void main(String[] args) {
        ElectricCar car = new ElectricCar("DL01AB1234");
        car.charge(30);
        System.out.println(car.location() + ", wheels: " + car.wheels());
    }
}` },
          tip: 'Say why you picked each one. "Interface because several unrelated classes need this ability" is the answer they want.',
          practice: 'Design Playable and Downloadable interfaces and an abstract Media class with a title. Make Song (both abilities) and LiveStream (only Playable).',
        },
        {
          key: 'composition', name: 'Composition over inheritance',
          line: 'Build objects out of other objects instead of stacking parent classes.',
          points: [
            'Composition is "has-a": a Car has an Engine. Inheritance is "is-a".',
            'Parts can be swapped at runtime, which inheritance cannot do.',
            'It avoids a class explosion (GasCar, ElectricCar, GasCarWithSunroof, ...).',
            'Most design patterns are composition: Strategy, Decorator, Observer.',
          ],
          code: { title: 'Swap the engine, keep the car', java: `interface Engine { String start(); }
class PetrolEngine implements Engine { public String start() { return "Petrol engine roars"; } }
class ElectricMotor implements Engine { public String start() { return "Electric motor hums"; } }

class Car {
    private Engine engine;                  // has-a, not is-a
    Car(Engine engine) { this.engine = engine; }
    void replaceEngine(Engine e) { this.engine = e; }   // change behaviour at runtime
    void drive() { System.out.println(engine.start() + ", car moves"); }
}

class Main {
    public static void main(String[] args) {
        Car car = new Car(new PetrolEngine());
        car.drive();
        car.replaceEngine(new ElectricMotor());
        car.drive();
    }
}` },
          tip: 'If your diagram has more than two levels of inheritance, expect to be asked to refactor it with composition.',
          practice: 'A Logger must write to the console or a file, with or without timestamps. Model it with composition so any combination works without new subclasses.',
        },
        {
          key: 'relationships', name: 'Association, aggregation, composition',
          line: 'How strongly two classes are tied, and who owns whose lifetime.',
          points: [
            'Association: two objects simply know each other (a Teacher teaches Students).',
            'Aggregation: a weak "has-a". The part lives on without the whole (a Team has Players).',
            'Composition: a strong "has-a". The part is created and destroyed with the whole (an Order has OrderLines).',
            'Dependency: one class just uses another for a moment, such as a method parameter.',
          ],
          code: { title: 'Weak and strong has-a', java: `import java.util.ArrayList;
import java.util.List;

class Player {
    final String name;
    Player(String name) { this.name = name; }
}

class Team {                                  // aggregation: players exist on their own
    private final List<Player> players = new ArrayList<>();
    void add(Player p) { players.add(p); }
    int size() { return players.size(); }
}

class Order {                                 // composition: lines live and die with the order
    private final List<String> lines = new ArrayList<>();
    void addLine(String item, int qty) { lines.add(qty + " x " + item); }
    List<String> lines() { return List.copyOf(lines); }
}

class Main {
    public static void main(String[] args) {
        Player p = new Player("Asha");
        Team team = new Team();
        team.add(p);
        team = null;                          // team gone, the player still exists
        System.out.println(p.name + " still exists");

        Order order = new Order();
        order.addLine("Pen", 2);
        System.out.println("Order lines: " + order.lines());
    }
}` },
          tip: 'In UML, a filled diamond means composition and a hollow diamond means aggregation. Mixing them up is a common slip.',
          practice: 'Model a Library with Books (composition or aggregation? explain) and Members who borrow them (association). Draw it, then code it.',
        },
        {
          key: 'uml', name: 'Reading a UML class diagram',
          line: 'The shorthand interviewers expect you to draw quickly and read correctly.',
          points: [
            'A box has three parts: class name, fields, methods. + is public, - is private, # is protected.',
            'Solid line with a hollow triangle: inheritance. Dashed line with a hollow triangle: implements an interface.',
            'Filled diamond: composition. Hollow diamond: aggregation. Plain arrow: association.',
            'Numbers on the ends give multiplicity, like 1 and 0..* for "one lot has many floors".',
          ],
          code: { title: 'The diagram as code', java: `import java.util.ArrayList;
import java.util.List;

// ParkingLot "1" *-- "many" Floor      (composition, filled diamond on ParkingLot)
// Vehicle <|-- Car                      (inheritance, solid line, hollow triangle)
// Payment <|.. UpiPayment               (implements, dashed line, hollow triangle)

interface Payment { boolean pay(double amount); }
class UpiPayment implements Payment { public boolean pay(double a) { return true; } }

abstract class Vehicle { abstract String type(); }
class Car extends Vehicle { String type() { return "CAR"; } }

class Floor { final int number; Floor(int n) { number = n; } }

class ParkingLot {
    private final List<Floor> floors = new ArrayList<>();
    ParkingLot(int count) { for (int i = 0; i < count; i++) floors.add(new Floor(i)); }
    int floors() { return floors.size(); }
}

class Main {
    public static void main(String[] args) {
        System.out.println("Floors: " + new ParkingLot(3).floors());
        System.out.println("Vehicle: " + new Car().type());
        System.out.println("Paid: " + new UpiPayment().pay(40));
    }
}` },
          tip: 'Draw relationships before you list every field. Interviewers care more about the arrows than the getters.',
          practice: 'Draw the class diagram for a library: Library, Book, Member, Loan. Mark each relationship type and its multiplicity.',
        },
      ],
    },
    {
      key: 'principles', title: 'Design principles', short: 'Principles',
      intro: 'SOLID and the other rules of thumb that decide whether a design survives its first change request.',
      lesson: ['solid', 'principle', 'design principles'],
      items: [
        {
          key: 'srp', name: 'Single Responsibility (S)',
          line: 'A class should have one reason to change.',
          points: [
            'One responsibility means one group of people who would ask for a change, not one method.',
            'An Invoice that calculates totals, prints PDFs and emails itself changes for three different reasons.',
            'Split it so a change to the PDF layout cannot break the tax calculation.',
            'Smaller classes are also easier to test on their own.',
          ],
          code: { title: 'Split the invoice by reason to change', java: `class Invoice {
    final double amount;
    Invoice(double amount) { this.amount = amount; }
    double total() { return amount * 1.18; }              // pricing rules only
}

class InvoicePrinter {                                    // changes when the layout changes
    String print(Invoice inv) { return "INVOICE  total: " + String.format("%.2f", inv.total()); }
}

class InvoiceMailer {                                     // changes when email delivery changes
    void send(String to, String body) { System.out.println("Emailing " + to + " -> " + body); }
}

class Main {
    public static void main(String[] args) {
        Invoice inv = new Invoice(1000);
        String doc = new InvoicePrinter().print(inv);
        new InvoiceMailer().send("asha@example.com", doc);
    }
}` },
          tip: 'Say who would ask for each change: "finance changes the totals, design changes the layout". That shows you understand the principle, not just the name.',
          practice: 'A UserService validates input, saves to the database and sends a welcome email. Split it into classes with one reason to change each.',
        },
        {
          key: 'ocp', name: 'Open/Closed (O)',
          line: 'Add new behaviour by adding code, not by editing code that already works.',
          points: [
            'Open for extension, closed for modification.',
            'A growing if/else or switch on a type is the usual warning sign.',
            'Put the varying part behind an interface and add a new class for each new case.',
            'Strategy, Decorator and Observer all exist to follow this principle.',
          ],
          code: { title: 'A new discount is a new class', java: `import java.util.List;

interface Discount { double apply(double price); }
class NoDiscount implements Discount { public double apply(double p) { return p; } }
class FestiveDiscount implements Discount { public double apply(double p) { return p * 0.8; } }
class MemberDiscount implements Discount { public double apply(double p) { return p - 50; } }

class Checkout {
    // never needs editing when a new discount appears
    double pay(double price, Discount d) { return d.apply(price); }
}

class Main {
    public static void main(String[] args) {
        Checkout c = new Checkout();
        for (Discount d : List.of(new NoDiscount(), new FestiveDiscount(), new MemberDiscount())) {
            System.out.println(d.getClass().getSimpleName() + ": " + c.pay(500, d));
        }
    }
}` },
          tip: 'When the interviewer adds a new requirement, show that you only add a class. That is the moment they are testing.',
          practice: 'A ShippingCost calculator has a switch on courier name. Refactor it so adding a new courier needs no edits to existing classes.',
        },
        {
          key: 'lsp', name: 'Liskov Substitution (L)',
          line: 'A subclass must work anywhere its parent is expected, without surprises.',
          points: [
            'If code works with a Bird, it must still work when handed any subclass of Bird.',
            'Warning signs: overriding a method to throw "not supported", or tightening its rules.',
            'The classic example: Square extends Rectangle breaks code that sets width and height separately.',
            'Fix it by changing the hierarchy, often by splitting out a smaller interface.',
          ],
          code: { title: 'Only flying birds promise to fly', java: `import java.util.List;

interface Bird { String name(); }
interface FlyingBird extends Bird { String fly(); }

class Sparrow implements FlyingBird {
    public String name() { return "Sparrow"; }
    public String fly() { return "Sparrow flies"; }
}
class Penguin implements Bird {          // does NOT claim it can fly, so nothing breaks
    public String name() { return "Penguin"; }
}

class Main {
    static void migrate(List<FlyingBird> birds) {
        for (FlyingBird b : birds) System.out.println(b.fly());   // safe for every FlyingBird
    }
    public static void main(String[] args) {
        migrate(List.of(new Sparrow()));
        Bird p = new Penguin();
        System.out.println(p.name() + " walks instead");
    }
}` },
          tip: 'A method that throws UnsupportedOperationException in a subclass is the red flag interviewers look for.',
          practice: 'ReadOnlyFile extends File and throws on write(). Redesign the hierarchy so no subclass has to refuse a method its parent promises.',
        },
        {
          key: 'isp', name: 'Interface Segregation (I)',
          line: 'No class should be forced to implement methods it does not use.',
          points: [
            'Prefer several small, focused interfaces over one big one.',
            'A fat interface forces empty or throwing implementations.',
            'Clients depend only on what they actually call, so changes ripple less.',
            'A class can still implement several small interfaces when it really does all of it.',
          ],
          code: { title: 'Small interfaces, honest classes', java: `interface Printer { void print(String doc); }
interface Scanner { String scan(); }

class BasicPrinter implements Printer {
    public void print(String doc) { System.out.println("Printing: " + doc); }
}

class OfficeMachine implements Printer, Scanner {
    public void print(String doc) { System.out.println("Office print: " + doc); }
    public String scan() { return "scanned page"; }
}

class Main {
    public static void main(String[] args) {
        Printer p = new BasicPrinter();           // no fake scan() or fax() needed
        p.print("ticket");
        OfficeMachine m = new OfficeMachine();
        m.print("report");
        System.out.println(m.scan());
    }
}` },
          tip: 'Point at any method in your design that some implementers would leave empty. Splitting that interface is the fix they expect.',
          practice: 'A Worker interface has work(), eat() and sleep(). Robots implement it too. Split it so Robot does not have to fake eating and sleeping.',
        },
        {
          key: 'dip', name: 'Dependency Inversion (D)',
          line: 'Depend on abstractions, and let the details be plugged in from outside.',
          points: [
            'High-level policy (OrderService) should not create low-level details (MySqlDatabase) with new.',
            'Both depend on an interface; the concrete class is passed in, usually through the constructor.',
            'You can then swap the real gateway for a fake one in tests.',
            'Dependency injection is the everyday way to apply it.',
          ],
          code: { title: 'The service gets its gateway from outside', java: `interface PaymentGateway { boolean charge(String user, double amount); }

class RazorpayGateway implements PaymentGateway {
    public boolean charge(String user, double amount) { System.out.println("Charging " + user + " " + amount); return true; }
}
class FakeGateway implements PaymentGateway {         // used in tests
    public boolean charge(String user, double amount) { return true; }
}

class OrderService {
    private final PaymentGateway gateway;
    OrderService(PaymentGateway gateway) { this.gateway = gateway; }   // injected, not created
    String place(String user, double total) { return gateway.charge(user, total) ? "PLACED" : "FAILED"; }
}

class Main {
    public static void main(String[] args) {
        System.out.println(new OrderService(new RazorpayGateway()).place("asha", 299));
        System.out.println("In tests: " + new OrderService(new FakeGateway()).place("test", 1));
    }
}` },
          tip: 'If a service does "new SomeDatabase()" inside, expect "how would you test this?" Constructor injection is the answer.',
          practice: 'A ReportService writes reports straight to a file with new FileWriter(). Change it so it can write to a file, to S3, or to memory in tests.',
        },
        {
          key: 'dry', name: 'DRY',
          line: "Don't repeat yourself: every piece of knowledge should live in one place.",
          points: [
            'Duplicated rules drift apart: someone fixes one copy and forgets the other.',
            'Pull the shared rule into one method or class and call it from both places.',
            'DRY is about knowledge, not identical-looking lines: two similar bits of code that change for different reasons can stay separate.',
          ],
          code: { title: 'One place for the GST rule', java: `class Tax {
    static final double GST = 0.18;
    static double withGst(double amount) { return Math.round(amount * (1 + GST) * 100) / 100.0; }
}

class Main {
    public static void main(String[] args) {
        // both screens use the same rule, so a rate change is one edit
        System.out.println("Cart total: " + Tax.withGst(499));
        System.out.println("Invoice total: " + Tax.withGst(1299));
    }
}` },
          tip: 'Use DRY to justify a helper class, but do not merge code that only looks alike. Interviewers like hearing that nuance.',
          practice: 'Email validation is copied in the signup, login and profile screens. Move it to one place and make all three use it.',
        },
        {
          key: 'kiss', name: 'KISS',
          line: 'Keep it simple: the easiest design that meets the requirements wins.',
          points: [
            'Clever code is hard to read, review and debug.',
            'Start with the straightforward version; add patterns only when a requirement needs them.',
            'In interviews, a clean simple design you can finish beats a perfect one you cannot.',
          ],
          code: { title: 'Plain beats clever', java: `class Main {
    // simple and obvious: a year is a leap year if divisible by 4,
    // except centuries, unless divisible by 400
    static boolean isLeap(int y) {
        if (y % 400 == 0) return true;
        if (y % 100 == 0) return false;
        return y % 4 == 0;
    }
    public static void main(String[] args) {
        for (int y : new int[]{1900, 2000, 2024, 2026}) System.out.println(y + " leap? " + isLeap(y));
    }
}` },
          tip: 'If you reach for a pattern, say which requirement forces it. "Just in case" is not a reason.',
          practice: 'Take a method you wrote with nested ternaries or a long stream chain and rewrite it so a new teammate can read it in one go.',
        },
        {
          key: 'yagni', name: 'YAGNI',
          line: "You aren't gonna need it: don't build features nobody asked for.",
          points: [
            'Extra hooks, settings and abstractions for imagined futures cost time and make code harder to change.',
            'Design so that adding the feature later is easy, but do not add it now.',
            'In an interview, confirm scope first, then build only that.',
          ],
          code: { title: 'Build what was asked', java: `class Ticket {
    final String plate;
    final long entryMillis;
    Ticket(String plate, long entryMillis) { this.plate = plate; this.entryMillis = entryMillis; }
    // No loyalty points, no multi-currency, no plugin system: nobody asked.
    long hoursParked(long nowMillis) { return Math.max(1, (nowMillis - entryMillis + 3_599_999) / 3_600_000); }
}

class Main {
    public static void main(String[] args) {
        Ticket t = new Ticket("KA01AB1234", 0);
        System.out.println("Hours to bill: " + t.hoursParked(2 * 3_600_000 + 60_000));   // 3
    }
}` },
          tip: 'Saying "that is out of scope, but here is where it would plug in" scores better than building it.',
          practice: 'List three features you might be tempted to add to a URL shortener on day one, and explain why each can wait.',
        },
        {
          key: 'demeter', name: 'Law of Demeter',
          line: 'Talk to your direct collaborators, not to their insides.',
          points: [
            'order.getCustomer().getAddress().getCity() reaches through three objects and breaks if any of them changes.',
            'Ask the object for what you need instead: order.deliveryCity().',
            'Also called "tell, don\'t ask": give objects work to do rather than pulling their data out.',
          ],
          code: { title: 'Ask the order, not its insides', java: `class Address {
    private final String city;
    Address(String city) { this.city = city; }
    String city() { return city; }
}
class Customer {
    private final Address address;
    Customer(Address address) { this.address = address; }
    String city() { return address.city(); }
}
class Order {
    private final Customer customer;
    Order(Customer customer) { this.customer = customer; }
    String deliveryCity() { return customer.city(); }    // callers don't dig through objects
}

class Main {
    public static void main(String[] args) {
        Order o = new Order(new Customer(new Address("Pune")));
        System.out.println("Ship to: " + o.deliveryCity());
    }
}` },
          tip: 'Long getter chains in your code are an easy thing for an interviewer to point at. One method on the right object fixes it.',
          practice: 'Find a chain like a.getB().getC().doThing() in a design of yours and move the behaviour so the caller makes a single call.',
        },
      ],
    },
    {
      "key": "concurrency",
      "title": "Concurrency",
      "short": "Concurrency",
      "intro": "Follows the YouTube series: an introduction, then Correctness (keep shared data right), Coordination (hand work between threads) and Scarcity (share a few resources).",
      "lesson": [],
      "items": [
        {
          "key": "intro",
          "name": "Introduction to concurrency",
          "group": "Introduction",
          "line": "Several things running at the same time in one program, and the three kinds of problems that come with it.",
          "points": [
            "A thread is a separate path of execution inside the same program. Threads share the same memory, which is what makes them fast and what makes them dangerous.",
            "Use a thread pool (ExecutorService) instead of creating raw threads: it reuses a fixed number of threads, and submit() gives you a Future to wait on the result.",
            "Every concurrency problem in an LLD round falls into one of three buckets, and this series follows them in order: Correctness, Coordination and Scarcity.",
            "Correctness: shared data must not get corrupted. Coordination: threads must hand work to each other safely. Scarcity: many threads compete for a few resources."
          ],
          "code": {
            "title": "Two tasks on a thread pool",
            "java": "import java.util.concurrent.ExecutorService;\nimport java.util.concurrent.Executors;\nimport java.util.concurrent.Future;\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        // a pool of 2 threads runs both tasks at the same time\n        ExecutorService pool = Executors.newFixedThreadPool(2);\n        Future<String> email = pool.submit(() -> {\n            Thread.sleep(300);                       // pretend to send an email\n            return \"email sent by \" + Thread.currentThread().getName();\n        });\n        Future<String> sms = pool.submit(() -> {\n            Thread.sleep(300);                       // pretend to send an SMS\n            return \"SMS sent by \" + Thread.currentThread().getName();\n        });\n        long start = System.currentTimeMillis();\n        System.out.println(email.get());             // get() waits for the result\n        System.out.println(sms.get());\n        System.out.println(\"Both done in about \" + (System.currentTimeMillis() - start) / 100 * 100 + \" ms, not 600\");\n        pool.shutdown();\n    }\n}"
          },
          "tip": "Before writing code, say which shared state exists and which of the three buckets each problem falls in. That framing alone sets you apart.",
          "practice": "Send 5 \"notifications\" (each sleeps 200 ms) one by one, then with a pool of 5 threads, and print how long each version took.",
          "video": "concurrency:? introduction",
          "aliases": [
            "threads"
          ]
        },
        {
          "key": "race-condition",
          "name": "Race conditions",
          "group": "Correctness",
          "line": "When the result depends on which thread gets there first.",
          "points": [
            "Happens when threads share data and at least one of them writes to it.",
            "counter++ is three steps (read, add 1, write back), so two threads can both read 5 and both write 6. One update is lost.",
            "Check-then-act is the same bug: \"if the seat is free, book it\" can double-book when two threads check at the same moment.",
            "The fixes are the rest of this section: locks, atomic variables, or not sharing the data at all (thread confinement)."
          ],
          "code": {
            "title": "Two threads, one counter: lost updates",
            "java": "class Main {\n    private static int counter = 0;\n\n    public static void main(String[] args) throws InterruptedException {\n        Runnable work = () -> {\n            for (int i = 0; i < 1_000_000; i++) {   // enough work that the threads really overlap\n                counter++;                 // read, add 1, write back: not one step\n            }\n        };\n        Thread t1 = new Thread(work);\n        Thread t2 = new Thread(work);\n        t1.start();\n        t2.start();\n        t1.join();\n        t2.join();\n\n        System.out.println(\"Expected value 2000000\");\n        System.out.println(\"Actual value \" + counter);   // usually less: updates got lost\n    }\n}"
          },
          "tip": "When the interviewer asks \"what happens if two users do this at once?\", find the read-modify-write and say it out loud.",
          "practice": "Two threads each book seats from a shared count of 100 using \"if (seats > 0) seats--\". Run it many times and show it can go below zero.",
          "video": "race condition",
          "gh": [
            "concurrency/correctness/RaceCondition.java"
          ]
        },
        {
          "key": "locking",
          "name": "Coarse-grained vs fine-grained locking",
          "group": "Correctness",
          "line": "One big lock is simple; one lock per piece of data lets independent work run in parallel.",
          "points": [
            "A lock lets only one thread at a time into a critical section. In Java: synchronized, or ReentrantLock (with tryLock and timeouts).",
            "Coarse-grained: one lock guards everything. Easy to get right, but every thread waits even when they touch different data.",
            "Fine-grained: a separate lock per account, seat or bucket. Threads working on different data never wait for each other.",
            "Finer locks mean more throughput but more room for mistakes, and two locks taken in different orders can deadlock."
          ],
          "code": {
            "title": "One coarse lock, then one lock per account",
            "java": "class Main {\n    // coarse-grained: one lock (the class) guards the counter\n    private static int counter = 0;\n    private static synchronized void increment() { counter++; }\n\n    // fine-grained: each account has its own lock, so work on A never waits for B\n    private static int accountA = 10, accountB = 20;\n    private static final Object lockA = new Object(), lockB = new Object();\n    private static void decrement(String account) {\n        if (\"a\".equals(account)) { synchronized (lockA) { accountA--; } }\n        else { synchronized (lockB) { accountB--; } }\n    }\n\n    public static void main(String[] args) throws InterruptedException {\n        Thread t1 = new Thread(() -> { for (int i = 0; i < 1000; i++) increment(); });\n        Thread t2 = new Thread(() -> { for (int i = 0; i < 1000; i++) increment(); });\n        t1.start(); t2.start(); t1.join(); t2.join();\n        System.out.println(\"Coarse lock, counter: \" + counter);       // always 2000\n\n        Thread a = new Thread(() -> { for (int i = 0; i < 5; i++) decrement(\"a\"); });\n        Thread b = new Thread(() -> { for (int i = 0; i < 5; i++) decrement(\"b\"); });\n        a.start(); b.start(); a.join(); b.join();\n        System.out.println(\"Fine locks, account A: \" + accountA + \", account B: \" + accountB);   // 5 and 15\n    }\n}"
          },
          "tip": "Say what each lock protects and how wide it is: \"one lock per parking spot, not one for the whole lot\" shows you thought about throughput.",
          "practice": "Make a BankAccount class thread-safe with its own lock, and run 4 threads depositing into 2 different accounts at once.",
          "video": "grained",
          "gh": [
            "concurrency/correctness/CoarseGrainedLocks.java",
            "concurrency/correctness/FinaGranedLocks.java"
          ],
          "aliases": ["synchronized"]
        },
        {
          "key": "concurrent-maps",
          "name": "ConcurrentHashMap and concurrent collections",
          "group": "Correctness",
          "line": "Thread-safe maps, lists and queues that scale, and the check-then-act trap they still leave you.",
          "points": [
            "ConcurrentHashMap locks per bin (and reads take no lock), so many threads read and write different keys at once. Collections.synchronizedMap locks the whole map.",
            "Single calls are safe, but get-then-put across two calls is still a race. Use the atomic ones: putIfAbsent, computeIfAbsent, merge, compute.",
            "CopyOnWriteArrayList copies on every write: perfect for listener lists read far more than changed, wasteful for frequent writes.",
            "Pick the queue by need: ArrayBlockingQueue (bounded, blocking), ConcurrentLinkedQueue (lock-free, unbounded), ConcurrentSkipListMap (sorted and concurrent)."
          ],
          "code": {
            "title": "Counting words from 4 threads with merge, and computeIfAbsent instead of check-then-act",
            "java": "import java.util.*;\nimport java.util.concurrent.*;\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        String[] words = \"to be or not to be that is the question to be\".split(\" \");\n        ConcurrentHashMap<String, Integer> counts = new ConcurrentHashMap<>();\n        ExecutorService pool = Executors.newFixedThreadPool(4);\n        for (int t = 0; t < 4; t++)\n            pool.submit(() -> { for (String w : words) counts.merge(w, 1, Integer::sum); });   // atomic per key\n        pool.shutdown();\n        pool.awaitTermination(5, TimeUnit.SECONDS);\n        System.out.println(\"to = \" + counts.get(\"to\") + \", be = \" + counts.get(\"be\") + \" (4 threads x 3 each = 12)\");\n\n        // check-then-act on a normal map is a race; computeIfAbsent does it in one atomic step\n        ConcurrentHashMap<String, List<String>> byCity = new ConcurrentHashMap<>();\n        byCity.computeIfAbsent(\"Pune\", k -> new CopyOnWriteArrayList<>()).add(\"Asha\");\n        byCity.computeIfAbsent(\"Pune\", k -> new CopyOnWriteArrayList<>()).add(\"Ravi\");\n        System.out.println(\"Pune: \" + byCity.get(\"Pune\"));\n\n        // Collections.synchronizedMap locks the whole map; iterating still needs your own lock\n        Map<String, Integer> sync = Collections.synchronizedMap(new HashMap<>(Map.of(\"a\", 1)));\n        synchronized (sync) { for (String k : sync.keySet()) System.out.println(\"synchronizedMap key: \" + k); }\n    }\n}\n"
          },
          "tip": "If your design has a shared map, name ConcurrentHashMap and the atomic method you call on it (merge or computeIfAbsent). That answers the follow-up before it is asked.",
          "practice": "Build a thread-safe in-memory cache where get(key) loads the value from a slow source only once, even when 10 threads ask for the same missing key at the same moment.",
          "video": "concurrenthashmap",
          "aliases": [
            "concurrent-collections"
          ]
        },
        {
          "key": "read-write-lock",
          "name": "Read-write locks",
          "group": "Correctness",
          "line": "Many readers at once, but a writer gets the data to itself.",
          "points": [
            "Reads do not change data, so they can run in parallel safely.",
            "A write needs exclusive access: no readers and no other writers.",
            "ReentrantReadWriteLock gives you a read lock and a write lock that work together. Always unlock in finally.",
            "Pays off when reads far outnumber writes, like a product catalogue, a config cache or a leaderboard."
          ],
          "code": {
            "title": "Readers share, writers wait their turn",
            "java": "import java.util.concurrent.locks.ReadWriteLock;\nimport java.util.concurrent.locks.ReentrantReadWriteLock;\n\nclass Main {\n    private static String product = \"Apple\";\n    private static final ReadWriteLock lock = new ReentrantReadWriteLock();\n\n    static String getProduct() {\n        lock.readLock().lock();            // many readers can hold this together\n        try { return product; }\n        finally { lock.readLock().unlock(); }\n    }\n\n    static void updateProduct(String p) {\n        lock.writeLock().lock();           // a writer waits for every reader to leave, then is alone\n        try {\n            System.out.println(Thread.currentThread().getName() + \" changes \" + product + \" to \" + p);\n            product = p;\n        } finally { lock.writeLock().unlock(); }\n    }\n\n    public static void main(String[] args) throws InterruptedException {\n        Runnable read = () -> System.out.println(Thread.currentThread().getName() + \" reads \" + getProduct());\n        Thread[] ts = {\n            new Thread(read, \"reader1\"), new Thread(() -> updateProduct(\"Banana\"), \"writer1\"),\n            new Thread(read, \"reader2\"), new Thread(() -> updateProduct(\"Kiwi\"), \"writer2\"),\n            new Thread(read, \"reader3\"),\n        };\n        for (Thread t : ts) t.start();\n        for (Thread t : ts) t.join();\n        System.out.println(\"Final product: \" + getProduct());\n    }\n}"
          },
          "tip": "Say why you chose it: \"reads are 99% of the traffic\". If writes are frequent, a plain lock is simpler and just as fast.",
          "practice": "Build a thread-safe in-memory key-value store where get() can run in parallel and put() and delete() are exclusive.",
          "video": "read-write lock",
          "gh": [
            "concurrency/correctness/ReadWriteLockExample.java"
          ]
        },
        {
          "key": "atomic",
          "aliases": [],
          "name": "Atomic variables",
          "group": "Correctness",
          "line": "Lock-free updates to a single value with compare-and-swap.",
          "points": [
            "AtomicInteger, AtomicLong and AtomicReference update one value atomically without a lock.",
            "getAndIncrement() is one indivisible step, so the counter from the race condition example always ends at the expected total, never less.",
            "compareAndSet(expected, new) only writes if the value is still what you read. If someone changed it, it fails and you retry.",
            "Faster than locks under light contention, but only for one variable at a time. Two values that must change together still need a lock."
          ],
          "code": {
            "title": "A lock-free counter and a compare-and-set booking",
            "java": "import java.util.concurrent.atomic.AtomicInteger;\n\nclass Main {\n    private static final AtomicInteger counter = new AtomicInteger(0);\n\n    public static void main(String[] args) throws InterruptedException {\n        Runnable work = () -> {\n            for (int i = 0; i < 1000; i++) {\n                counter.getAndIncrement();     // one atomic step, no lock needed\n            }\n        };\n        Thread t1 = new Thread(work), t2 = new Thread(work);\n        t1.start(); t2.start(); t1.join(); t2.join();\n        System.out.println(\"Expected value 2000\");\n        System.out.println(\"Actual value \" + counter.get());\n\n        // compareAndSet: only writes if nobody changed the value since we read it\n        AtomicInteger seatsLeft = new AtomicInteger(1);\n        int seen = seatsLeft.get();\n        boolean booked = seen > 0 && seatsLeft.compareAndSet(seen, seen - 1);\n        boolean bookedAgain = seatsLeft.get() > 0 && seatsLeft.compareAndSet(1, 0);\n        System.out.println(\"First booking: \" + booked + \", second booking: \" + bookedAgain);\n    }\n}"
          },
          "tip": "This is the move for \"two users book the last seat at the same time\": an atomic check-and-take on the seat itself.",
          "practice": "Generate unique order IDs from 4 threads at once with AtomicLong and prove there are no duplicates.",
          "video": "atomic variables",
          "gh": [
            "concurrency/correctness/AtomicVariables.java",
            "concurrency/correctness/AtomicVariablesP2.java"
          ]
        },
        {
          "key": "volatile-visibility",
          "name": "Visibility, volatile and happens-before",
          "group": "Correctness",
          "line": "Why one thread can keep reading an old value forever, and the rules that make a write visible to other threads.",
          "points": [
            "Each core can keep values in caches and the compiler can reorder or hoist reads, so a plain write in one thread may never be seen by another.",
            "volatile makes every read see the latest write and stops those reorderings around it. Use it for flags like running or shutdownRequested.",
            "Happens-before: everything a thread wrote before a volatile write (or releasing a lock, or Thread.start / join) is visible to the thread that reads it afterwards.",
            "volatile is visibility only, not atomicity: count++ on a volatile int still loses updates. Use an AtomicInteger or a lock for that."
          ],
          "code": {
            "title": "A stop flag that works, and data published safely through a volatile write",
            "java": "class Main {\n    // Without volatile, the worker may never see running = false: it can keep a cached copy forever.\n    private static volatile boolean running = true;\n\n    // volatile gives visibility, not atomicity: count++ here would still lose updates.\n    private static volatile int config = 0;\n\n    public static void main(String[] args) throws InterruptedException {\n        Thread worker = new Thread(() -> {\n            long spins = 0;\n            while (running) spins++;          // reads the latest value of running every time\n            System.out.println(\"Worker saw the stop flag and exited\");\n        });\n        worker.start();\n        Thread.sleep(100);\n        running = false;                      // a volatile write happens-before every later read of it\n        worker.join();\n\n        // Happens-before also covers everything written before the volatile write:\n        int[] data = new int[1];\n        Thread writer = new Thread(() -> { data[0] = 42; config = 1; });   // plain write, then volatile write\n        Thread reader = new Thread(() -> {\n            while (config == 0) { }                                      // volatile read\n            System.out.println(\"Reader sees data = \" + data[0]);       // guaranteed 42, not 0\n        });\n        reader.start(); writer.start();\n        writer.join(); reader.join();\n    }\n}\n"
          },
          "tip": "When you add a stop flag or a lazily created object, say \"volatile, because another thread reads it\". It shows you know the memory model, not just locks.",
          "practice": "Remove volatile from the running flag, run the worker loop with no sleep inside, and see whether it ever stops. Then fix it two ways: volatile, and an AtomicBoolean.",
          "video": "volatile",
          "aliases": [
            "volatile"
          ]
        },
        {
          "key": "deadlock",
          "name": "Deadlock",
          "group": "Correctness",
          "line": "Two threads each hold a lock the other needs, and both wait forever.",
          "points": [
            "Needs four conditions together: mutual exclusion, hold and wait, no preemption, and circular wait.",
            "Break any one and deadlock cannot happen. The usual fix is to remove circular wait.",
            "Always take locks in the same global order, such as by account ID, so two opposite transfers cannot block each other.",
            "tryLock with a timeout is another escape hatch: give up and retry instead of waiting forever."
          ],
          "code": {
            "title": "Transfers that lock in a fixed order",
            "java": "import java.util.concurrent.locks.ReentrantLock;\n\nclass Account {\n    final int id;\n    int balance;\n    final ReentrantLock lock = new ReentrantLock();\n    Account(int id, int balance) { this.id = id; this.balance = balance; }\n}\n\nclass Bank {\n    static void transfer(Account from, Account to, int amount) {\n        // always lock the lower id first, so two opposite transfers can't deadlock\n        Account first = from.id < to.id ? from : to;\n        Account second = from.id < to.id ? to : from;\n        first.lock.lock();\n        try {\n            second.lock.lock();\n            try {\n                if (from.balance >= amount) { from.balance -= amount; to.balance += amount; }\n            } finally { second.lock.unlock(); }\n        } finally { first.lock.unlock(); }\n    }\n}\n\nclass Main {\n    public static void main(String[] args) throws InterruptedException {\n        Account a = new Account(1, 1000), b = new Account(2, 1000);\n        Thread t1 = new Thread(() -> { for (int i = 0; i < 1000; i++) Bank.transfer(a, b, 1); });\n        Thread t2 = new Thread(() -> { for (int i = 0; i < 1000; i++) Bank.transfer(b, a, 1); });\n        t1.start(); t2.start(); t1.join(); t2.join();\n        System.out.println(\"No deadlock. Total still \" + (a.balance + b.balance));   // 2000\n    }\n}"
          },
          "tip": "Name the four conditions, then say which one your design breaks. That is a complete answer.",
          "practice": "Five philosophers share five forks. Write the dining philosophers problem so it never deadlocks, and explain which condition you removed.",
          "video": "deadlock"
        },
        {
          "key": "thread-confinement",
          "name": "Thread confinement",
          "group": "Correctness",
          "line": "The safest shared data is data you never share.",
          "points": [
            "If only one thread ever touches a piece of data, it needs no lock at all.",
            "Give each task its own local variables, let it work alone, and combine the results once at the end (Future.get()).",
            "ThreadLocal is the built-in version: every thread gets its own copy, like a per-request formatter or connection.",
            "Often the simplest and fastest fix: before adding a lock, ask whether the data needs to be shared in the first place."
          ],
          "code": {
            "title": "Each task counts alone, then we add once",
            "java": "import java.util.concurrent.ExecutorService;\nimport java.util.concurrent.Executors;\nimport java.util.concurrent.Future;\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        ExecutorService executor = Executors.newFixedThreadPool(2);\n\n        // each task counts in its own local variable: nothing is shared, so nothing needs a lock\n        Future<Integer> result1 = executor.submit(() -> {\n            int counter = 0;\n            for (int i = 0; i < 1000; i++) counter++;\n            return counter;\n        });\n        Future<Integer> result2 = executor.submit(() -> {\n            int counter = 0;\n            for (int i = 0; i < 1000; i++) counter++;\n            return counter;\n        });\n\n        int total = result1.get() + result2.get();    // combine once, on one thread\n        System.out.println(\"Expected value 2000\");\n        System.out.println(\"Actual value \" + total);\n        executor.shutdown();\n    }\n}"
          },
          "tip": "Saying \"each worker keeps its own count and we add them at the end, so there is nothing to lock\" is a strong, simple answer.",
          "practice": "Count words in 4 text chunks on 4 threads, each with its own HashMap, then merge the maps on the main thread.",
          "video": "thread confinement",
          "gh": [
            "concurrency/correctness/ThreadConfinment.java"
          ]
        },
        {
          "key": "safe-singleton",
          "name": "Thread-safe Singleton",
          "group": "Correctness",
          "line": "Three correct ways to create exactly one instance when many threads ask for it at once.",
          "points": [
            "A plain lazy check (if instance == null, create) can create two objects when two threads arrive together.",
            "Double-checked locking works only with a volatile field; without it a thread can see a reference to a half-built object.",
            "The holder idiom (a static nested class) is lazy and thread-safe with no locks, because the JVM initialises a class exactly once.",
            "An enum with one value is the simplest and also survives serialization and reflection. If you don't need lazy creation, a static final field is enough."
          ],
          "code": {
            "title": "Double-checked locking, the holder idiom and an enum singleton, hit from 8 threads",
            "java": "import java.util.*;\nimport java.util.concurrent.*;\n\n// 1. Double-checked locking: volatile is required, or a thread can see a half-built object\nclass Config {\n    private static volatile Config instance;\n    final Map<String, String> values = new HashMap<>();\n    private Config() { values.put(\"theme\", \"dark\"); System.out.println(\"Config created\"); }\n    static Config get() {\n        Config c = instance;\n        if (c == null) {\n            synchronized (Config.class) {\n                c = instance;\n                if (c == null) instance = c = new Config();\n            }\n        }\n        return c;\n    }\n}\n\n// 2. Holder idiom: the JVM loads Holder (and builds the object) only on first use, thread-safely, no locks\nclass Registry {\n    private Registry() { System.out.println(\"Registry created\"); }\n    private static class Holder { static final Registry INSTANCE = new Registry(); }\n    static Registry get() { return Holder.INSTANCE; }\n}\n\n// 3. Enum: thread-safe, and safe against reflection and serialization tricks\nenum IdGenerator {\n    INSTANCE;\n    private final java.util.concurrent.atomic.AtomicLong next = new java.util.concurrent.atomic.AtomicLong(1);\n    long nextId() { return next.getAndIncrement(); }\n}\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        ExecutorService pool = Executors.newFixedThreadPool(8);\n        Set<Config> seen = ConcurrentHashMap.newKeySet();\n        List<Future<?>> fs = new ArrayList<>();\n        for (int i = 0; i < 100; i++) fs.add(pool.submit(() -> seen.add(Config.get())));\n        for (Future<?> f : fs) f.get();\n        pool.shutdown();\n        System.out.println(\"Distinct Config objects across 100 calls on 8 threads: \" + seen.size());\n        System.out.println(\"Same Registry? \" + (Registry.get() == Registry.get()));\n        System.out.println(\"Ids: \" + IdGenerator.INSTANCE.nextId() + \", \" + IdGenerator.INSTANCE.nextId());\n    }\n}\n"
          },
          "tip": "Interviewers ask \"is your Singleton thread-safe?\" Answer with the holder idiom or an enum, and explain why double-checked locking needs volatile.",
          "practice": "Write a lazy Logger singleton with double-checked locking, then break it on purpose by removing volatile and explain what could go wrong (a partially constructed object).",
          "video": "singleton",
          "aliases": []
        },
        {
          "key": "producer-consumer",
          "name": "Producer-consumer (BlockingQueue, wait and notify)",
          "group": "Coordination",
          "line": "One side makes work, the other side does it, with a queue in between.",
          "points": [
            "With plain Java: a shared queue guarded by one lock. Producers wait() while it is full, consumers wait() while it is empty, and both notifyAll() after changing it.",
            "Always wait() inside a while loop, not an if: a thread can wake up and find the condition still false.",
            "A BlockingQueue does all of this for you: put() waits when full, take() waits when empty.",
            "This is how order processing, log shipping and job workers are usually built."
          ],
          "code": {
            "title": "wait/notify by hand, then BlockingQueue",
            "java": "import java.util.LinkedList;\nimport java.util.Queue;\n\nclass Main {\n    private final Queue<Integer> queue = new LinkedList<>();\n    private final int capacity = 5;\n    private final Object lock = new Object();\n\n    void produce(int num) throws InterruptedException {\n        synchronized (lock) {\n            while (queue.size() == capacity) lock.wait();   // full: wait for a consumer\n            queue.offer(num);\n            System.out.println(Thread.currentThread().getName() + \" produced \" + num);\n            lock.notifyAll();                               // wake anyone waiting for an item\n        }\n    }\n\n    int consume() throws InterruptedException {\n        synchronized (lock) {\n            while (queue.isEmpty()) lock.wait();            // empty: wait for a producer\n            int num = queue.poll();\n            System.out.println(Thread.currentThread().getName() + \" consumed \" + num);\n            lock.notifyAll();                               // wake anyone waiting for space\n            return num;\n        }\n    }\n\n    public static void main(String[] args) throws InterruptedException {\n        Main pc = new Main();\n        Thread producer = new Thread(() -> {\n            try { for (int i = 1; i <= 8; i++) pc.produce(i); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }\n        }, \"Producer\");\n        Thread consumer = new Thread(() -> {\n            try { for (int i = 1; i <= 8; i++) pc.consume(); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }\n        }, \"Consumer\");\n        producer.start(); consumer.start(); producer.join(); consumer.join();\n\n        // the same thing with a BlockingQueue: put() waits when full, take() waits when empty\n        java.util.concurrent.BlockingQueue<Integer> q = new java.util.concurrent.ArrayBlockingQueue<>(5);\n        Thread p2 = new Thread(() -> { try { for (int i = 1; i <= 3; i++) q.put(i); } catch (InterruptedException e) { } });\n        p2.start();\n        int sum = 0;\n        for (int i = 1; i <= 3; i++) sum += q.take();\n        p2.join();\n        System.out.println(\"BlockingQueue version consumed a total of \" + sum);\n    }\n}"
          },
          "tip": "Write the BlockingQueue version in the interview, and mention you could build it with wait and notify. Say the queue is bounded.",
          "practice": "Run 2 producers and 3 consumers on one bounded queue, process 20 jobs, and shut everything down cleanly once the work is done.",
          "video": "producer consumer \\| blockingqueue",
          "gh": [
            "concurrency/coordination/ProducerConsumer.java"
          ]
        },
        {
          "key": "backpressure",
          "name": "Backpressure",
          "group": "Coordination",
          "line": "What a producer should do when the consumer cannot keep up.",
          "points": [
            "A bounded queue is the signal: once it is full, the producer has to slow down instead of using up all the memory.",
            "Block: put() waits as long as it takes. Nothing is lost, but the producer stalls.",
            "Time out: offer(item, timeout) waits a little, then gives up so the caller can retry or report an error.",
            "Reject: offer(item) fails straight away when full. Fastest, but the caller must handle the dropped message (return 429, retry later)."
          ],
          "code": {
            "title": "Block, time out or reject when the queue is full",
            "java": "import java.util.concurrent.ArrayBlockingQueue;\nimport java.util.concurrent.BlockingQueue;\nimport java.util.concurrent.TimeUnit;\n\nclass Main {\n    private static final BlockingQueue<Integer> queue = new ArrayBlockingQueue<>(2);\n\n    // 1. block: wait as long as it takes for space\n    static void blockProducer(int num) throws InterruptedException {\n        queue.put(num);\n        System.out.println(\"Blocked producer finally added \" + num);\n    }\n\n    // 2. time out: wait a little, then give up\n    static void timedOutProducer(int num) throws InterruptedException {\n        boolean ok = queue.offer(num, 100, TimeUnit.MILLISECONDS);\n        System.out.println(\"Timed-out producer, message \" + num + (ok ? \" accepted\" : \" rejected after waiting\"));\n    }\n\n    // 3. reject: don't wait at all\n    static void rejectProducer(int num) {\n        boolean ok = queue.offer(num);\n        System.out.println(\"Rejecting producer, message \" + num + (ok ? \" accepted\" : \" rejected straight away\"));\n    }\n\n    public static void main(String[] args) throws InterruptedException {\n        queue.put(1);\n        queue.put(2);                                   // the queue is now full\n\n        Thread blocking = new Thread(() -> {\n            try { blockProducer(3); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }\n        });\n        blocking.start();\n\n        timedOutProducer(4);\n        rejectProducer(5);\n\n        Thread.sleep(500);                              // a slow consumer finally takes one item\n        System.out.println(\"Consumer took \" + queue.take());\n        blocking.join();\n        System.out.println(\"Queue now holds \" + queue);\n    }\n}"
          },
          "tip": "When you add a queue to a design, the follow-up is \"what if it fills up?\" Name the policy: block, time out or reject, and why.",
          "practice": "Simulate a fast producer (every 10 ms) and a slow consumer (every 50 ms) on a queue of 5. Try all three policies and count what each one drops.",
          "video": "backpressure",
          "gh": [
            "concurrency/coordination/Backpressure.java"
          ]
        },
        {
          "key": "message-passing",
          "name": "Message passing",
          "group": "Coordination",
          "line": "Share data by sending messages, not by sharing variables.",
          "points": [
            "Each component (an \"actor\") owns its own state and has a mailbox, usually a BlockingQueue.",
            "Components never touch each other's data. They only put messages into each other's mailboxes.",
            "Because each actor handles one message at a time, its state needs no locks.",
            "The same idea scales out to Kafka or SQS between services: order service and payment service talk through queues."
          ],
          "code": {
            "title": "Order and payment actors talking through mailboxes",
            "java": "import java.util.concurrent.BlockingQueue;\nimport java.util.concurrent.LinkedBlockingQueue;\n\nclass Main {\n    interface OrderMessage {}\n    record PlaceOrder(int orderId, double amount) implements OrderMessage {}\n    record PaymentResponse(int orderId, boolean success) implements OrderMessage {}\n    record PaymentRequest(int orderId, double amount) {}\n\n    public static void main(String[] args) throws InterruptedException {\n        // each \"actor\" owns its state and only talks through its mailbox: no shared variables, no locks\n        BlockingQueue<OrderMessage> orderMailbox = new LinkedBlockingQueue<>();\n        BlockingQueue<PaymentRequest> paymentMailbox = new LinkedBlockingQueue<>();\n\n        Thread orders = new Thread(() -> {\n            try {\n                for (int handled = 0; handled < 6; handled++) {\n                    OrderMessage m = orderMailbox.take();\n                    if (m instanceof PlaceOrder o) {\n                        System.out.println(\"Order \" + o.orderId() + \" CREATED\");\n                        paymentMailbox.put(new PaymentRequest(o.orderId(), o.amount()));\n                    } else if (m instanceof PaymentResponse r) {\n                        System.out.println(\"Order \" + r.orderId() + (r.success() ? \" CONFIRMED\" : \" CANCELLED\"));\n                    }\n                }\n            } catch (InterruptedException e) { Thread.currentThread().interrupt(); }\n        });\n        Thread payments = new Thread(() -> {\n            try {\n                for (int handled = 0; handled < 3; handled++) {\n                    PaymentRequest r = paymentMailbox.take();\n                    boolean ok = r.amount() < 1000;\n                    System.out.println(\"Payment for order \" + r.orderId() + (ok ? \" SUCCESSFUL\" : \" FAILED\"));\n                    orderMailbox.put(new PaymentResponse(r.orderId(), ok));\n                }\n            } catch (InterruptedException e) { Thread.currentThread().interrupt(); }\n        });\n        orders.start(); payments.start();\n\n        orderMailbox.put(new PlaceOrder(1, 500));\n        orderMailbox.put(new PlaceOrder(2, 1500));\n        orderMailbox.put(new PlaceOrder(3, 999));\n        orders.join(); payments.join();\n    }\n}"
          },
          "tip": "For flows like order then payment then confirmation, describing them as messages between components is clean and easy to extend.",
          "practice": "Add an Inventory actor: an order is CONFIRMED only if payment succeeds and stock is available, all through mailboxes.",
          "video": "message passing",
          "gh": [
            "concurrency/coordination/MessagePassing/MessagePassingExample.java"
          ]
        },
        {
          "key": "latch-barrier",
          "name": "CountDownLatch and CyclicBarrier",
          "group": "Coordination",
          "line": "Make threads wait for each other: until N things are done, or until everyone reaches the same point.",
          "points": [
            "CountDownLatch(n): workers call countDown(), and await() blocks until the count reaches zero. It is one-shot and cannot be reset.",
            "Use a latch for \"start serving only after the database, cache and search are up\", or to fire many threads at the same moment in a test.",
            "CyclicBarrier(n): each thread calls await() and waits until all n arrive, then they all continue. It resets for the next round and can run an action when the round completes.",
            "Use a barrier for work in phases: simulation steps, game rounds, parallel jobs that must finish stage 1 before stage 2."
          ],
          "code": {
            "title": "Waiting for three services with a latch, and two game rounds with a barrier",
            "java": "import java.util.concurrent.*;\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        // CountDownLatch: wait until N things have happened (one-shot)\n        String[] services = {\"database\", \"cache\", \"search\"};\n        CountDownLatch ready = new CountDownLatch(services.length);\n        for (String s : services) new Thread(() -> {\n            sleep(50);\n            System.out.println(s + \" is up\");\n            ready.countDown();\n        }).start();\n        ready.await();                                 // blocks until the count reaches 0\n        System.out.println(\"All services up: start taking traffic\");\n\n        // CyclicBarrier: N threads wait for each other at the end of every round (reusable)\n        int players = 3;\n        CyclicBarrier roundDone = new CyclicBarrier(players, () -> System.out.println(\"-- round complete --\"));\n        Thread[] ts = new Thread[players];\n        for (int p = 0; p < players; p++) {\n            int id = p;\n            ts[p] = new Thread(() -> {\n                for (int round = 1; round <= 2; round++) {\n                    sleep(20 * (id + 1));\n                    try { roundDone.await(); } catch (Exception e) { return; }   // nobody starts round 2 early\n                }\n            });\n            ts[p].start();\n        }\n        for (Thread t : ts) t.join();\n        System.out.println(\"Game over after 2 rounds\");\n    }\n    static void sleep(long ms) { try { Thread.sleep(ms); } catch (InterruptedException e) { Thread.currentThread().interrupt(); } }\n}\n"
          },
          "tip": "Say which one and why: a latch counts events and is used once; a barrier counts threads and repeats every round.",
          "practice": "Start 5 download threads and print \"All done\" only when every download finishes, first with a CountDownLatch and then with ExecutorService.invokeAll. Compare the two.",
          "video": "countdownlatch",
          "aliases": []
        },
        {
          "key": "completable-future",
          "name": "CompletableFuture: async pipelines",
          "group": "Coordination",
          "line": "Run independent calls in parallel, chain what happens next, and handle timeouts and errors without blocking threads.",
          "points": [
            "supplyAsync(task, executor) starts work and returns at once; thenApply, thenCompose and thenCombine say what to do with the result.",
            "allOf runs calls in parallel, so a page that needs user, cart and offers takes as long as the slowest call, not the sum of all three.",
            "completeOnTimeout and orTimeout stop one slow service from hanging everything; exceptionally and handle turn failures into fallbacks.",
            "Pass your own executor for I/O work: the default common pool is sized for CPU work and is shared by the whole app."
          ],
          "code": {
            "title": "Three calls in parallel, a timeout with a fallback, and an error turned into a message",
            "java": "import java.util.concurrent.*;\n\nclass Main {\n    static String fetch(String what, long ms) {\n        try { Thread.sleep(ms); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }\n        return what;\n    }\n\n    public static void main(String[] args) {\n        ExecutorService io = Executors.newFixedThreadPool(4);\n        long start = System.currentTimeMillis();\n\n        // run three calls at once, then combine: total time is the slowest one, not the sum\n        CompletableFuture<String> user = CompletableFuture.supplyAsync(() -> fetch(\"Asha\", 200), io);\n        CompletableFuture<String> cart = CompletableFuture.supplyAsync(() -> fetch(\"2 items\", 300), io);\n        CompletableFuture<String> offer = CompletableFuture.supplyAsync(() -> fetch(\"10% off\", 250), io);\n        String page = CompletableFuture.allOf(user, cart, offer)\n            .thenApply(v -> user.join() + \" | \" + cart.join() + \" | \" + offer.join())\n            .join();\n        long took = System.currentTimeMillis() - start;\n        System.out.println(page);\n        System.out.println(\"Took about \" + (took < 450 ? \"300 ms (in parallel)\" : took + \" ms\"));\n\n        // a pipeline with a timeout and a fallback, so one slow service can't hang the page\n        String recs = CompletableFuture.supplyAsync(() -> fetch(\"recommendations\", 2000), io)\n            .completeOnTimeout(\"popular items (fallback)\", 100, TimeUnit.MILLISECONDS)\n            .thenApply(String::toUpperCase)\n            .join();\n        System.out.println(recs);\n\n        // errors travel down the chain until something handles them\n        String price = CompletableFuture.supplyAsync(() -> { if (true) throw new IllegalStateException(\"pricing down\"); return 0; }, io)\n            .thenApply(p -> \"Rs \" + p)\n            .exceptionally(e -> \"price unavailable (\" + e.getCause().getMessage() + \")\")\n            .join();\n        System.out.println(price);\n        io.shutdownNow();\n    }\n}\n"
          },
          "tip": "When a design calls several services for one request, say \"I'd call them in parallel with CompletableFuture.allOf and give each a timeout and a fallback.\"",
          "practice": "Fetch prices from 3 sellers in parallel (each sleeps 100 to 500 ms), return the cheapest within 300 ms, and ignore sellers that are slower or fail.",
          "video": "completablefuture",
          "aliases": []
        },
        {
          "key": "semaphore",
          "name": "Semaphores",
          "group": "Scarcity",
          "line": "Let at most N threads use something at once.",
          "points": [
            "A semaphore holds N permits. acquire() takes one (waiting if none are left), release() gives it back.",
            "Always release in finally, or a failed task keeps its permit forever.",
            "Good for \"at most 3 downloads\", \"at most 10 calls to a slow API\" or \"N parking spots\".",
            "A semaphore only counts. It does not tell you which resource you got: for that, use a resource pool."
          ],
          "code": {
            "title": "3 permits, 6 tasks",
            "java": "import java.util.concurrent.Semaphore;\n\nclass Main {\n    private static final Semaphore permits = new Semaphore(3);   // at most 3 tasks at once\n\n    public static void main(String[] args) throws InterruptedException {\n        Thread[] tasks = new Thread[6];\n        for (int i = 0; i < tasks.length; i++) {\n            int taskId = i;\n            tasks[i] = new Thread(() -> {\n                try {\n                    permits.acquire();                  // waits if 3 tasks are already running\n                    try {\n                        System.out.println(\"Task \" + taskId + \" started (free permits: \" + permits.availablePermits() + \")\");\n                        Thread.sleep(200);\n                        System.out.println(\"Task \" + taskId + \" ended\");\n                    } finally {\n                        permits.release();              // always give the permit back\n                    }\n                } catch (InterruptedException e) { Thread.currentThread().interrupt(); }\n            });\n            tasks[i].start();\n        }\n        for (Thread t : tasks) t.join();\n    }\n}"
          },
          "tip": "A semaphore is a neat way to model \"N spots\" or \"N connections\" in an LLD answer. Mention it by name.",
          "practice": "Model a parking lot with 3 spots using a Semaphore: 8 cars arrive at once, each parks for a moment and leaves. Print when each car parks.",
          "video": "semaphore",
          "gh": [
            "concurrency/scarcity/Semaphores.java"
          ]
        },
        {
          "key": "resource-pool",
          "name": "Resource pool",
          "group": "Scarcity",
          "line": "Hand out a limited set of real objects, like database connections, and get the same ones back.",
          "points": [
            "Keep the free resources in a BlockingQueue: acquire() takes one, release() puts it back.",
            "Use a timeout on acquire (poll with a time limit) so a caller fails clearly instead of hanging forever.",
            "Always release in finally, and never release something that was never acquired.",
            "This is how connection pools (HikariCP), thread pools and object pools work under the hood."
          ],
          "code": {
            "title": "2 connections shared by 4 tasks",
            "java": "import java.util.concurrent.ArrayBlockingQueue;\nimport java.util.concurrent.BlockingQueue;\nimport java.util.concurrent.TimeUnit;\n\nclass ResourcePool<T> {\n    private final BlockingQueue<T> pool;\n    ResourcePool(int size) { pool = new ArrayBlockingQueue<>(size); }\n\n    void add(T resource) throws InterruptedException { pool.put(resource); }\n\n    T acquire() throws InterruptedException {\n        T resource = pool.poll(1, TimeUnit.SECONDS);    // wait up to 1 second for a free one\n        if (resource == null) throw new IllegalStateException(\"Resource acquisition timed out\");\n        return resource;\n    }\n\n    void release(T resource) throws InterruptedException {\n        if (resource != null) pool.put(resource);\n    }\n}\n\nclass Main {\n    public static void main(String[] args) throws InterruptedException {\n        ResourcePool<String> pool = new ResourcePool<>(2);\n        pool.add(\"Connection-1\");\n        pool.add(\"Connection-2\");\n\n        Thread[] tasks = new Thread[4];\n        for (int i = 0; i < tasks.length; i++) {\n            int taskId = i;\n            tasks[i] = new Thread(() -> {\n                String conn = null;\n                try {\n                    conn = pool.acquire();\n                    System.out.println(\"Task \" + taskId + \" got \" + conn);\n                    Thread.sleep(200);\n                } catch (Exception e) {\n                    System.out.println(\"Task \" + taskId + \": \" + e.getMessage());\n                } finally {\n                    try { pool.release(conn); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }\n                }\n            });\n            tasks[i].start();\n        }\n        for (Thread t : tasks) t.join();\n    }\n}"
          },
          "tip": "When the design has a database or external API, say \"connections come from a fixed-size pool with a timeout\". It shows production thinking.",
          "practice": "Extend the pool so it creates a new connection when none is free, but never more than a maximum of 5.",
          "video": "resource pool",
          "gh": [
            "concurrency/scarcity/ResourcePool.java"
          ]
        }
      ]
    },
  ];
  window.YTBLLDTopics = { sections: S, get: (k) => S.find((s) => s.key === k) || null };
})();
