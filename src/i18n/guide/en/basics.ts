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

    // DevOps
    "backups-recovery": {
      title: "Backups & restore",
      line: "Copies of your data kept somewhere else, and a tested way to bring them back after a mistake or a failure.",
      analogy: "A spare house key with a neighbour; it only helps if it really opens the door.",
      example: "A wrong command deletes a table. The team restores last night's backup to a new database and copies the table back.",
      use: ["Every database and every folder of uploaded files", "Practise a restore; an untested backup may not work"],
      labels: ["Automatic backup", "Kept in another place", "Practise a restore", "Write down the steps"],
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

    // LLMs
    "chunking-reranking": {
      title: "Chunking & reranking for RAG",
      line: "Split documents into small pieces, find the likely ones fast, then let a better model reorder them.",
      analogy: "Tearing a book into index cards, pulling twenty likely cards, then reading them to keep the best five.",
      example: "A handbook is split into 500-word pieces. Search returns 20; a reranker keeps the 5 that answer the question.",
      use: ["Any RAG system with long documents", "Measure answers with evals when you change chunk size"],
      labels: ["Split into chunks", "Embed + store", "Find the top 20", "Rerank to top 5", "Send to the model"],
    },
  },
};
