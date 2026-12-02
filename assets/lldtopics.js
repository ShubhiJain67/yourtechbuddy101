/* LLD topic pages: OOP fundamentals, Design principles, Concurrency.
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
      key: 'concurrency', title: 'Concurrency', short: 'Concurrency',
      intro: 'What goes wrong when several threads share data, and the tools that keep an LLD design correct under load.',
      lesson: ['concurren', 'thread', 'synchroniz', 'lock'],
      items: [
        {
          key: 'threads', name: 'Threads and executors',
          line: 'Run work in parallel, and let a thread pool manage the threads for you.',
          points: [
            'A thread is a separate path of execution inside the same program, sharing the same memory.',
            'Creating a raw Thread per task is expensive; an ExecutorService reuses a fixed pool.',
            'submit() returns a Future you can wait on for the result.',
            'Always shut the executor down so the program can exit.',
          ],
          code: { title: 'A pool of 3 threads runs 5 tasks', java: `import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

class Main {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(3);
        List<Future<Integer>> results = new ArrayList<>();
        for (int i = 1; i <= 5; i++) {
            final int n = i;
            results.add(pool.submit(() -> n * n));          // runs on a pool thread
        }
        int sum = 0;
        for (Future<Integer> f : results) sum += f.get();  // wait for each result
        pool.shutdown();
        System.out.println("Sum of squares 1..5 = " + sum); // 55
    }
}` },
          tip: 'Mention a bounded pool size and what happens when the queue fills up. Unbounded thread creation is a common design flaw.',
          practice: 'Download 10 "pages" (simulate with Thread.sleep) using a pool of 4 threads and print the total time compared with doing them one by one.',
        },
        {
          key: 'race-condition', name: 'Race conditions',
          line: 'When the result depends on which thread gets there first.',
          points: [
            'Happens when threads share data and at least one of them writes to it.',
            'count++ is three steps (read, add, write), so two threads can both read 5 and both write 6.',
            'Check-then-act is the same bug: "if the seat is free, book it" can double-book.',
            'Fix it by making the read-and-write a single atomic step.',
          ],
          code: { title: 'Lost updates, then fixed', java: `import java.util.concurrent.atomic.AtomicInteger;

class Main {
    static int unsafe = 0;
    static final AtomicInteger safe = new AtomicInteger();

    public static void main(String[] args) throws InterruptedException {
        Runnable work = () -> {
            for (int i = 0; i < 100_000; i++) {
                unsafe++;                  // read, add, write: threads overwrite each other
                safe.incrementAndGet();    // one atomic step
            }
        };
        Thread a = new Thread(work), b = new Thread(work);
        a.start(); b.start(); a.join(); b.join();
        System.out.println("unsafe = " + unsafe + "  (often less than 200000)");
        System.out.println("safe   = " + safe.get());
    }
}` },
          tip: 'In any booking or inventory design, point to the exact line where two requests could race. Interviewers wait for you to spot it.',
          practice: 'Simulate two threads booking the last seat in a show with check-then-book. Show the double booking, then fix it.',
        },
        {
          key: 'synchronized', name: 'synchronized and locks',
          line: 'Let only one thread at a time into a critical section.',
          points: [
            'synchronized on a method or block takes the object\'s lock; other threads wait.',
            'ReentrantLock does the same with extras: tryLock with a timeout and fairness.',
            'Always release a ReentrantLock in finally, or a thrown exception keeps it locked forever.',
            'Lock only the shared state and keep the locked section short.',
          ],
          code: { title: 'One withdrawal at a time', java: `import java.util.concurrent.locks.ReentrantLock;

class Account {
    private int balance = 100;
    private final ReentrantLock lock = new ReentrantLock();

    boolean withdraw(int amount) {
        lock.lock();
        try {
            if (balance < amount) return false;   // check and update under the same lock
            balance -= amount;
            return true;
        } finally {
            lock.unlock();                        // always released
        }
    }
    synchronized int balance() { return balance; }
}

class Main {
    public static void main(String[] args) throws InterruptedException {
        Account acc = new Account();
        Thread a = new Thread(() -> System.out.println("A got 80: " + acc.withdraw(80)));
        Thread b = new Thread(() -> System.out.println("B got 80: " + acc.withdraw(80)));
        a.start(); b.start(); a.join(); b.join();
        System.out.println("Balance: " + acc.balance());   // 20, never negative
    }
}` },
          tip: 'Say what the lock protects and how wide it is. "One lock per spot, not one for the whole lot" shows you thought about throughput.',
          practice: 'Make a thread-safe BankAccount transfer(from, to, amount) using ReentrantLock, and explain how you avoid deadlock when two transfers run in opposite directions.',
        },
        {
          key: 'volatile', name: 'volatile and visibility',
          line: 'Make sure one thread sees another thread\'s latest write.',
          points: [
            'Threads can cache values; without volatile, a change made by one thread may never be seen by another.',
            'volatile guarantees visibility and ordering, but not atomicity: count++ on a volatile is still unsafe.',
            'Good fit: a stop flag written by one thread and read by others.',
            'Double-checked locking in a Singleton needs the instance field to be volatile.',
          ],
          code: { title: 'A stop flag that is always seen', java: `class Worker implements Runnable {
    private volatile boolean running = true;   // without volatile the loop may never stop
    private long ticks = 0;

    public void run() {
        while (running) ticks++;
        System.out.println("Worker stopped cleanly");
    }
    void stop() { running = false; }
}

class Main {
    public static void main(String[] args) throws InterruptedException {
        Worker w = new Worker();
        Thread t = new Thread(w);
        t.start();
        Thread.sleep(100);
        w.stop();                 // the worker sees this straight away
        t.join();
    }
}` },
          tip: 'Expect "is volatile enough for a counter?" No: it gives visibility, not atomicity. Use AtomicInteger or a lock.',
          practice: 'Write a thread-safe lazy Singleton with double-checked locking and explain in one sentence why volatile is required.',
        },
        {
          key: 'atomic', name: 'Atomic variables and CAS',
          line: 'Lock-free updates with compare-and-swap.',
          points: [
            'AtomicInteger, AtomicLong and AtomicReference update a single value atomically without locks.',
            'compareAndSet(expected, new) only writes if the value is still what you read, otherwise it fails and you retry.',
            'Faster than locks under light contention, but only for one variable at a time.',
            'Great for counters, IDs and "claim this slot" flags.',
          ],
          code: { title: 'Claim a seat exactly once', java: `import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicInteger;

class Seat {
    private final AtomicBoolean taken = new AtomicBoolean(false);
    boolean book() { return taken.compareAndSet(false, true); }   // only one caller can win
}

class Main {
    public static void main(String[] args) throws InterruptedException {
        Seat seat = new Seat();
        AtomicInteger winners = new AtomicInteger();
        Thread[] users = new Thread[5];
        for (int i = 0; i < users.length; i++) {
            users[i] = new Thread(() -> { if (seat.book()) winners.incrementAndGet(); });
            users[i].start();
        }
        for (Thread u : users) u.join();
        System.out.println("People who got the seat: " + winners.get());   // always 1
    }
}` },
          tip: 'This is the move for "two users book the last spot at the same time": an atomic check-and-take on the spot itself.',
          practice: 'Generate unique order IDs from 4 threads at once with AtomicLong and prove there are no duplicates.',
        },
        {
          key: 'deadlock', name: 'Deadlock',
          line: 'Two threads each hold a lock the other needs, and both wait forever.',
          points: [
            'Needs four conditions: mutual exclusion, hold and wait, no preemption, and circular wait.',
            'Break any one and deadlock cannot happen. The usual fix is to remove circular wait.',
            'Always take locks in the same global order, such as by account ID.',
            'tryLock with a timeout is another escape hatch.',
          ],
          code: { title: 'Lock in a fixed order', java: `import java.util.concurrent.locks.ReentrantLock;

class Account {
    final int id;
    int balance;
    final ReentrantLock lock = new ReentrantLock();
    Account(int id, int balance) { this.id = id; this.balance = balance; }
}

class Bank {
    static void transfer(Account from, Account to, int amount) {
        // always lock the lower id first, so two opposite transfers can't deadlock
        Account first = from.id < to.id ? from : to;
        Account second = from.id < to.id ? to : from;
        first.lock.lock();
        try {
            second.lock.lock();
            try {
                if (from.balance >= amount) { from.balance -= amount; to.balance += amount; }
            } finally { second.lock.unlock(); }
        } finally { first.lock.unlock(); }
    }
}

class Main {
    public static void main(String[] args) throws InterruptedException {
        Account a = new Account(1, 1000), b = new Account(2, 1000);
        Thread t1 = new Thread(() -> { for (int i = 0; i < 1000; i++) Bank.transfer(a, b, 1); });
        Thread t2 = new Thread(() -> { for (int i = 0; i < 1000; i++) Bank.transfer(b, a, 1); });
        t1.start(); t2.start(); t1.join(); t2.join();
        System.out.println("No deadlock. Total still " + (a.balance + b.balance));   // 2000
    }
}` },
          tip: 'Name the four conditions, then say which one your design breaks. That is a complete answer.',
          practice: 'Five philosophers share five forks. Write the dining philosophers problem so it never deadlocks, and explain which condition you removed.',
        },
        {
          key: 'read-write-lock', name: 'Read-write locks',
          line: 'Many readers at once, but writers get the place to themselves.',
          points: [
            'Reads do not change data, so they can run in parallel safely.',
            'A write needs exclusive access: no readers and no other writers.',
            'ReentrantReadWriteLock gives you a read lock and a write lock that work together.',
            'Pays off when reads far outnumber writes, like a config cache or a leaderboard.',
          ],
          code: { title: 'A cache with parallel reads', java: `import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.locks.ReentrantReadWriteLock;

class PriceCache {
    private final Map<String, Integer> prices = new HashMap<>();
    private final ReentrantReadWriteLock rw = new ReentrantReadWriteLock();

    Integer get(String item) {
        rw.readLock().lock();                 // many threads can hold this together
        try { return prices.get(item); } finally { rw.readLock().unlock(); }
    }
    void put(String item, int price) {
        rw.writeLock().lock();                // only one writer, and no readers meanwhile
        try { prices.put(item, price); } finally { rw.writeLock().unlock(); }
    }
}

class Main {
    public static void main(String[] args) {
        PriceCache cache = new PriceCache();
        cache.put("pen", 20);
        cache.put("book", 250);
        System.out.println("pen: " + cache.get("pen") + ", book: " + cache.get("book"));
    }
}` },
          tip: 'Say why you chose it: "reads are 99% of traffic". If writes are frequent, a plain lock is simpler and just as fast.',
          practice: 'Build a thread-safe in-memory key-value store where get() can run in parallel and put()/delete() are exclusive.',
        },
        {
          key: 'producer-consumer', name: 'Producer-consumer',
          line: 'One side makes work, the other side does it, with a queue in between.',
          points: [
            'A BlockingQueue handles the waiting for you: put() waits when full, take() waits when empty.',
            'A bounded queue gives back-pressure, so a fast producer cannot run out of memory.',
            'This is how order processing, log shipping and job workers are usually built.',
            'Use a special "poison pill" item, or interrupt the threads, to tell consumers to stop.',
          ],
          code: { title: 'Orders through a bounded queue', java: `import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;

class Main {
    static final String STOP = "STOP";

    public static void main(String[] args) throws InterruptedException {
        BlockingQueue<String> queue = new ArrayBlockingQueue<>(2);   // small on purpose

        Thread producer = new Thread(() -> {
            try {
                for (int i = 1; i <= 5; i++) { queue.put("order-" + i); }   // waits when the queue is full
                queue.put(STOP);
            } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        });
        Thread consumer = new Thread(() -> {
            try {
                while (true) {
                    String job = queue.take();                     // waits when the queue is empty
                    if (job.equals(STOP)) break;
                    System.out.println("Processed " + job);
                }
            } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        });
        producer.start(); consumer.start();
        producer.join(); consumer.join();
        System.out.println("All orders done");
    }
}` },
          tip: 'Always say the queue is bounded and what happens when it is full. That is the follow-up question.',
          practice: 'Run 2 producers and 3 consumers on one queue, process 20 jobs, and shut everything down cleanly once the work is done.',
        },
        {
          key: 'concurrent-collections', name: 'Thread-safe collections',
          line: 'Use collections built for many threads instead of locking a HashMap yourself.',
          points: [
            'HashMap and ArrayList are not thread-safe; concurrent writes can corrupt them.',
            'ConcurrentHashMap allows parallel reads and writes, with atomic helpers like merge and computeIfAbsent.',
            'Collections.synchronizedMap locks the whole map for every call, which is simpler but slower.',
            'CopyOnWriteArrayList suits lists that are read constantly and changed rarely, like listener lists.',
          ],
          code: { title: 'Counting words from several threads', java: `import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

class Main {
    public static void main(String[] args) throws InterruptedException {
        Map<String, Integer> counts = new ConcurrentHashMap<>();
        String[] words = {"lld", "hld", "lld", "dsa", "lld"};

        Runnable count = () -> {
            for (int i = 0; i < 1000; i++)
                for (String w : words) counts.merge(w, 1, Integer::sum);   // atomic update per key
        };
        Thread a = new Thread(count), b = new Thread(count);
        a.start(); b.start(); a.join(); b.join();
        System.out.println(counts);   // lld=6000, hld=2000, dsa=2000 (order may vary)
    }
}` },
          tip: 'get() then put() on a ConcurrentHashMap is still a race. Use merge, compute or putIfAbsent for read-modify-write.',
          practice: 'Build a rate limiter that tracks request counts per user in a ConcurrentHashMap and rejects a user after 5 requests.',
        },
        {
          key: 'semaphore', name: 'Semaphores',
          line: 'Let at most N threads use something at the same time.',
          points: [
            'A semaphore holds N permits: acquire() takes one (waiting if none are left), release() gives it back.',
            'Good for limiting access to a scarce resource: database connections, API slots, parking spots.',
            'With 1 permit it behaves like a lock, but any thread can release it.',
            'Release in finally so a failure never leaks a permit.',
          ],
          code: { title: 'Only 2 downloads at a time', java: `import java.util.concurrent.Semaphore;
import java.util.concurrent.atomic.AtomicInteger;

class Main {
    public static void main(String[] args) throws InterruptedException {
        Semaphore slots = new Semaphore(2);
        AtomicInteger active = new AtomicInteger(), maxSeen = new AtomicInteger();
        Thread[] downloads = new Thread[6];
        for (int i = 0; i < downloads.length; i++) {
            downloads[i] = new Thread(() -> {
                try {
                    slots.acquire();
                    try {
                        maxSeen.accumulateAndGet(active.incrementAndGet(), Math::max);
                        Thread.sleep(50);                       // pretend to download
                        active.decrementAndGet();
                    } finally { slots.release(); }
                } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
            });
            downloads[i].start();
        }
        for (Thread d : downloads) d.join();
        System.out.println("Most downloads at once: " + maxSeen.get());   // never more than 2
    }
}` },
          tip: 'A semaphore is a neat way to model "N parking spots" or "N connections" in an LLD answer. Mention it by name.',
          practice: 'Model a parking lot with 3 spots using a Semaphore: 8 cars arrive at once, each parks for a moment and leaves. Print when each car parks.',
        },
      ],
    },
  ];
  window.YTBLLDTopics = { sections: S, get: (k) => S.find((s) => s.key === k) || null };
})();
