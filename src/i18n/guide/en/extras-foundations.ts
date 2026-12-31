import type { TrackExtras } from "../types";

export const foundationsExtras: TrackExtras = {
  sections: {
    programming: {
      character: { name: "The Builder", says: "Every app you love started as a few lines of code. Let's learn the tools I build with." },
      recap: [
        "Python for scripts, data and AI; JavaScript/TypeScript for the browser.",
        "Pick a language by the job, not by hype.",
        "Static types are checked before running, dynamic ones while running; compiled code is translated first.",
        "Plan for errors so the app reacts calmly instead of crashing.",
        "OOP bundles data with actions; prefer composition over deep inheritance.",
        "Functional code: small functions that change nothing outside; regex finds text patterns.",
        "Java and C# are close cousins for big systems; Go, Rust and PHP each have their home ground.",
        "Java and Kotlin run on the JVM and are built with Maven or Gradle.",
      ],
      quiz: [
        { q: "Which language runs natively in every web browser?", options: ["Python", "JavaScript", "Java", "C"], why: "Browsers run JavaScript. TypeScript is turned into JavaScript before it reaches the browser." },
        { q: "What is the main benefit of static typing?", options: ["Type mistakes are caught before the program runs", "The code always runs faster", "You never need to check your code", "It removes all bugs"], why: "Static typing checks types early, so many mistakes are found while you write the code." },
        { q: "A user types \"abc\" where a number was expected. Good code should…", options: ["Crash so the developer notices", "Silently use 0", "Restart the server", "Catch the error and ask for a valid number"], why: "Error handling lets the app react calmly with a helpful message." },
        { q: "\"A sports car is a car\" describes…", options: ["Composition", "Encapsulation", "Inheritance", "Abstraction"], why: "An \"is-a\" relationship is inheritance. \"Has-a\" (a car has an engine) is composition." },
        { q: "Which pattern matches exactly 10 digits and nothing else?", options: ["\\d+", "[a-z]{10}", "^\\d{10}$", "10\\d"], why: "^ and $ fix the start and end; \\d{10} means exactly ten digits." },
        { q: "Which language runs on .NET?", options: ["Java", "C#", "Python", "Go"], why: "C# is Microsoft's language and runs on .NET; Java runs on the JVM." },
        { q: "Java code is turned into bytecode and run by…", options: ["The browser", "Python", "The graphics card", "The Java Virtual Machine (JVM)"], why: "The JVM runs the same bytecode on Windows, Linux or macOS. Kotlin runs on it too." },
      ],
    },
    dsa: {
      character: { name: "The Puzzle Master", says: "Every problem has a shape. Pick the right box to store your data and the right trick to search it." },
      recap: [
        "Arrays keep order; Big-O tells you how code slows down as data grows.",
        "Hash maps find a value by its key instantly; stacks and queues take turns.",
        "Linked lists insert cheaply; recursion calls itself on smaller pieces until a stop case.",
        "Use the built-in sort; binary search halves sorted data each step.",
        "Trees hold hierarchies, heaps hold priorities; graphs model networks, walked with BFS or DFS.",
        "Dynamic programming remembers answers to repeated sub-problems.",
      ],
      quiz: [
        { q: "Which Big-O is the fastest as data grows?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], why: "O(1) means the time stays the same no matter how much data there is." },
        { q: "You need to look up a product's stock by its name, instantly. Use a…", options: ["Linked list", "Queue", "Hash map", "Sorted array"], why: "A hash map finds a value by its key in about O(1) time." },
        { q: "The browser's Back button works like a…", options: ["Queue", "Hash map", "Graph", "Stack"], why: "The last page you visited is the first one you go back to: last in, first out." },
        { q: "Binary search only works when the list is…", options: ["Short", "Sorted", "Made of numbers", "Stored in a tree"], why: "It throws away half the list each step, which only works if the list is sorted." },
      ],
    },
    "clean-code": {
      character: { name: "The Tidy Craftsman", says: "Code is read far more often than it is written. Keep it clean and future-you will thank you." },
      recap: [
        "Clear names and small functions beat clever tricks.",
        "DRY, KISS, YAGNI: don't repeat, keep it simple, don't build for maybe.",
        "Refactor in small steps with tests; pay tech debt back a little at a time.",
        "Review each other's code in small changes.",
        "SOLID keeps classes easy to extend; dependency injection hands a class what it needs.",
      ],
      quiz: [
        { q: "Which function name is the most readable?", options: ["calculate_delivery_fee()", "calc2()", "doStuff()", "f()"], why: "A good name says exactly what the function does." },
        { q: "Building an export-to-Excel feature \"just in case\" breaks which rule?", options: ["DRY", "SOLID", "KISS", "YAGNI"], why: "You Aren't Gonna Need It: don't build features nobody asked for yet." },
        { q: "Refactoring means…", options: ["Adding new features", "Deleting tests", "Improving how code is written without changing what it does", "Rewriting in a new language"], why: "Behaviour stays the same; only the structure gets cleaner." },
        { q: "The \"S\" in SOLID says a class should…", options: ["Be as small as one line", "Have one job and one reason to change", "Never use inheritance", "Be static"], why: "Single responsibility: one class, one job." },
      ],
    },
    "patterns-creational": {
      character: { name: "The Factory Boss", says: "How you create objects matters. Here are proven ways to make them." },
      recap: [
        "Singleton: exactly one shared instance.",
        "Factory: one place decides which type to create.",
        "Builder: build complex objects step by step.",
        "Abstract factory makes matching families; prototype copies an existing object.",
      ],
      quiz: [
        { q: "Your app should have exactly one settings object. Use…", options: ["Builder", "Prototype", "Factory method", "Singleton"], why: "Singleton guarantees one shared instance." },
        { q: "make_notifier(\"sms\") returns the right notifier class. That's a…", options: ["Factory method", "Singleton", "Builder", "Prototype"], why: "A factory decides which exact type to create." },
        { q: "A pizza is made with size().cheese().olives().build(). That's the…", options: ["Factory", "Builder", "Prototype", "Abstract factory"], why: "Builder assembles a complex object step by step." },
        { q: "A \"dark theme\" kit gives a matching button, menu and input. That's…", options: ["Prototype", "Singleton", "Abstract factory", "Builder"], why: "Abstract factory creates whole families of matching objects." },
      ],
    },
    "patterns-structural": {
      character: { name: "The Connector", says: "I fit pieces together: wrap them, plug them in, hide the mess behind a clean front." },
      recap: [
        "Adapter makes mismatched interfaces fit.",
        "Decorator adds features by wrapping.",
        "Facade hides complexity behind one simple entrance.",
        "Proxy guards access; composite treats groups like single items.",
        "Bridge splits what a thing is from how it works; flyweight shares repeated parts.",
      ],
      quiz: [
        { q: "A travel plug converter is the real-life version of…", options: ["Facade", "Adapter", "Proxy", "Bridge"], why: "Adapter converts one interface into another that your code expects." },
        { q: "Python's @login_required is an example of…", options: ["Singleton", "Composite", "Flyweight", "Decorator"], why: "It wraps a function to add behaviour without changing the function." },
        { q: "place_order() quietly calls stock, payment and email. That's a…", options: ["Proxy", "Adapter", "Facade", "Composite"], why: "A facade is one simple front for many complex parts." },
        { q: "A cache that remembers a slow service's answers acts as a…", options: ["Proxy", "Builder", "Facade", "Adapter"], why: "A proxy stands in front of the real object and controls access to it." },
      ],
    },
    "patterns-behavioral": {
      character: { name: "The Director", says: "Objects are actors. I decide who talks to whom, and who does what when something happens." },
      recap: [
        "Observer: subscribe and get notified.",
        "Strategy: swap the method, keep the goal.",
        "Iterator walks a collection; command turns actions into objects you can queue or undo.",
        "State, template method and chain of responsibility organise who handles what, step by step.",
        "Mediator is a central hub; memento saves snapshots; visitor adds operations; interpreter runs tiny languages.",
      ],
      quiz: [
        { q: "YouTube subscriptions work like the…", options: ["Observer pattern", "Singleton pattern", "Builder pattern", "Proxy pattern"], why: "Subscribers are notified automatically when something changes." },
        { q: "Paying by card, cash or wallet behind one pay() call is…", options: ["Memento", "Visitor", "Mediator", "Strategy"], why: "Strategy swaps how something is done while the app runs." },
        { q: "Ctrl+Z undo history is built with…", options: ["Strategy", "Iterator", "Command", "Flyweight"], why: "Each action is stored as a command object that can be undone." },
        { q: "A request passes a login check, then logging, then your code. That's a…", options: ["State", "Chain of responsibility", "Template method", "Composite"], why: "The request passes along a chain until handled." },
      ],
    },
    "computer-basics": {
      character: { name: "The Messenger", says: "I carry every click across the world and back in milliseconds. Here's how the trip works." },
      recap: [
        "Clients ask, servers answer.",
        "An IP address finds the computer, a port finds the program; DNS turns names into IP addresses.",
        "HTTP carries requests and responses; HTTPS encrypts them.",
        "TCP is reliable; UDP is fast.",
        "A CPU does a few hard tasks fast; a GPU does thousands of simple sums at once.",
        "Processes, threads and cores decide how work runs at the same time.",
        "Shared data can race or deadlock; the stack holds function calls, the heap holds objects.",
      ],
      quiz: [
        { q: "What turns \"google.com\" into an IP address?", options: ["HTTP", "TCP", "DNS", "A port"], why: "DNS is the internet's phone book." },
        { q: "Live video calls usually prefer…", options: ["TCP, because nothing may be lost", "UDP, because speed matters more than every packet", "FTP", "SMTP"], why: "A dropped frame is better than a delayed call." },
        { q: "Threads inside one process share…", options: ["The same memory", "Nothing at all", "Separate computers", "Separate keyboards"], why: "That makes threads light, but they must avoid clashing." },
        { q: "Two users book the last seat at the same moment. This bug is a…", options: ["Deadlock", "Memory leak", "Syntax error", "Race condition"], why: "The result depends on who gets there first; a lock fixes it." },
      ],
    },
    tools: {
      character: { name: "The Toolsmith", says: "Great engineers aren't just coders. They master their tools so the boring parts disappear." },
      recap: [
        "The terminal controls servers: file rights with chmod, services with systemctl, login with SSH keys.",
        "Package managers install libraries at exact versions.",
        "Settings live in environment variables; .env stays in .gitignore and a .env.example is shared.",
        "Git saves your history; merge or rebase brings branches together.",
        "SDLC: plan, design, build, test, release, maintain. Waterfall goes once; agile and DevOps loop in short cycles.",
        "CI tests every change; CD ships the ones that pass.",
        "Debug like a doctor; site down? ping, curl -I, dig and ss are the first checks.",
        "Use AI assistants, then check their work.",
      ],
      quiz: [
        { q: "With SSH keys, what do you put on the server?", options: ["The private key", "Your password", "The public key", "Both keys"], why: "The public key can be shared; the private key never leaves your computer." },
        { q: "Where should a database password live?", options: ["In the source code", "In a README file", "In a code comment", "In an environment variable (.env)"], why: "Settings and keys stay out of the code, so they can't leak with it." },
        { q: "Which command saves a snapshot of staged changes?", options: ["git commit", "git push", "git clone", "git status"], why: "commit records the snapshot locally; push sends it to the remote." },
        { q: "Which file do you commit so teammates know which settings the app needs?", options: ["A .env.example with fake values", "The .env with real keys", "A screenshot of your .env", "None; tell them in chat"], why: "The real .env stays in .gitignore; the example lists the names with fake values." },
        { q: "What should you never rebase?", options: ["Your own local branch", "A brand-new branch", "A branch other people are already using", "A branch with one commit"], why: "Rebasing rewrites history, which breaks other people's copies." },
        { q: "What does the V-model add to Waterfall?", options: ["Two-week sprints", "A matching check for each planning step", "A board with a limit on Doing", "A risk check at the start of each round"], why: "Each step on the way down is paired with a check on the way up." },
        { q: "Needs change every few weeks and users want to see progress. Which fits best?", options: ["Waterfall", "V-model", "Agile, such as Scrum", "Plan everything once, then build"], why: "Agile works in short cycles, so feedback can change the plan." },
        { q: "Running tests automatically on every push is…", options: ["CD", "A merge", "CI", "A rebase"], why: "Continuous integration checks every change." },
        { q: "The first step of debugging is to…", options: ["Rewrite everything", "Reproduce the bug", "Delete the tests", "Ask for a new laptop"], why: "If you can make it happen again, you can narrow down the cause." },
        { q: "shop.example.com seems to reach the wrong server. Which command shows where the name points?", options: ["ping", "dig", "ss", "chmod"], why: "dig shows the DNS records, so you see which IP address the name points to." },
      ],
    },
    testing: {
      character: { name: "The Inspector", says: "Trust, but verify. Tests prove your code works today, and still works tomorrow." },
      recap: [
        "A test runs your code with a known input and checks the result; try the edge cases.",
        "Many fast unit tests, fewer integration tests, a few end-to-end tests.",
        "Mocks and stubs stand in for slow or outside things.",
        "Functional tests check what it does; non-functional tests check how well.",
        "Smoke-test every release; regression tests keep fixed bugs fixed.",
        "Linters keep the style; type checkers find bugs before the code runs.",
        "Contract tests keep both sides of an API in step; TDD is red, green, refactor.",
        "Coverage is a hint; mutation tests check the tests themselves.",
        "Property and race tests find odd cases; load and stress tests find the limits.",
      ],
      quiz: [
        { q: "A test that checks one function alone is a…", options: ["End-to-end test", "Unit test", "Load test", "Smoke test"], why: "Unit tests are small, fast and isolated." },
        { q: "You test a checkout without charging a real card. You use a…", options: ["Linter", "Formatter", "Mock or stub", "Profiler"], why: "A fake payment service stands in for the real one." },
        { q: "A one-minute check, right after deploying, that the home page and sign-in still work is a…", options: ["Smoke test", "Stress test", "Unit test", "Soak test"], why: "A smoke test asks: does the most important part work at all?" },
        { q: "The backend renames a field and the mobile app breaks. Which test would catch it in CI?", options: ["A load test", "A spell check", "A formatter", "A contract test"], why: "A contract test checks both sides against the same agreed API description." },
        { q: "In TDD, what do you write first?", options: ["A failing test", "The full feature", "The documentation", "The deployment script"], why: "Red (failing test) → green (make it pass) → refactor." },
        { q: "100% test coverage guarantees…", options: ["No bugs", "Fast code", "Good design", "Only that every line ran during tests"], why: "Coverage shows what ran, not whether it was checked well." },
        { q: "Coverage is 95%, but changing > into >= makes no test fail. Which tool showed this?", options: ["A linter", "Mutation testing", "A load test", "A formatter"], why: "Mutation testing changes the code on purpose; if the tests still pass, they are not checking enough." },
        { q: "You keep adding fake users until the site breaks. That is a…", options: ["Smoke test", "Unit test", "Stress test", "Regression test"], why: "A stress test goes past normal load to find where the app breaks, and whether it recovers." },
      ],
    },
    security: {
      character: { name: "The Guardian", says: "Attackers only need one open door. Let's lock the common ones, which stops most attacks." },
      recap: [
        "Authentication is who you are; authorization is what you may do.",
        "The server decides prices, roles and owners: never trust the client, and check who owns every id.",
        "Hash passwords, encrypt what you must read back, and use HTTPS everywhere.",
        "Keep secrets out of code and rotate them if they leak; check a package is real.",
        "Never hide errors; give everything the least access it needs.",
        "Injection, XSS and CSRF all start with trusting input; CSP is a second wall.",
        "Attackers also target people and networks: phishing, ransomware and floods of traffic.",
        "Verify webhook signatures, and ask STRIDE's questions before you build.",
        "Scan in CI and pen-test before launch, always with the owner's permission.",
      ],
      quiz: [
        { q: "Checking that a user may delete only their own posts is…", options: ["Authentication", "Hashing", "Encryption", "Authorization"], why: "Authorization decides what a known user is allowed to do." },
        { q: "Where should the price of an order come from?", options: ["The form the user sent", "A hidden field", "The browser's local storage", "The server's database"], why: "Anything from the browser can be changed, so the server looks the price up itself." },
        { q: "/orders/42 is your order. Changing it to 43 shows a stranger's order. This is…", options: ["IDOR (broken access control)", "XSS", "CSRF", "SQL injection"], why: "The server never checked that order 43 belongs to you." },
        { q: "Passwords should be stored as…", options: ["Plain text", "Encrypted text you can decrypt", "A slow, one-way hash", "Base64"], why: "A hash can't be reversed; you compare hashes at login." },
        { q: "Giving a reporting service read-only access follows…", options: ["Least privilege", "DRY", "HTTPS", "Rate limiting"], why: "Everything gets only the permissions it truly needs." },
        { q: "The main defence against SQL injection is…", options: ["Longer passwords", "Parameterised queries", "HTTPS", "A faster database"], why: "Sending values separately means they're never run as SQL." },
        { q: "A skilled person attacks your app, with permission, to find holes before release. This is…", options: ["Load testing", "A penetration test", "Code formatting", "Linting"], why: "A penetration tester thinks like an attacker and reports what they could break." },
        { q: "Before you scan or attack any website, you need…", options: ["A fast laptop", "A VPN", "Written permission from its owner", "A second account"], why: "Testing a system without permission is illegal, even with good intentions." },
        { q: "An email \"from IT\" asks you to sign in through its link. This is most likely…", options: ["Phishing", "Ransomware", "A zero-day", "DNS"], why: "Phishing tricks people into giving their password away. Open the real site yourself instead." },
      ],
    },
  },
  topics: {
    // Programming
    python: { use: ["Scripts, data work, AI and web servers", "Slow for heavy number loops; fast libraries do that part for you"] },
    "js-ts": { use: ["Anything in the browser; TypeScript for bigger projects", "Types are checked only before running; data from outside still needs checking"] },
    "static-dynamic-typing": {
      example: "TypeScript warns that you passed text where a price number was expected, before you even run the app.",
      use: ["Static for big codebases and teams; dynamic for quick scripts", "Dynamic: a type mistake may only show up when a user hits it"],
    },
    "compiled-interpreted": {
      example: "A Go server ships as one ready-to-run file; a Python script runs at once, with no build step.",
      use: ["Compiled for speed; interpreted for quick experiments", "Compiled programs must be rebuilt for each operating system"],
    },
    "error-handling": {
      example: "The weather service is down: the page shows \"Weather unavailable, try again\" instead of a blank white screen.",
      use: ["Anything that reads user input, files or the network", "Never catch an error and hide it; show a message and log the details"],
    },
    oop: {
      example: "A shop app has Product, Cart and Order classes, each holding its own data and actions like cart.add(product).",
      use: ["Modelling real things, like users, carts and orders", "Not everything needs a class; a plain function is often enough"],
    },
    "composition-inheritance": {
      example: "Instead of FlyingSwimmingDuck extends ..., a Duck has a Flyer part and a Swimmer part you can swap.",
      use: ["Composition by default; inheritance only for a true \"is-a\"", "Deep inheritance chains break when a parent class changes"],
    },
    "functional-basics": {
      example: "Turn a list of prices into prices with tax using map, with no loop and no changed variables.",
      use: ["Turning one list into another: filter, change, add up", "Long chains of map and filter get hard to read; name the steps"],
    },

    // DSA
    arrays: {
      use: ["Ordered lists you loop through or reach by position", "Inserting at the front shifts every item: slow for big lists"],
      table: { head: ["Index", "0", "1", "2", "3"], rows: [["Temp °C", "29", "31", "30", "28"]] },
    },
    "big-o": {
      example: "Checking 1,000,000 users one by one is O(n); jumping straight to seat 5 of an array is O(1).",
      use: ["Comparing two solutions before coding", "Big-O ignores small data; for 10 items the simple way is fine"],
    },
    "hash-maps": {
      example: "Counting how many times each word appears in a book, or finding a customer's basket by their ID.",
      use: ["Fast lookup by a key, counting and grouping", "Keys are unique: a new value for a key replaces the old one"],
      table: { head: ["Key", "Value"], rows: [["\"rice\"", "40"], ["\"dhal\"", "12"], ["\"sugar\"", "25"]] },
    },
    "stacks-queues": {
      example: "Undo in a text editor is a stack; orders waiting in a print shop are a queue.",
      use: ["Stack for undo and Back; queue for tasks in arrival order", "Taking from an empty stack or queue is a common crash; check first"],
    },
    "linked-lists": {
      example: "A music playlist where you can insert a song between two others without shifting the rest.",
      use: ["Many inserts and deletes in the middle", "Reaching item 500 means walking from the start; arrays are faster there"],
      labels: ["Song A", "Song B", "Song C", "end"],
    },
    recursion: {
      example: "Counting all files inside a folder that has folders inside it.",
      use: ["Nested data: folders inside folders, menus inside menus", "Always have a stop case, or it runs until the stack overflows"],
      labels: ["factorial(3)", "3 × factorial(2)", "2 × factorial(1)", "1 → stop"],
    },
    "binary-search": {
      example: "Finding a word in a dictionary by opening near the middle, then going left or right.",
      use: ["Searching sorted data, or finding the first value that passes a check", "Off-by-one mistakes in lo and hi are the classic bug"],
    },
    sorting: {
      example: "Showing products from cheapest to most expensive.",
      use: ["Use the language's built-in sort; it is fast and well tested", "Don't write your own sort for real work; know the speeds to pick the right tool"],
      table: { head: ["Algorithm", "Speed", "Good for"], rows: [["Bubble", "O(n²)", "Learning only"], ["Merge", "O(n log n)", "Steady, predictable"], ["Quick", "O(n log n) average", "Fast; worst O(n²)"]] },
    },
    "two-pointers": {
      use: ["Pairs or ranges in a list, best sum over a window", "Pair tricks need a sorted list; sort it first"],
      labels: ["Start window", "Slide one step", "Add new, drop old", "Keep the best"],
    },
    trees: {
      use: ["Hierarchies (folders, menus) and fast sorted search (BST)", "Adding already-sorted values to a plain BST makes a slow, list-like tree"],
      labels: ["Home", "Docs", "Photos", "CV.pdf", "Notes.txt", "Trip", "Family"],
    },
    heaps: {
      example: "A task scheduler that always runs the most urgent job next.",
      use: ["Always taking the smallest or largest next: top-10 lists, scheduling", "A heap finds only the top item fast; the rest is not sorted"],
      labels: ["Critical", "Urgent", "Normal", "Can wait"],
    },
    graphs: {
      use: ["Maps, routes, friend networks and recommendations", "Graphs can loop back; remember visited nodes or you go round forever"],
      labels: ["Colombo", "Kandy", "Nuwara Eliya", "Badulla"],
    },
    "bfs-dfs": {
      example: "BFS finds the fewest train changes between two stations; DFS solves a maze or a Sudoku.",
      use: ["BFS for shortest paths; DFS for puzzles and exploring every option", "BFS can use a lot of memory on wide graphs"],
    },
    "dynamic-programming": {
      use: ["Counting ways and cheapest paths with repeated sub-problems", "Write the plain recursive answer first; then add the memory"],
      table: { head: ["Step", "1", "2", "3", "4", "5"], rows: [["Ways to climb", "1", "2", "3", "5", "8"]] },
    },

    // Clean code
    "readable-code": {
      use: ["Always: someone, maybe you, reads it later", "Comments that repeat the code go stale; better names beat comments"],
      table: { head: ["Hard to read", "Easy to read"], rows: [["d = 7", "days_until_due = 7"], ["calc2()", "delivery_fee()"], ["200-line function", "five small named functions"]] },
    },
    "dry-kiss-yagni": {
      example: "The same tax formula copied into five files? Put it in one function. Building a plugin system for one user? Skip it.",
      use: ["Before copy-pasting, or adding a \"just in case\" feature", "Code that only looks alike may change for different reasons; don't force it into one"],
    },
    refactoring: {
      use: ["Before adding a feature to messy code", "Without tests, a quick tidy-up can quietly break things"],
      labels: ["Tests pass", "Small change", "Tests still pass", "Repeat"],
    },
    "code-review": {
      example: "A teammate spots that your new Delete button forgets to check the user is an admin.",
      use: ["Every change going into the main branch", "Huge changes get skimmed; keep each review small"],
      labels: ["Open a pull request", "Teammate reviews", "Fix comments", "Merge"],
    },
    solid: {
      example: "An Invoice class only calculates totals; separate classes print it and email it.",
      use: ["Designing classes in bigger apps", "Don't force all five on a small script; it only adds layers"],
    },
    "dependency-injection": {
      use: ["Swapping real parts for fakes in tests", "Needing ten things passed in means the class does too much"],
    },
    "tech-debt": {
      example: "Skipping tests to meet a deadline, then losing a week later to bugs nobody can trace.",
      use: ["Write down each shortcut as a TODO with a reason", "Unpaid debt grows; pay a little back every sprint"],
      labels: ["Quick shortcut", "Ship faster", "Code gets messy", "Every change gets slower"],
    },

    // Creational
    singleton: {
      use: ["One shared settings object or logger", "It is a hidden global; avoid it where tests need a fresh copy"],
    },
    "factory-method": {
      example: "notify(user) picks email, SMS or push based on the user's settings.",
      use: ["The exact type is chosen while the app runs", "Don't add a factory for a type that never changes"],
      labels: ["Ask for a notifier", "Factory checks the type", "Email or SMS object"],
    },
    builder: {
      example: "Building a complicated search query: .where(...).sort(...).limit(...).",
      use: ["Objects with many optional parts", "For two or three fields, a plain constructor is simpler"],
      labels: ["Size", "Cheese", "Toppings", "build()"],
    },
    "abstract-factory": {
      use: ["Themes or platforms with matching parts", "Adding a new kind of part means changing every factory"],
      table: { head: ["Factory", "Button", "Menu", "Input"], rows: [["Light", "Light button", "Light menu", "Light input"], ["Dark", "Dark button", "Dark menu", "Dark input"]] },
    },
    prototype: {
      example: "\"Duplicate event\" in a calendar copies everything, then you change only the date.",
      use: ["Many similar objects, or costly set-up", "A shallow copy shares inner lists; change one and both change"],
    },

    // Structural
    adapter: {
      use: ["Plugging in a third-party library or old code", "Keep it thin: translate only, no business rules inside"],
      labels: ["Your code: pay()", "Adapter", "Their code: makeChargeV2()"],
    },
    decorator: {
      use: ["Adding logging, timing or login checks", "Many stacked wrappers make errors hard to trace"],
      labels: ["Sugar", "Milk", "Tea"],
    },
    facade: {
      use: ["Hiding a complicated subsystem behind one call", "Don't let it grow into one class that does everything"],
      labels: ["place_order()", "Stock", "Payment", "Email"],
    },
    proxy: {
      use: ["Remembering slow results, checking permissions, loading late", "Remembered answers go stale; decide when to refresh"],
      labels: ["Client", "Proxy checks / caches", "Real object"],
    },
    composite: {
      use: ["Tree-shaped data: folders, menus, org charts", "Forcing very different items into one shape gets awkward"],
      labels: ["Project/", "src/", "docs/", "app.py", "utils.py", "guide.md", "logo.png"],
    },
    bridge: {
      use: ["Two things that both vary independently", "Overkill when only one side ever changes"],
      table: { head: ["Shape", "Screen", "PDF"], rows: [["Circle", "draw on screen", "draw in PDF"], ["Square", "draw on screen", "draw in PDF"]] },
    },
    flyweight: {
      example: "A text editor shares one object per letter style instead of one per character typed.",
      use: ["Huge numbers of similar objects, in games and editors", "Shared parts must never change, or every object changes"],
    },

    // Behavioral
    observer: {
      use: ["Notifications and screens that follow data changes", "Forgotten subscribers stay in memory: unsubscribe when done"],
      labels: ["Video posted", "Channel notifies", "All subscribers get an alert"],
    },
    strategy: {
      example: "A delivery app calculates fees by distance, by weight or with a flat rate, chosen per city.",
      use: ["Several ways to do one job, instead of long if/else chains", "For two fixed cases, a plain if is clearer"],
      table: { head: ["Strategy", "How it pays"], rows: [["Card", "pay_by_card()"], ["Cash", "pay_by_cash()"], ["Wallet", "pay_by_wallet()"]] },
    },
    iterator: {
      use: ["Looping over any collection, or huge data one piece at a time", "Changing a list while looping over it skips or repeats items"],
    },
    command: {
      use: ["Undo/redo, job queues and scheduled tasks", "Every command needs a working undo, or history breaks"],
      labels: ["Click Bold", "Command object", "History list", "Ctrl+Z undoes it"],
    },
    state: {
      use: ["Objects with clear stages, instead of big if/else on status", "Draw the allowed moves first; a missing one becomes a bug"],
      labels: ["Pending", "Paid", "Shipped", "Delivered"],
    },
    "template-method": {
      example: "Every report follows load data → build table → export, but each report builds its table differently.",
      use: ["Same steps where only one step differs", "Deep subclass chains get rigid; passing in a function may be simpler"],
      labels: ["Boil water", "Brew (tea or coffee)", "Pour"],
    },
    "chain-of-responsibility": {
      use: ["Request steps and approval flows with levels", "If no handler takes it, the request is lost; add a final one"],
      labels: ["Login check", "Logging", "Speed limit", "Your code"],
    },
    mediator: {
      use: ["Many parts that would otherwise all talk to each other", "The hub can grow huge; split it by feature"],
      labels: ["Plane A", "Control tower", "Plane B"],
    },
    memento: {
      use: ["Undo, drafts and save points", "Big snapshots use lots of memory; keep only a few"],
    },
    visitor: {
      use: ["Many new operations over a fixed set of types", "Adding a new type means updating every visitor"],
      table: { head: ["Visit", "Shop", "Home", "Factory"], rows: [["Tax", "Sales tax", "Property tax", "Industry tax"]] },
    },
    interpreter: {
      use: ["Small rule languages, filters and calculators", "For anything big, use a parser library instead"],
    },

    // Computer basics
    "client-server": {
      example: "Your phone (client) asks Instagram's servers for new posts; they send them back.",
      use: ["Almost every app and website", "If the server is down, every client fails: plan for it"],
      labels: ["Client asks", "Server works", "Server answers"],
    },
    "ip-ports": {
      use: ["Connecting to a server or database; fixing \"connection refused\"", "Two programs can't use one port; the second fails to start"],
      table: { head: ["Port", "Usually"], rows: [["80", "Web pages"], ["443", "Secure web pages"], ["5432", "PostgreSQL"], ["3000", "Your app, while coding"]] },
    },
    dns: {
      example: "You buy a new domain and it takes a while to work everywhere: DNS records are spreading.",
      use: ["Connecting a domain to a server", "A typo in a record sends visitors to the wrong server"],
      labels: ["Type google.com", "DNS looks it up", "Gets the IP address", "Browser connects"],
    },
    http: {
      example: "Opening a product page sends GET /products/42; the server answers 200 OK with the details.",
      use: ["Every web page, and every app that talks to a server", "Plain HTTP can be read on the way; always use HTTPS"],
      labels: ["Request: GET /orders", "Server", "Response: 200 OK + data"],
    },
    "tcp-udp": {
      example: "Downloading a PDF uses TCP; a live cricket stream or online game uses UDP.",
      use: ["TCP when every byte matters; UDP when speed matters more", "UDP can lose or reorder data; the app must cope"],
    },
    "cpu-gpu": {
      example: "Your laptop's CPU runs the browser; a GPU draws game graphics and trains AI in hours instead of weeks.",
      use: ["CPU for general apps; GPU for graphics and AI training", "GPUs cost more and help only with many simple sums at once"],
    },
    "process-thread": {
      example: "Each Chrome tab is its own process, so one crashing tab doesn't kill the others.",
      use: ["Processes to keep apps apart; threads to share work inside one", "Threads that share data can clash and corrupt it"],
    },
    "concurrency-parallelism": {
      example: "A download app switches between ten files while each one waits; a photo app resizes 1,000 photos on 8 cores at once.",
      use: ["Concurrency for lots of waiting (network, disk); parallelism for heavy maths", "More cores don't speed up waiting, and shared data needs care"],
    },
    "race-deadlock": {
      example: "Two people buy the last concert ticket at once and both get a confirmation email.",
      use: ["Whenever two tasks share data", "They happen only sometimes, so checks miss them; design them out"],
    },
    "stack-heap": {
      example: "A function that calls itself with no stop fills the stack and crashes: \"stack overflow\".",
      use: ["Reading errors like \"stack overflow\" or \"out of memory\"", "Objects you keep pointing to are never freed: a memory leak"],
    },

    // Tools
    "linux-bash": {
      example: "Log in to your server and run tail -f to watch the app's log file live.",
      use: ["Managing servers and automating boring tasks", "Commands have no undo: read twice before deleting with rm"],
    },
    git: {
      example: "You break the login page; git log and git revert bring back the working version in a minute.",
      use: ["Every project, even solo ones", "Commit small and often; one giant commit is hard to undo"],
      labels: ["Edit files", "git add", "git commit", "git push"],
    },
    "package-managers": { use: ["Installing libraries at exact versions", "Keep the lockfile with the code, or teammates get other versions"] },
    "env-vars": {
      example: "The same code uses a practice database on your laptop and the real one on the live server, just by changing .env.",
      use: ["Database links, keys and anything that differs per machine", "A missing setting should stop the app with a clear message"],
    },
    debugging: {
      use: ["Every bug: read the full error message first", "Changing many things at once hides which change fixed it"],
      labels: ["Reproduce", "Narrow down", "Find the cause", "Fix", "Verify"],
    },
    "ai-assistants": {
      use: ["Explaining errors and unfamiliar code, drafting tests", "Never paste secrets, and don't commit code you can't explain"],
      labels: ["Ask clearly", "AI drafts", "You read and test", "Commit"],
    },
    "merge-rebase": {
      example: "Before asking teammates to merge your branch (a pull request), you rebase it on the latest main.",
      use: ["Merge shared branches; rebase only your own local branch", "Merge often: conflicts stay small; weeks apart, they get huge"],
    },
    branching: {
      example: "A bank app with monthly releases may use Git Flow; a startup releasing 20 times a day uses trunk-based.",
      use: ["Git Flow for planned releases; trunk-based for releasing often", "Long-lived branches drift apart and cause painful merges"],
    },

    // Testing
    "writing-tests": {
      example: "A test proves the discount code gives 10% off, and keeps proving it after every change.",
      use: ["Every important rule in your code", "A test you never saw fail may prove nothing: watch it fail once"],
      labels: ["Arrange: set up input", "Act: run the code", "Assert: check the result"],
    },
    "test-levels": {
      example: "Unit: the tax function. Integration: the order API with a real database. End-to-end: a robot clicks through checkout.",
      use: ["Many unit tests, fewer integration tests, a few end-to-end tests", "Mostly slow end-to-end tests: the run takes an hour and fails at random"],
      labels: ["End-to-end: few", "Integration: some", "Unit: many"],
    },
    "lint-format": {
      example: "ESLint warns that a variable is never used before your teammate ever sees it.",
      use: ["Every project, on save and in CI", "Arguing about style in code review: let the formatter decide"],
    },
    mocks: {
      example: "Testing \"order placed\" without really emailing a customer or charging a card.",
      use: ["Payments, emails, outside APIs and the clock", "Mocking everything: tests pass while the real parts don't fit"],
    },
    tdd: {
      example: "Write \"a negative quantity is rejected\" as a test, watch it fail, then add the check.",
      use: ["Clear rules, bug fixes and code where mistakes are costly", "Skipping the clean-up step leaves working but messy code"],
      labels: ["Red: failing test", "Green: make it pass", "Refactor: clean up"],
    },
    coverage: {
      example: "Coverage shows your error-handling branch never ran, so you add a test for it.",
      use: ["Finding code that no test runs", "Chasing 100%: tests that run lines without checking anything"],
    },

    // Security
    "authn-authz": {
      example: "You log in (authentication), but only admins see the Delete User button (authorization).",
      use: ["Every app with accounts", "Hiding a button is not authorization: check on the server too"],
    },
    "hashing-encryption": {
      example: "Your password is hashed in the database; your WhatsApp messages are encrypted in transit.",
      use: ["Hashing for passwords; encryption for data you must read back", "Encrypting passwords is wrong: whoever gets the key reads them all"],
    },
    "https-tls": {
      use: ["Every website, always", "An expired certificate breaks the site: renew it automatically"],
      labels: ["Browser says hello", "Server shows certificate", "Keys agreed", "Encrypted traffic"],
    },
    secrets: { use: ["Passwords and API keys, in every environment", "Deleting a leaked key from Git is not enough: history keeps it, so rotate it"] },
    "least-privilege": {
      example: "A reporting dashboard connects with a read-only database user, so a bug can never delete data.",
      use: ["Database users, API keys and team access to cloud accounts", "Admin rights given \"just for now\" are never taken back"],
    },
    owasp: {
      use: ["A checklist before launch and in code review", "Ticking the list once: new code brings new holes"],
      table: { head: ["Risk", "Example"], rows: [["Broken access control", "Seeing other users' orders"], ["Injection", "SQL typed into a form"], ["Weak authentication", "No limit on password guesses"], ["Misconfiguration", "Debug mode on in production"]] },
    },
    "sql-injection": {
      example: "Typing ' OR 1=1 -- into a login form logs an attacker in as the first user.",
      use: ["Any query that includes user input", "Escaping quotes by hand misses cases: use parameters or an ORM"],
      labels: ["Attacker types SQL", "Unsafe code glues it in", "Database runs it"],
    },
    xss: {
      use: ["Showing anything users wrote: comments, profiles, reviews", "Inserting raw HTML (innerHTML) skips the built-in escaping"],
      labels: ["Attacker posts a script", "Page shows it", "Victim's browser runs it"],
    },
    csrf: {
      use: ["Any request that changes data while a cookie keeps you logged in", "A GET request that changes data can't be protected: use POST"],
      labels: ["You're logged in to your bank", "Bad site sends a hidden form", "Browser adds your cookie"],
    },
  },
};
