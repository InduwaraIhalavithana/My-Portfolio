import type { TrackText } from "../types";

// Technologies common in larger companies, placed inside the decks they belong to (no deck of their own).
export const industryText: TrackText = {
  sections: {},
  topics: {
    // Programming
    "java-csharp": {
      title: "Java vs C#",
      line: "Two strict, object-oriented languages used for large company systems. Learn one and the other feels familiar.",
      analogy: "Two brands of the same strong truck: different badges, very similar driving.",
      example: "A bank writes its server code in Java, while an equipment maker writes its desktop and web software in C#.",
      compare: [
        "Runs on the Java Virtual Machine, on any system. Common in banks and large company servers.",
        "Microsoft's language, running on .NET. Common in company software, desktop apps and Unity games.",
      ],
      use: ["Big company systems that live for many years", "Both need more setup than Python for a quick script"],
    },

    // React
    "angular-react-vue": {
      title: "React vs Angular vs Vue",
      line: "Three popular ways to build web pages from components. The main difference is how much is decided for you.",
      analogy: "React: a toolbox. Angular: a fully equipped workshop with house rules. Vue: a starter kit that can grow.",
      example: "A startup picks React and chooses its own libraries. A large company picks Angular so that fifty developers work the same way.",
      compare: [
        "A library for the screen. You choose the routing, forms and data tools.",
        "A complete framework from Google: routing, forms and dependency injection included, in TypeScript.",
        "A framework that is easy to start with, and adds official tools as you grow.",
      ],
      use: ["Choosing a framework for a new team, or reading a job advert", "Switching frameworks mid-project costs months: pick what the team knows"],
    },

    // Backend
    odata: {
      title: "OData",
      line: "A standard set of rules on top of REST, so every API filters, sorts and picks fields the same way.",
      analogy: "Every shop uses the same order form, so you never have to learn a new one.",
      example: "A reporting tool asks any OData service for the ten most expensive orders, without special code for each one.",
      use: ["Business systems and reporting tools, often Microsoft ones", "Letting clients ask anything can cause slow queries: set limits"],
    },
    "spring-boot": {
      title: "Spring Boot",
      line: "The most common Java framework for backends and APIs. It connects the parts of your app for you.",
      analogy: "A kitchen that arrives with the stove, sink and lights already connected.",
      example: "A controller receives the request, a service applies the rules, and a repository reads the database. Spring creates and joins all three.",
      use: ["Java backends in banks and large companies", "Lots of hidden setup: learn what it does for you before you debug it"],
      labels: ["Request", "Controller", "Service", "Repository", "Database"],
    },
    dotnet: {
      title: ".NET & ASP.NET Core",
      line: "Microsoft's platform for running C# programs, and its framework for building websites and APIs.",
      analogy: "C# is the language, .NET the country, and ASP.NET Core the city where websites are built.",
      example: "A company writes its API in C# with ASP.NET Core and runs it on Linux servers.",
      compare: [
        "The modern platform. Runs on Windows, Linux and macOS.",
        "The part of .NET for websites and APIs, like FastAPI for Python.",
        "The older, Windows-only version. Still found in existing systems; not for new ones.",
      ],
      use: ["Companies that work with Microsoft tools", "Old .NET Framework guides don't fit modern .NET: check the version"],
    },
    "kafka-rabbitmq": {
      title: "RabbitMQ vs Kafka",
      line: "Both pass messages between services. One hands out jobs; the other keeps a history of events.",
      analogy: "RabbitMQ: a post office that delivers letters. Kafka: a logbook that anyone may read again.",
      example: "“Send this email” goes to RabbitMQ and is done once. “Order paid” goes to Kafka, where billing, stock and reports each read it.",
      compare: [
        "A job queue. A message is usually removed after a worker finishes it.",
        "An event log. Events stay for a chosen time, and many services can read them again.",
      ],
      use: ["RabbitMQ for background jobs; Kafka for big event streams with many readers", "Kafka for a few simple jobs is heavy to run: start with a plain queue"],
    },

    // Databases
    "db-engines": {
      title: "Popular SQL databases",
      line: "They all speak SQL, with small differences. The choice often follows cost, features and what the company already uses.",
      analogy: "Different makes of car: if you can drive one, you can soon drive the others.",
      example: "A startup uses free PostgreSQL. A large company keeps Oracle because twenty years of its logic lives there.",
      compare: [
        "Free and open source, with many features. A strong default for new projects.",
        "Free and open source. Very common on websites, and easy to host.",
        "Commercial. Common in banks and large business systems, with its own language, PL/SQL.",
        "Microsoft's commercial database. Fits well with .NET and Microsoft's cloud, and uses T-SQL.",
      ],
      use: ["Choosing a database for a project", "Each has its own extras: code that uses them is hard to move"],
    },
    "stored-logic": {
      title: "Logic inside the database",
      line: "Code saved in the database and run next to the data, instead of in the backend.",
      analogy: "Keeping a cook in the storeroom: quick to reach the food, but hidden from the main kitchen.",
      example: "Whenever a price changes, a trigger writes the old price into a history table, whichever app made the change.",
      use: ["Rules every app must follow, or work on many rows at once", "Logic hidden in the database is easy to forget and hard to test"],
      table: {
        head: ["Part", "What it does"],
        rows: [
          ["Procedure", "Saved code that does a job"],
          ["Function", "Saved code that returns a value"],
          ["Trigger", "Runs by itself when data changes"],
          ["Cursor", "Goes through results row by row"],
          ["Package", "A group of related code (Oracle)"],
        ],
      },
    },
    "oracle-plsql": {
      title: "Oracle & PL/SQL",
      line: "PL/SQL is Oracle's language for logic inside the database: SQL plus variables, conditions and loops.",
      analogy: "SQL asks a question. PL/SQL writes the whole conversation.",
      example: "One call to approve_order updates the order, and raises an error when that order does not exist.",
      use: ["Large systems built on Oracle", "PL/SQL ties you to Oracle: moving away means rewriting it"],
    },
    "search-engines": {
      title: "Search engines",
      line: "Databases such as Elasticsearch or OpenSearch, built to find words quickly, even when they are misspelt.",
      analogy: "A librarian who knows every word in every book and forgives your spelling.",
      example: "A shopper types “ipone” and still finds iPhones, with the best matches first.",
      use: ["Search in shops, documents and logs", "A second system to keep in sync: try your database's own text search first"],
      labels: ["Text", "Split into words", "Build the index", "Rank the matches"],
    },

    // Architecture
    "popular-stacks": {
      title: "Popular stacks",
      line: "A stack is the set of technologies a product is built with. Companies choose one option for each layer.",
      analogy: "A set menu: a starter, a main course and a drink that go well together.",
      example: "Two companies build the same booking site, one with Next.js and Node.js, the other with Angular and Spring Boot. The ideas are the same.",
      use: ["Reading job adverts and picking what to learn", "Jumping between stacks: learn one well before adding a second"],
      table: {
        head: ["Stack", "Often used in"],
        rows: [
          ["MERN / PERN: React, Node, Mongo / Postgres", "Startups, learning projects"],
          ["T3: Next.js, TypeScript, tRPC, Prisma", "TypeScript-first startups"],
          ["Next.js + Supabase", "Quick launches, small teams"],
          ["Enterprise Java: React / Angular → Spring Boot", "Banks, large companies"],
          ["Enterprise .NET: Angular / React → ASP.NET Core", "Microsoft-based companies"],
          ["Python AI: React → FastAPI + PyTorch", "AI and data products"],
        ],
      },
    },
    "enterprise-systems": {
      title: "Enterprise systems: ERP, EAM, FSM",
      line: "Very large software that runs a whole company, usually bought and then adapted instead of written from zero.",
      analogy: "One control room for a whole factory, instead of a notebook in every department.",
      example: "A power company orders parts, plans repairs and sends technicians from one connected system. SAP, Oracle and IFS are known makers.",
      compare: [
        "Enterprise resource planning: finance, stock, staff and projects together.",
        "Enterprise asset management: looking after machines, planes and buildings.",
        "Field service management: planning technicians' visits to customers.",
      ],
      use: ["Working at or with a business software company", "Changing the product's own code makes every upgrade painful: configure instead"],
    },

    // DevOps
    "ci-tools": {
      title: "GitHub Actions vs GitLab CI vs Jenkins",
      line: "Tools that run your build, tests and releases automatically. The idea is the same; the place and the setup differ.",
      analogy: "Three brands of washing machine: different buttons, the same clean clothes.",
      example: "A student project uses GitHub Actions. A bank runs Jenkins on its own servers because its code may not leave the building.",
      compare: [
        "Built into GitHub. Set up in a short YAML text file; easy to start.",
        "Built into GitLab, next to its code and review tools.",
        "Free and self-hosted, with many plugins. You look after the server.",
      ],
      use: ["Use the one built into your code host", "Jenkins gives full control, but you must run and patch its server"],
    },
    "cloud-providers": {
      title: "AWS, Azure & Google Cloud",
      line: "The three biggest cloud companies. They offer the same kinds of service under different names.",
      analogy: "Three supermarkets: the same rice and sugar, with different labels and shelves.",
      example: "You know Azure Blob Storage and join a team on AWS. You look for the same idea and find S3.",
      use: ["Learn one cloud, then translate the names", "Hidden fees, like data leaving the cloud: estimate the bill first"],
      compare: [
        "Servers: EC2. Files: S3. SQL: RDS. Functions: Lambda. Kubernetes: EKS.",
        "Servers: Virtual Machines. Files: Blob Storage. SQL: Azure SQL. Functions: Functions. Kubernetes: AKS.",
        "Servers: Compute Engine. Files: Cloud Storage. SQL: Cloud SQL. Functions: Cloud Run functions. Kubernetes: GKE.",
      ],
    },
    "kubernetes-parts": {
      title: "The parts of Kubernetes",
      line: "You describe what should be running, and Kubernetes keeps making reality match it.",
      analogy: "A canteen manager told “always three cooks”. If one goes home, another is called in.",
      example: "One of three copies of the website crashes at night. Kubernetes starts a new one before anyone wakes up.",
      use: ["Many containers on many machines", "Editing pods by hand: Kubernetes replaces them; change the files instead"],
      table: {
        head: ["Part", "What it is"],
        rows: [
          ["Pod", "Smallest unit, usually one container"],
          ["Node", "A machine that runs pods"],
          ["Cluster", "All the nodes together"],
          ["Deployment", "“Always keep 3 copies running”"],
          ["Service", "A fixed address for changing pods"],
        ],
      },
    },
  },
};
