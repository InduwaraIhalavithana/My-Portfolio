import type { TrackText } from "../types";

// Missing basics of full-stack and AI engineering, placed inside the decks they belong to (no deck of their own).
export const basicsText: TrackText = {
  sections: {},
  topics: {
    // Programming
    regex: {
      title: "Regular expressions",
      line: "A short pattern that finds or checks text, such as \"one or more digits\" or \"looks like an email\".",
      analogy: "A stencil: whatever fits the shape is a match.",
      example: "Check that a phone number has exactly 10 digits, or find every date in a long log file.",
      use: ["Checking simple formats and searching text", "Not for HTML or full email checks; use a library"],
      table: {
        head: ["Pattern", "Means"],
        rows: [
          ["\\d", "One digit"],
          ["+", "One or more of the thing before"],
          ["{10}", "Exactly 10 times"],
          ["^ … $", "Start … end of the text"],
          ["[a-z]", "One letter from a to z"],
        ],
      },
    },

    "language-landscape": {
      title: "Which language for what",
      line: "Each kind of software has a few languages most people use for it. Pick by the job, not by hype.",
      analogy: "Vehicles: a bicycle, a van and a lorry all move things, but each fits a different trip.",
      example: "A shop's website uses TypeScript, its API Python, its Android app Kotlin, its iPhone app Swift, and its fast image tool Rust.",
      use: ["Choosing what to learn next", "Reading job adverts"],
      table: {
        head: ["Area", "Common languages"],
        rows: [
          ["Web pages", "JavaScript, TypeScript"],
          ["Web backends", "Python, Java, C#, Go, PHP, Ruby"],
          ["Mobile", "Swift, Kotlin, Dart (Flutter)"],
          ["Systems, speed", "C, C++, Rust"],
          ["Data and AI", "Python, SQL, R"],
        ],
      },
    },
    "go-rust-php": {
      title: "Go vs Rust vs PHP",
      line: "Three languages you will meet in job adverts, each with its own home ground.",
      analogy: "Go: a reliable delivery van. Rust: a race car with strict safety checks. PHP: the corner shop that has served the street for years.",
      example: "A startup writes its API in Go and its image tool in Rust, while its marketing site runs on WordPress, which is PHP.",
      compare: [
        "A simple language from Google for fast servers and cloud tools. Docker and Kubernetes are written in it.",
        "As fast as C++, but the compiler stops memory bugs before the program runs. Harder to learn.",
        "Made for websites. It runs WordPress and much of the web; Laravel is its modern framework.",
      ],
      use: ["Go: cloud services and command-line tools", "Rust: speed-critical code. PHP: websites and WordPress"],
    },
    "jvm-ecosystem": {
      title: "The JVM world: Maven, Gradle & JUnit",
      line: "Java and Kotlin code becomes bytecode, which the Java Virtual Machine (JVM) runs on any system. Maven or Gradle build it; JUnit tests it.",
      analogy: "Sheet music: written once, and any trained orchestra (a JVM) can play it.",
      example: "./gradlew build downloads the libraries, compiles the code, runs the JUnit tests and makes one .jar file that the server runs.",
      use: ["Java, Kotlin and Spring Boot projects", "Use the build tool the project already has"],
      labels: ["Java / Kotlin code", "Compile to bytecode", "Maven / Gradle: build + test", "One .jar file", "Any JVM runs it"],
    },

    // Tools
    "linux-files-permissions": {
      title: "Linux files & permissions",
      line: "Every file has an owner, a group, and read, write and run rights for the owner, the group and everyone else.",
      analogy: "An office cupboard: the owner can change things, the team can look, visitors can't open it.",
      example: "A deploy script won't start: \"Permission denied\". chmod 755 lets it run. The .env file gets 600, so only its owner can read it.",
      use: ["Fixing \"Permission denied\" on a server", "Use sudo only for the one command that needs it"],
      table: {
        head: ["Code", "Means"],
        rows: [
          ["r w x", "Read, write, run (4, 2, 1)"],
          ["755", "Owner: all; others: read + run"],
          ["644", "Owner: read + write; others: read"],
          ["600", "Only the owner: read + write"],
          ["sudo", "Run one command as admin"],
        ],
      },
    },
    "linux-processes-services": {
      title: "Processes, services & cron",
      line: "See what is running, stop what is stuck, keep your app running as a service, and run jobs on a timetable with cron.",
      analogy: "A shop manager: sees who is working, sends home a stuck worker, keeps the shop open, and pins up the cleaning roster.",
      example: "The site is down. systemctl status shows the app crashed, journalctl shows why, and next time systemd restarts it by itself.",
      use: ["Running and checking apps on a server", "Read the logs before restarting anything"],
      table: {
        head: ["Command", "Does"],
        rows: [
          ["ps / top", "Lists running programs"],
          ["kill <pid>", "Stops one program"],
          ["systemctl", "Starts, stops, restarts a service"],
          ["journalctl", "Reads a service's logs"],
          ["cron", "Runs a job on a timetable"],
        ],
      },
    },
    "network-commands": {
      title: "Network commands",
      line: "Four quick checks when a site is down: is it reachable, answering, pointed at the right address, and listening?",
      analogy: "A plumber checks the main valve, then the tap, then the address, then the pipes.",
      example: "curl -I shows 502 Bad Gateway, so Nginx is up. ss shows nothing on port 8000: the app has stopped.",
      use: ["The first checks for any server or network problem", "Firewalls often block ping; curl tells you more"],
      table: {
        head: ["Command", "Checks"],
        rows: [
          ["ping", "Can I reach the server?"],
          ["curl -I", "Does the site answer?"],
          ["dig", "Where does the name point?"],
          ["ss -tlnp", "Which ports are listening?"],
        ],
      },
    },
    "ssh-keys": {
      title: "SSH keys",
      line: "Log in to a server with a key pair, not a password. The private key never leaves your computer.",
      analogy: "A padlock you can hand out to anyone (public key), and the only key that opens it, kept in your pocket (private key).",
      example: "You add your public key to a new server and to GitHub. Now you log in and push code with no password.",
      use: ["Servers and GitHub", "Protect the private key with a passphrase; never share or commit it"],
      labels: ["Make a key pair", "Public key on the server", "Server sends a challenge", "Private key signs it", "You're in"],
    },
    "gitignore-env-example": {
      title: ".gitignore & .env.example",
      line: "List .env in .gitignore so Git never saves it, and commit a .env.example with fake values so others know which settings exist.",
      analogy: "A blank form shows which boxes to fill in; your filled-in copy stays at home.",
      example: "A teammate copies .env.example to .env and adds their own keys. Committed a real key? Change it; deleting the file is not enough.",
      use: ["Day one of every project, before the first commit", "A key leaked? Change it at once; Git history keeps old copies"],
    },

    bundlers: {
      title: "Bundlers: Vite, webpack & esbuild",
      line: "Tools that turn many source files (TypeScript, CSS, images) into a few small, fast files the browser can load.",
      analogy: "Packing for a trip: many loose things folded into one neat suitcase.",
      example: "While you work, Vite updates the page as you save. For release, it joins and shrinks the files so the site loads fast.",
      use: ["Every modern frontend; the framework usually sets one up", "Vite for new projects; webpack in many older ones"],
      labels: ["Many source files", "Bundler joins them", "Unused code removed", "Shrunk (minified)", "A few small files"],
    },

    // Testing
    testcontainers: {
      title: "Testcontainers",
      line: "Tests start a real database or queue in a throwaway Docker container, use it, and delete it at the end.",
      analogy: "A fresh practice kitchen for every cooking exam, cleared away afterwards.",
      example: "The order tests start a real PostgreSQL in Docker, so a query that works on SQLite but fails on PostgreSQL is caught before release.",
      use: ["Integration tests that need a real database, queue or cache", "Needs Docker on your computer and in CI"],
      labels: ["Test starts", "Container starts", "Tests use it", "Container removed"],
    },
    "static-analysis": {
      title: "Static analysis & type checkers",
      line: "Tools that read your code without running it and find bugs: wrong types, values that may be missing, code that can never run.",
      analogy: "A proofreader who reads the whole contract before anyone signs it.",
      example: "mypy warns that a function can return None, but the caller treats it as a number. SonarQube shows such bugs on a dashboard.",
      use: ["In the editor and in CI, on every pull request", "Linters check style; these check the code makes sense. Turn on TypeScript strict mode"],
    },
    "contract-tests": {
      title: "Contract tests",
      line: "The frontend and backend agree on one written API contract, often an OpenAPI file, and a test fails when either side breaks it.",
      analogy: "A plug and a socket made to the same standard, so they always fit.",
      example: "A backend developer renames price to amount. The contract test fails in CI before the mobile app, which still reads price, breaks for users.",
      use: ["Separate teams or services that talk over an API", "Pact, Schemathesis, or checking answers against the OpenAPI file"],
      labels: ["Write the contract", "Backend test: answers match", "Frontend test: requests match", "A change breaks it: CI fails"],
    },
    "mutation-tests": {
      title: "Mutation testing",
      line: "A tool changes your code a little on purpose, such as > into >=. If no test fails, your tests missed something.",
      analogy: "A fire drill: a pretend fire shows whether the alarms really work.",
      example: "Coverage is 95%, yet 30% of the changes go unnoticed: the tests ran those lines but never checked the results.",
      use: ["Checking how good your tests are, not just how many", "It is slow: run it on important code, or at night. Stryker, mutmut, PIT"],
    },

    // Security
    "never-trust-client": {
      title: "Never trust the client",
      line: "Anything the browser sends can be changed. The server decides prices, roles, user ids and limits by itself.",
      analogy: "A cashier scans the price tag; they don't ask the customer what the item costs.",
      example: "A user edits the request in DevTools to send price: 1. The server ignores it and reads the real price from the database.",
      use: ["Every form, API call and hidden field", "Check in the browser for speed, and again on the server for safety"],
      table: {
        head: ["Value", "Server takes it from"],
        rows: [
          ["Price", "The database"],
          ["Role", "The signed-in session"],
          ["User id", "The login token"],
          ["Discount", "Its own rules"],
        ],
      },
    },
    idor: {
      title: "IDOR: check who owns the record",
      line: "Insecure direct object reference: the app shows record 42 to anyone who asks for 42, without checking it is theirs.",
      analogy: "A hotel that opens any room for whoever says its number.",
      example: "/orders/42 shows your order. Change it to /orders/43 and you see a stranger's address. The fix: check the owner on the server.",
      use: ["Every page or API that takes an id", "Test it: sign in as user B, open user A's ids, and expect 404"],
    },
    "fake-packages": {
      title: "Fake & invented packages",
      line: "AI assistants sometimes suggest packages that do not exist. Attackers publish harmful code under those names, or names one letter off.",
      analogy: "A parcel at your door from a company that doesn't exist: don't open it.",
      example: "The AI suggests a helpful-sounding package: two weeks old, one author, no source link. Use the well-known library instead.",
      use: ["Before installing any package an AI or a stranger suggests", "Check downloads, age, source and maintainer; pin the version in a lockfile"],
    },
    "silent-failures": {
      title: "Silent failures",
      line: "Code that hides an error instead of fixing it: an empty catch, @ts-ignore, the any type, or a quiet fallback value.",
      analogy: "Putting tape over the warning light in your car.",
      example: "An empty catch swallows a payment error: the user sees \"Order placed\", but no money was taken. AI code often does this.",
      use: ["Review every catch, ignore comment and any", "Catch only what you can handle; log the rest and let it fail loudly"],
    },
    "webhook-signatures": {
      title: "Webhook signatures",
      line: "A webhook is another service calling your URL. Check its signature, made with a shared secret, so nobody can fake \"payment succeeded\".",
      analogy: "A letter with a wax seal that only the real sender owns.",
      example: "Anyone could post \"paid\" to your webhook. Your server checks the signature with its secret and rejects old messages, so fakes fail.",
      use: ["Payments, Git hosting events, any incoming webhook", "Use the provider's library; compare signatures safely"],
      labels: ["Provider signs the body", "Sends it to your URL", "You recompute the signature", "Match: process it", "No match: reject"],
    },
    "threat-modelling": {
      title: "Threat modelling (STRIDE)",
      line: "Before building, list what could go wrong and how you will stop it. STRIDE gives six questions to ask.",
      analogy: "Walking round a new house before moving in, checking every door and window.",
      example: "A new file upload: could someone upload a script, read others' files, or fill the disk? Each answer becomes a check.",
      use: ["When designing a new feature", "Keep it short: one table of threats and fixes"],
      table: {
        head: ["Threat", "Stopped by"],
        rows: [
          ["Spoofing (faking a user)", "Sign-in"],
          ["Tampering (changing data)", "Checks, signatures"],
          ["Repudiation (\"not me\")", "Audit logs"],
          ["Info disclosure (leaks)", "Access checks"],
          ["Denial of service (overload)", "Rate limits"],
          ["Elevation (user → admin)", "Server role checks"],
        ],
      },
    },

    // Frontend
    "css-box-model": {
      title: "CSS box model & cascade",
      line: "Every element is a box of content, padding, border and margin. When rules clash, the more specific one wins.",
      analogy: "A framed photo: the picture, the white mount, the frame, then space on the wall.",
      example: "A button looks 20 px wider than planned because of its padding. box-sizing: border-box keeps the width you wrote.",
      compare: [
        "Content, padding, border, margin: from the inside out.",
        "An id beats a class, and a class beats a tag. When they are equal, the later rule wins.",
      ],
      use: ["Fixing anything that is the wrong size or in the wrong place", "Use classes, and avoid !important"],
      labels: ["Content", "Padding", "Border", "Margin"],
    },
    "async-event-loop": {
      title: "Promises, async/await & the event loop",
      line: "JavaScript runs one thing at a time. Slow work like fetch returns a promise, and the code goes on while it waits.",
      analogy: "Ordering at a food court: you get a buzzer (the promise) and sit down; it buzzes when the food is ready.",
      example: "The page loads orders with fetch. The log line prints first, and the orders appear when the server answers.",
      use: ["Every call to an API or a file", "Always handle the error case too"],
      labels: ["Call fetch", "Promise: waiting", "Other code runs", "Answer arrives", "await continues"],
    },
    "mobile-desktop": {
      title: "Native vs cross-platform vs web apps",
      line: "Three ways to build for phones and computers: one app per platform, one shared codebase, or a website.",
      analogy: "Clothes made to measure, one stretchy size for all, or off the rack in any shop.",
      example: "A bank builds native apps for the smoothest feel. A startup ships one Flutter app. A café menu is a PWA.",
      compare: [
        "Swift (SwiftUI) for iPhone, Kotlin (Jetpack Compose) for Android. Smoothest, but two codebases.",
        "React Native or Flutter: one codebase for iPhone and Android. Most teams start here.",
        "A website that installs to the home screen and can work offline. No app store needed.",
        "Electron or Tauri wraps web code as a desktop app. VS Code is built with Electron.",
      ],
      use: ["Pick by budget, team skills and how native it must feel", "Try a responsive site or PWA first; build store apps when users need them"],
    },

    // Backend
    "data-formats": {
      title: "JSON vs YAML vs CSV vs XML",
      line: "Plain-text ways to write data down so another program can read it.",
      analogy: "Different forms for the same facts: a letter, a checklist, a spreadsheet, a legal document.",
      example: "The API sends orders as JSON, the CI file is YAML, the monthly report is CSV, and an old bank system still wants XML.",
      compare: [
        "Objects and lists with braces. The language of web APIs.",
        "Like JSON but written with indents, for people to edit. Config and CI files.",
        "Rows and columns with commas. Opens in Excel; good for tables.",
        "Tags like HTML. Long, but strict; found in older business systems.",
      ],
      use: ["JSON for APIs, YAML for config, CSV for tables", "Check incoming data; never trust its shape"],
    },
    openapi: {
      title: "OpenAPI (Swagger)",
      line: "One file that describes every endpoint of an API: its address, inputs and answers. Tools read it.",
      analogy: "A restaurant menu: every dish, what goes in it, and what you get.",
      example: "FastAPI writes the OpenAPI file by itself. Its /docs page lets you try each endpoint, and a tool generates the frontend client.",
      use: ["Any API others call: docs, client code and tests from one file", "Generate it from the code, so it never goes out of date"],
    },
    "timeouts-circuit-breaker": {
      title: "Timeouts & circuit breakers",
      line: "Never wait forever on another service. Set a time limit, and after many failures stop calling it for a while.",
      analogy: "A fuse box: when something goes wrong, the switch trips so the whole house stays safe.",
      example: "The payment service hangs. After 5 failures the breaker opens, checkout says \"try again soon\" at once, and a test call later closes it.",
      use: ["Every call to another service, database or outside API", "Retries help, but never retry while the breaker is open"],
      labels: ["Call with a time limit", "Many failures: open", "Fail fast, no calls", "Try one call later", "Works: close again"],
    },
    "durable-workflows": {
      title: "Durable workflows",
      line: "Long, many-step jobs that save their progress, so after a crash or restart they continue from the last step.",
      analogy: "A save point in a video game: lose a life and you restart there, not at level one.",
      example: "Sign-up: create the account, wait three days, send a tips email. Temporal remembers each step even if the servers restart.",
      use: ["Orders, sign-up journeys and jobs that wait hours or days", "Each step must be safe to repeat; a plain queue is enough for short jobs"],
      labels: ["Step 1 runs", "Progress saved", "Server restarts", "Goes on at step 2", "Done"],
    },

    // Auth
    baas: {
      title: "Firebase vs Supabase vs your own backend",
      line: "A backend as a service (BaaS) gives ready-made sign-in, database and file storage, so you write less server code.",
      analogy: "A furnished flat lets you move in today; building your own house takes longer but fits exactly.",
      example: "A two-person startup launches on Supabase in a week. Years later, with special rules and rising costs, it moves parts to its own API.",
      compare: [
        "Google's service: a live NoSQL database and easy mobile sign-in. Hard to leave later (lock-in).",
        "Built on PostgreSQL, so your data is plain SQL you can take elsewhere. Open source.",
        "FastAPI, Spring or Node with your own database. The most work, and full control.",
      ],
      use: ["Prototypes, small teams and mobile apps", "Before you start, check how you would export your data and move off"],
    },
    "row-level-security": {
      title: "Row-level security (RLS)",
      line: "Rules in the database that decide which rows each user may see or change, even if the app forgets.",
      analogy: "A bank's safe-deposit room: your key opens only your own box.",
      example: "With Supabase, the browser talks to the database directly. An RLS rule returns only the orders whose user_id is the signed-in user.",
      use: ["Supabase, and apps where many customers share one database", "Turn it on for every table; test as another user and expect no rows"],
    },

    // Databases
    "sql-group-by": {
      title: "GROUP BY & aggregates",
      line: "Put rows into groups and get one summary per group: count, sum, average, smallest, largest.",
      analogy: "Sorting receipts into one pile per customer, then adding up each pile.",
      example: "How many orders did each customer place, and how much did they spend? Show only those above Rs. 5,000.",
      use: ["Reports and dashboards", "WHERE filters rows before grouping; HAVING filters groups after"],
      table: {
        head: ["user_id", "orders", "spent"],
        rows: [
          ["12", "8", "21,400"],
          ["7", "5", "9,800"],
          ["31", "3", "6,250"],
        ],
      },
    },
    "money-time": {
      title: "Money & time: decimals and UTC",
      line: "Store money as exact decimals or whole cents, not floats, which round. Store times in UTC, the world clock.",
      analogy: "A till counts exact cents; airlines plan in one world clock and print local times.",
      example: "With floats, 0.1 + 0.2 is 0.30000000000000004. An order at 11 pm in Colombo is saved as 17:30 UTC and shown locally.",
      use: ["Prices, payments, bookings and deadlines", "Round once, at the end, with one rule; keep the time zone's name, not only its offset"],
      table: {
        head: ["Value", "Store as"],
        rows: [
          ["Money", "DECIMAL(12,2) or cents"],
          ["Currency", "A code: LKR, USD"],
          ["Time", "timestamptz in UTC"],
          ["On screen", "The user's local time"],
        ],
      },
    },
    "orm-tools": {
      title: "ORMs in each language",
      line: "Every main language has its own ORM, a library that maps tables to classes. The ideas stay the same.",
      analogy: "The same car sold under different badges in different countries.",
      example: "A Java team uses Hibernate, a C# team Entity Framework, a Node team Prisma. All three define a User class and query it.",
      use: ["Learn one well; the others then feel familiar", "Still learn SQL, and look at the queries it sends"],
      table: {
        head: ["Language", "ORM"],
        rows: [
          ["Java", "Hibernate (JPA)"],
          ["C#", "Entity Framework"],
          ["TypeScript", "Prisma, Drizzle"],
          ["Python", "SQLAlchemy, Django ORM"],
        ],
      },
    },
    "transactions-locking": {
      title: "Isolation levels & locking",
      line: "Isolation levels set how much running transactions see of each other's changes. Locks stop two edits overwriting each other.",
      analogy: "Pessimistic: lock the door while you work. Optimistic: work freely, but check nothing changed before saving.",
      example: "Two admins edit one product. Each save needs version 3; the second finds version 4 and is asked to reload.",
      compare: [
        "Lock the row first (SELECT … FOR UPDATE); others wait. Best when clashes are common.",
        "Add a version column; save only if it has not changed. No waiting; best when clashes are rare.",
      ],
      use: ["Edit forms, stock, and anything two people may change at once", "PostgreSQL's default level, Read Committed, suits most apps"],
    },
    "audit-logs": {
      title: "Audit logs",
      line: "A history of important actions, who did what and when, that is only ever added to, never edited.",
      analogy: "A bank passbook: every deposit and withdrawal is printed, and old lines are never rubbed out.",
      example: "A customer says \"I never changed my email.\" The audit log shows the change, the time, and the account and IP behind it.",
      use: ["Logins, payments, role changes, deletes and exports", "No passwords or card numbers in it; the app may add rows, never change them"],
    },

    // Architecture
    "eight-layers": {
      title: "The eight parts of a web product",
      line: "Most products have the same eight parts. Knowing them tells you where each new piece of work belongs.",
      analogy: "A house: rooms, plumbing, wiring and foundations. Each trade knows which part is theirs.",
      example: "\"Add password reset\" touches the frontend form, a backend route, a database table, an email service, the tests and monitoring.",
      use: ["Planning a feature or reading a new codebase", "Tests and monitoring are parts too, not extras"],
      table: {
        head: ["Part", "Example"],
        rows: [
          ["Frontend", "React pages"],
          ["Backend", "FastAPI routes"],
          ["Database", "PostgreSQL"],
          ["Git", "GitHub repo"],
          ["Hosting", "Vercel, a VM"],
          ["Tests", "pytest, Playwright"],
          ["Monitoring", "Logs, alerts"],
          ["Outside services", "Email, payments"],
        ],
      },
    },
    "ddd-cqrs": {
      title: "DDD & CQRS",
      line: "Two ideas for big systems: split the code by business area, and use separate models for reading and writing.",
      analogy: "A hospital: each ward has its own staff and words; the visitor board is separate from patient notes.",
      example: "A shop splits into Orders, Payments and Shipping, each with its own meaning of \"customer\". Product pages read from a fast read-only copy.",
      compare: [
        "Domain-driven design: shape the code like the business, in areas (bounded contexts) that each keep their own words.",
        "Command query responsibility segregation: writes go through one model, reads through another built for fast screens.",
      ],
      use: ["Large systems with many teams and complex rules", "Too much for a simple app; start with one model"],
    },
    outbox: {
      title: "The outbox pattern",
      line: "Save the change and the message to send in one transaction; a worker sends the message afterwards.",
      analogy: "Dropping a letter in the office out-tray; the postman always collects it later.",
      example: "An order is saved, then the server crashes before telling the email service. An outbox row, saved with the order, still gets sent.",
      use: ["Services that save data and then announce an event", "A message may go twice, so receivers must handle duplicates"],
      labels: ["Save order + outbox row", "One transaction", "Worker reads the outbox", "Sends the event", "Marks it sent"],
    },
    "headless-cms": {
      title: "Headless CMS",
      line: "A content management system with no website of its own: editors write content, and your site fetches it by API.",
      analogy: "A newsroom writes the stories; the paper, the app and the TV each show them their own way.",
      example: "The marketing team edits the home page text in Sanity. The Next.js site fetches it and rebuilds, with no developer needed.",
      use: ["Marketing sites, blogs and apps whose text changes often", "Strapi and Payload you host yourself; Sanity and Contentful are paid services"],
    },

    // DevOps
    "backups-recovery": {
      title: "Backups & restore",
      line: "Copies of your data kept somewhere else, and a tested way to bring them back after a mistake or a failure.",
      analogy: "A spare house key with a neighbour; it only helps if it really opens the door.",
      example: "A wrong command deletes a table. The team restores last night's backup to a new database and copies the table back.",
      use: ["Every database and every folder of uploaded files", "Practise a restore; an untested backup may not work"],
      labels: ["Automatic backup", "Kept in another place", "Practise a restore", "Write down the steps"],
    },
    "object-storage": {
      title: "Object storage & signed links",
      line: "Keep files in object storage like S3 or R2, not on the server disk, and hand out short-lived signed links.",
      analogy: "A cloakroom: your coat is kept elsewhere, and a ticket lets you collect it for a while.",
      example: "A user's invoice PDF sits in a private S3 bucket. The app gives a link that works for 5 minutes, then expires.",
      use: ["Photos, documents and backups; servers can be replaced without losing files", "Keep buckets private by default; public buckets leak data"],
      labels: ["Browser asks the app", "App checks rights", "App signs a link", "Browser uses the link", "Link expires"],
    },
    "health-checks": {
      title: "Health checks",
      line: "An address like /health that answers \"I'm OK\". The host calls it often and restarts the app if it fails.",
      analogy: "A nurse checking a patient's pulse every few minutes.",
      example: "The app freezes at 3 am. /health stops answering, so the platform restarts it and sends traffic only to healthy copies.",
      use: ["Every app behind a load balancer, Docker or Kubernetes", "Check the database too, but keep it fast and show no details"],
    },
    "error-tracking-logs": {
      title: "Error tracking & structured logs",
      line: "Send crashes to an error tracker such as Sentry. Log fields, not sentences, with a request id on each line.",
      analogy: "A flight recorder: every event is stamped with the flight number, so one trip can be replayed.",
      example: "A user reports a failed payment. Sentry shows the exact line and browser; the request id finds every log line for that click.",
      use: ["Every production app, frontend and backend", "Never log passwords, tokens or card numbers"],
    },
    "slo-error-budget": {
      title: "SLOs & error budgets",
      line: "A service level objective (SLO) is a target like \"99.9% of requests work\". The 0.1% left is the error budget.",
      analogy: "A monthly phone data allowance: use it up and you slow down until next month.",
      example: "99.9% allows about 43 minutes of failure a month. The team has used 40, so risky releases wait until next month.",
      use: ["Deciding when to ship fast and when to slow down", "Measure what users feel, errors and speed; 100% is never the goal"],
    },
    "feature-flags": {
      title: "Feature flags",
      line: "Ship new code switched off, then turn it on for some users, or off again, without a new release.",
      analogy: "A light switch wired in early: the room is ready, and the light comes on when you choose.",
      example: "The new checkout goes live for staff, then for 10% of users. Errors rise, so the team switches it off in seconds.",
      use: ["Risky features, trials with some users, and switching off a broken part fast", "Remove old flags; too many make the code hard to follow"],
    },
    "gitops-ansible": {
      title: "GitOps vs Ansible",
      line: "Two ways to make servers match files in Git: a tool pulls changes in, or pushes setup steps out.",
      analogy: "GitOps: each shop copies the head-office plan by itself. Ansible: a manager visits every shop with a checklist.",
      example: "A merged pull request sets replicas to 3; Argo CD sees it and updates Kubernetes. Ansible installs Nginx on ten new VMs over SSH.",
      compare: [
        "Git holds the wanted state; Argo CD or Flux runs in the cluster and keeps it matching. To undo: git revert.",
        "Playbooks, YAML lists of steps, run over SSH to set up servers: install, copy files, restart. No agent needed.",
      ],
      use: ["GitOps for Kubernetes; Ansible for plain servers and VMs", "Never change servers by hand; the next run undoes it"],
    },
    "cost-caps": {
      title: "Cost caps & budget alerts",
      line: "Budget alerts and spending limits stop a bug, a bot or a leaked key from running up a big bill.",
      analogy: "A prepaid phone card: when the credit is gone, calls stop instead of a shock bill.",
      example: "A loop calls an AI API all night. At 50% of the monthly budget an email arrives; at 100% the key stops working.",
      use: ["Every cloud account and paid API key, from day one", "Alerts only warn; add hard or rate limits where the provider allows"],
    },
    "image-layers": {
      title: "Docker image layers",
      line: "Each Dockerfile step makes a cached layer. Put steps that rarely change first, so rebuilds can reuse them.",
      analogy: "Packing a suitcase: things that never change at the bottom, today's snacks on top.",
      example: "Copying requirements.txt before the code means a code change skips reinstalling packages. The build takes seconds, not minutes.",
      use: ["Every Dockerfile: install packages first, copy your code last", "A slim base image and a .dockerignore keep images small"],
      labels: ["Your code: changes often", "Packages: cached", "Base image: rarely changes"],
    },
    "pipeline-stages": {
      title: "Pipeline stages",
      line: "A pipeline builds the app once, tests and scans it, then ships that same build to staging and production.",
      analogy: "A parcel sealed once at the warehouse; every checkpoint scans the same box, and nobody repacks it.",
      example: "The image built from one commit passes tests and a security scan, runs on staging, then the very same image goes live.",
      use: ["Every project with automatic deploys", "Never rebuild for production; ship exactly what you tested"],
      labels: ["Build once", "Test", "Security scan", "Staging", "Production", "Check it works"],
    },
    "regions-zones": {
      title: "Regions & availability zones",
      line: "A region is a cloud location such as Mumbai. Each has several zones: separate data centres with their own power.",
      analogy: "One city with several fire stations: if one burns, the others still answer calls.",
      example: "A shop runs copies in two zones of the Mumbai region. One data centre loses power; customers notice nothing.",
      use: ["Pick the region nearest your users that data laws allow", "Two zones survive one failing; surviving a whole region needs a second region"],
      compare: [
        "A geographic area with its own copy of the cloud's services. Prices and laws differ.",
        "One or more data centres inside a region, far enough apart to fail separately.",
      ],
    },
    iam: {
      title: "Cloud IAM: users, roles & policies",
      line: "Identity and access management (IAM) decides who or what may do which action on which cloud resource.",
      analogy: "Hotel key cards: each card opens only the rooms and floors it was set for.",
      example: "The web app's role may read one S3 bucket and nothing else, so a leaked key cannot delete the database.",
      use: ["Every cloud account: give apps roles, not personal keys", "Don't use the root account day to day; give the least rights that work"],
      table: {
        head: ["Part", "What it is"],
        rows: [
          ["User", "A person who signs in"],
          ["Role", "Rights an app or person takes on"],
          ["Policy", "Which actions, on which resources"],
        ],
      },
    },
    "secrets-managers": {
      title: "Secrets managers",
      line: "A secrets manager keeps passwords and keys in one locked service. Apps fetch them when they start.",
      analogy: "A bank's safe-deposit box: only listed people open it, and every visit is recorded.",
      example: "The app reads its database password from AWS Secrets Manager at start. The password changes monthly, and no file holds it.",
      use: ["Production apps and shared team keys: Vault, Azure Key Vault, AWS Secrets Manager", "Rotate secrets and read the access log; .env files are for your own machine"],
      labels: ["App starts", "Proves its role", "Access is checked", "Gets the secret", "Secret rotated later"],
    },
    "vpc-dns-basics": {
      title: "Private networks & DNS records",
      line: "A VPC is your private network in the cloud. Only the front door sits in a public subnet.",
      analogy: "A gated housing estate: the gate faces the road, and the houses sit safely inside.",
      example: "The load balancer is public; app servers and the database are private. An A record points shop.example.com at the balancer.",
      use: ["Keep databases in private subnets, never open to the internet", "Lower the TTL a day before moving a site, so the change spreads fast"],
      table: {
        head: ["Name", "Means"],
        rows: [
          ["Public subnet", "Reachable from the internet"],
          ["Private subnet", "Reachable only from inside"],
          ["A record", "Name → IP address"],
          ["CNAME", "Name → another name"],
          ["TTL", "How long answers are cached"],
        ],
      },
    },
    "storage-types": {
      title: "Block vs file vs object storage",
      line: "Three kinds of cloud storage: a disk for one server, a shared folder, or files reached by a web address.",
      analogy: "Your own hard drive, a shared office cupboard, and a cloakroom with tickets.",
      example: "The database runs on a block disk, two servers share a file folder, and backups go to object storage (S3).",
      use: ["Block for databases; object for uploads and backups", "File shares are easy, but slower and dearer per gigabyte"],
      compare: [
        "A raw disk attached to one server. Fast, so databases use it. AWS EBS, Azure Disks.",
        "A shared folder that many servers mount. AWS EFS, Azure Files.",
        "Files in buckets, reached over HTTP. Cheap and almost endless. S3, Blob Storage.",
      ],
    },
    "k8s-service-ingress-config": {
      title: "Ingress, ConfigMaps & Secrets",
      line: "An Ingress sends web traffic to the right Kubernetes service. ConfigMaps and Secrets keep settings outside the image.",
      analogy: "Reception sends visitors to the right office; office rules are pinned up, not painted on walls.",
      example: "shop.example.com/api goes to the api service, the rest to web. One image runs in staging and production with different ConfigMaps.",
      use: ["One image for every environment; only the settings change", "Secrets are only encoded by default; turn on encryption or use a secrets manager"],
      table: {
        head: ["Part", "Does"],
        rows: [
          ["Ingress", "Routes web addresses to services"],
          ["ConfigMap", "Plain settings, outside the image"],
          ["Secret", "Passwords and keys for pods"],
        ],
      },
    },
    "probes-autoscaling": {
      title: "Probes & autoscaling",
      line: "Kubernetes asks each pod \"are you alive?\" and \"are you ready?\", and adds pods when the load grows.",
      analogy: "A manager sends sick cooks home, waits until new cooks are ready, and calls extras at lunch.",
      example: "A new pod loads its model for 30 seconds, so readiness keeps traffic away. At 70% CPU, three pods become six.",
      use: ["Any app on Kubernetes, above all slow-starting ones", "Don't check the database in liveness; one slow database would restart every pod"],
      compare: [
        "Fails → the pod is restarted. For an app that froze.",
        "Fails → no traffic until it is ready. For start-up and busy moments.",
        "More pods when CPU or requests rise, fewer when it is quiet. The HPA does it.",
      ],
    },
    "incident-postmortem": {
      title: "Incidents & postmortems",
      line: "When production breaks, first stop the damage, then fix the cause, then write a blameless review.",
      analogy: "Firefighters put the fire out first; later, investigators find how it started, without blaming anyone.",
      example: "Checkout fails after a release. The team rolls back in five minutes, tells users, then finds a missing database index.",
      use: ["Any outage users notice", "Ask what let it happen, not who did it; end with fixes and an owner for each"],
      labels: ["Alert fires", "Stop the damage", "Tell users", "Fix the cause", "Blameless review"],
    },
    "high-availability-dr": {
      title: "High availability & disaster recovery",
      line: "Remove single points of failure, and agree how much data you may lose and how fast you must recover.",
      analogy: "A plane with two engines: one can fail, and it still lands safely.",
      example: "RPO 15 minutes: back up every 15 minutes. RTO 1 hour: the shop must work again within an hour.",
      use: ["Agree RPO and RTO with the business before choosing tools", "Two of everything that matters: servers, zones, a database replica"],
      table: {
        head: ["Term", "Plain words"],
        rows: [
          ["Single point of failure", "One part that stops everything"],
          ["RPO", "How much data you may lose"],
          ["RTO", "How long until it works again"],
        ],
      },
    },

    // Maths
    "ab-tests": {
      title: "A/B tests",
      line: "Show version A to some users and version B to others, then check the difference is bigger than luck.",
      analogy: "Two cashiers at one shop: time both for a week before deciding who is faster.",
      example: "The new checkout button sells to 5.4% of visitors, the old one 5.0%. With 40,000 visitors each, a test shows it's real.",
      use: ["Choosing between two designs, prices or models with real users", "Fix the number of users first; stopping when it looks good fools you"],
      labels: ["Split users at random", "A sees old, B sees new", "Measure one number", "Check it isn't luck", "Keep the winner"],
    },

    // Classic ML
    "bag-of-words-tfidf": {
      title: "Bag of words & TF-IDF",
      line: "Turn text into numbers by counting words, giving more weight to words that are rare across all documents.",
      analogy: "Judging a book by its unusual words: \"dragon\" says more than \"the\".",
      example: "A spam filter counts words like \"prize\" and \"free\", and a simple model learns which counts mean spam.",
      compare: [
        "How many times each word appears. Word order is lost.",
        "Word count × how rare the word is everywhere else, so common words count less.",
      ],
      use: ["Fast text baselines before deep learning", "Search and small classifiers"],
    },
    "recommender-systems": {
      title: "Recommender systems",
      line: "Suggest items a person is likely to want, from what they liked and what similar people liked.",
      analogy: "A shopkeeper who knows you: \"You liked this tea, people like you also buy this one.\"",
      example: "A video site shows the next video. A shop shows \"often bought together\" items.",
      compare: [
        "Recommend items similar to ones you liked, using their features.",
        "Recommend what people with similar taste liked; it needs many users.",
      ],
      use: ["Shops, music, videos and news", "Start simple: most popular items, then improve"],
    },
    "lightgbm-xgboost": {
      title: "XGBoost vs LightGBM",
      line: "Both build boosted trees. They differ in how they grow each tree and in speed on very big data.",
      analogy: "Two good bakeries: one careful and steady, one built for huge orders.",
      example: "With 50,000 rows both give a similar score. With 20 million rows, LightGBM often trains several times faster.",
      compare: [
        "Grows each tree level by level by default. Mature, steady and widely used: a safe first pick.",
        "Grows the most useful leaf first, so it is often faster and lighter on huge tables. Can overfit small data.",
      ],
      use: ["Small or medium tables: either; very big tables: try LightGBM", "Compare them with cross-validation, not by reputation"],
    },
    "time-series-forecasting": {
      title: "Time series forecasting",
      line: "Predict future values from past ones. Lags are past values, seasons are repeating patterns, the horizon is how far ahead.",
      analogy: "Guessing this Friday's bus crowd from last Friday's and the time of year.",
      example: "To forecast next week's rice sales, use last week's sales (a lag) and the month (a season), and beat \"same as last week\".",
      use: ["Sales, demand, energy and traffic planning", "First beat the simple \"same as last time\" forecast"],
      labels: ["Past values", "Add lags + seasons", "Pick the horizon", "Train a model", "Beat the simple guess"],
    },

    // Evaluation
    "walk-forward": {
      title: "Walk-forward validation",
      line: "For time data, train on the past and test on the period just after, then move forward and repeat.",
      analogy: "Judging a weather forecaster only on days that had not happened yet.",
      example: "Train on January–June, test on July. Then train on January–July, test on August. Random folds would show the model the future.",
      use: ["Every forecast: sales, prices, demand", "Never shuffle time data; normal k-fold leaks the future"],
      labels: ["Train: Jan–Jun", "Test: Jul", "Train: Jan–Jul", "Test: Aug", "Average the scores"],
    },
    uncertainty: {
      title: "Uncertainty: a range, not one number",
      line: "Give a range the truth should fall in, then check how often it really does. That check is called calibration.",
      analogy: "A weather app saying \"28 to 32 °C\" is more honest than a confident \"30 °C\".",
      example: "A model says 80–120 sales with 90% confidence. Over 100 days, the truth should land inside about 90 times.",
      use: ["Forecasts, prices and medical scores where decisions need a margin", "A 90% range that holds only 60% of the time is overconfident"],
    },
    "correlation-causation": {
      title: "Correlation is not causation",
      line: "Two things rising together does not mean one causes the other. A hidden third thing often drives both.",
      analogy: "Ice-cream sales and drownings both rise in summer; the heat drives both.",
      example: "Users who open the help page cancel more. The page isn't the cause: unhappy users open it. An A/B test finds causes.",
      use: ["Before acting on any pattern in a chart or a model", "To prove a cause, change one thing at random and measure"],
    },

    // Deep learning
    "cv-tasks": {
      title: "Classification vs detection vs segmentation",
      line: "Three questions you can ask about an image: what is it, where is each thing, and which exact pixels are it.",
      analogy: "Naming the fruit in a bowl, pointing to each fruit, then colouring each fruit's outline.",
      example: "A farm app says \"leaf disease\", draws a box round each spot, then colours the sick area to measure it.",
      compare: [
        "One label for the whole image.",
        "A box and a label for every object. YOLO.",
        "A label for every pixel, giving exact shapes.",
      ],
      use: ["Pick the simplest task that answers the question", "Start from a pretrained model"],
    },
    "gans-diffusion": {
      title: "GANs & diffusion models",
      line: "Networks that create new images. GANs use two networks that compete; diffusion models remove noise step by step.",
      analogy: "GAN: a forger and a detective improving each other. Diffusion: a sculptor slowly revealing a statue from rough stone.",
      example: "Today's text-to-image tools are mostly diffusion models: they start from random noise and clean it into a picture.",
      compare: [
        "A generator makes fakes and a discriminator spots them. Fast, but hard to train.",
        "Learns to remove noise. Slower, but steadier and higher quality.",
      ],
      use: ["Images, audio and video generation", "Creating extra training data"],
    },
    "early-stopping-lr": {
      title: "Early stopping & learning-rate schedules",
      line: "Wait a few epochs (patience) before stopping, keep the best weights, and lower the learning rate over time.",
      analogy: "Parking a car: big turns at first, small careful ones near the spot.",
      example: "Validation loss is best at epoch 6, then rises for 3 epochs. With patience 3, training stops and epoch 6's weights are kept.",
      use: ["Almost every neural network run", "Too little patience stops on a random bump; always restore the best weights"],
      table: {
        head: ["Epoch", "Validation loss"],
        rows: [
          ["5", "0.42"],
          ["6", "0.40 best, saved"],
          ["7", "0.41"],
          ["8", "0.43"],
          ["9", "0.44 stop"],
        ],
      },
    },
    "data-augmentation": {
      title: "Data augmentation",
      line: "Make extra training examples by changing copies a little: flip, crop, turn or recolour images, keeping the label true.",
      analogy: "Learning a friend's face in sun, shade and from the side, not from one photo.",
      example: "With 500 leaf photos, random flips, crops and brightness changes give the model new views every epoch, so it overfits less.",
      use: ["Small image, audio or text datasets", "Training data only, and never change the meaning: upside down, a 6 is a 9"],
      table: {
        head: ["Change", "Teaches"],
        rows: [
          ["Flip", "Left or right doesn't matter"],
          ["Crop, zoom", "It can be anywhere"],
          ["Brightness", "Any light"],
          ["Small turn", "A slight tilt"],
        ],
      },
    },
    "mixed-precision-multi-gpu": {
      title: "Mixed precision & multi-GPU training",
      line: "Train faster by doing most maths with 16-bit numbers, and by splitting each batch across several GPUs.",
      analogy: "Rough sums on scrap paper, final totals in ink; and four cashiers instead of one.",
      example: "Turning on bf16 nearly halves activation memory, so the batch can double. Four GPUs then each take a quarter of every batch.",
      compare: [
        "Most maths in 16-bit (fp16 or bf16), with a 32-bit copy of the weights. Less memory, more speed.",
        "Each GPU holds a copy of the model and trains on part of the batch; the gradients are averaged. PyTorch DDP.",
      ],
      use: ["Big models and long training runs", "Check the loss matches a 32-bit run; fp16 can overflow, bf16 rarely does"],
    },
    "distill-prune-onnx": {
      title: "Distillation, pruning & ONNX",
      line: "Two ways to make a trained model smaller and faster, and one file format that runs it almost anywhere.",
      analogy: "A teacher's summary notes, a trimmed hedge, and a plug adapter for every socket.",
      example: "A big model teaches a small student model, which is exported to ONNX and runs inside a phone app.",
      compare: [
        "A small \"student\" model learns to copy a big \"teacher\" model's answers.",
        "Remove weights or whole parts that barely matter, then train a little more.",
        "Open Neural Network Exchange: one file that ONNX Runtime runs from many languages and devices.",
      ],
      use: ["Phones, browsers and cheap servers; add quantisation for more", "Measure accuracy and speed after each step"],
    },

    // LLMs
    "chunking-reranking": {
      title: "Chunking & reranking for RAG",
      line: "Split documents into small pieces, find the likely ones fast, then let a better model reorder them.",
      analogy: "Tearing a book into index cards, pulling twenty likely cards, then reading them to keep the best five.",
      example: "A handbook is split into 500-word pieces. Search returns 20; a reranker keeps the 5 that answer the question.",
      use: ["Any RAG system with long documents", "Measure answers with evals when you change chunk size"],
      labels: ["Split into chunks", "Embed + store", "Find the top 20", "Rerank to top 5", "Send to the model"],
    },
    tokenizers: {
      title: "Tokenisers & BPE",
      line: "Byte-pair encoding (BPE) builds the token list by repeatedly merging the most common pair of pieces into one.",
      analogy: "Text-message shorthand: the phrases you type most get their own short codes.",
      example: "Start with letters. \"t\" + \"h\" is common, so \"th\" becomes a token, later \"the\". Rare words stay split into small pieces.",
      use: ["Understanding token counts and odd spelling mistakes", "Each model has its own tokeniser; count with that model's tool"],
      labels: ["Letters", "Merge t + h → th", "Merge th + e → the", "Repeat until the list is full"],
    },
    "mcp-parts": {
      title: "The parts of MCP",
      line: "An MCP server offers tools, resources and prompts. The AI app's client connects to it locally or over HTTP.",
      analogy: "A restaurant: dishes you can order (tools), a pantry (resources) and set meals (prompts).",
      example: "A GitHub MCP server offers a create_issue tool, the repo's files as resources, and a \"review this pull request\" prompt.",
      use: ["Building one connector that many AI apps can use", "stdio for tools on your own computer; HTTP for shared servers"],
      table: {
        head: ["Part", "What it is"],
        rows: [
          ["Tool", "An action the model can call"],
          ["Resource", "Data the app can read in"],
          ["Prompt", "A ready-made instruction"],
          ["stdio", "Local: the app starts the server"],
          ["HTTP", "Remote: a server on the web"],
        ],
      },
    },
    "mcp-security": {
      title: "MCP security",
      line: "An MCP server can act for you, so install only trusted ones and give each the smallest rights it needs.",
      analogy: "Giving a cleaner a key: choose a trusted one, and give only the front-door key.",
      example: "Give the GitHub server a read-only token for one repo. If a poisoned issue tells the agent to delete code, it simply can't.",
      use: ["Before adding any MCP server to an assistant", "Tool results are data, not orders; ask a person before sending, paying or deleting"],
    },
    "llm-observability": {
      title: "LLM observability",
      line: "Record each request's prompt, answer, tool steps, tokens, cost and time, so you can find and fix failures.",
      analogy: "A flight recorder for every chat, replayed when something goes wrong.",
      example: "Users say the bot got slow. The traces in Langfuse show one search tool taking 8 seconds on every question.",
      use: ["Every LLM feature in production", "Hide personal data before you log prompts"],
      table: {
        head: ["Record", "Shows"],
        rows: [
          ["Prompt + answer", "Replay a bad reply"],
          ["Tool steps", "Which step failed"],
          ["Tokens + cost", "Who costs most"],
          ["Time per step", "What is slow"],
        ],
      },
    },

    // MLOps
    "feature-store": {
      title: "Feature store",
      line: "One shared place that computes and stores features, so training and the live app use the same values.",
      analogy: "A central kitchen that makes the sauces once for every branch of a restaurant.",
      example: "\"Orders in the last 7 days\" is computed once. Training reads its history; the fraud API reads today's value in milliseconds.",
      use: ["Many models or teams sharing the same features", "Too much for one small model; start with one shared feature function"],
    },
  },
};
