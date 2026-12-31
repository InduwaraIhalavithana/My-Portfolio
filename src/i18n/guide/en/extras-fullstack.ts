import type { TrackExtras } from "../types";

export const fullstackExtras: TrackExtras = {
  sections: {
    frontend: {
      character: { name: "The Painter", says: "I turn code into something people can see, tap and enjoy, on every screen size." },
      recap: [
        "HTML is the structure, CSS the look, JavaScript the behaviour; use tags that say what they are.",
        "Accessibility means everyone can use it, with a keyboard or a screen reader too.",
        "Every element is a box: content, padding, border, margin; the more specific rule wins.",
        "Flexbox for one row or column, Grid for rows and columns; design phone-first.",
        "Design tokens keep colours and spacing in one place; motion is small, quick and can be turned off.",
        "The DOM is the page JavaScript changes; await lets slow work wait without freezing it.",
        "Cookies go to the server with every request; localStorage stays in the browser.",
        "Measure speed with Core Web Vitals (LCP, INP, CLS); bundlers like Vite keep files small.",
      ],
      quiz: [
        { q: "Which tag best wraps a site's main menu?", options: ["<nav>", "<div>", "<span>", "<b>"], why: "Semantic tags like <nav> tell browsers and screen readers what the part is." },
        { q: "From the inside out, a CSS box is…", options: ["Margin, border, padding, content", "Content, padding, border, margin", "Padding, content, margin, border", "Border, content, padding, margin"], why: "Content sits in the middle; padding, then border, then margin wrap around it." },
        { q: "A two-dimensional card gallery with rows and columns is easiest with…", options: ["Floats", "Tables", "CSS Grid", "<br> tags"], why: "Grid handles rows and columns together." },
        { q: "While await fetch(…) waits for the server, JavaScript…", options: ["Freezes the whole page", "Cancels the request", "Restarts the page", "Runs other code"], why: "The promise waits in the background, and the event loop runs other work meanwhile." },
        { q: "Where should a \"dark mode on\" setting be saved?", options: ["A cookie sent with every request", "localStorage", "The URL", "A server log"], why: "localStorage keeps small settings in the browser until cleared." },
        { q: "CLS measures…", options: ["Server cost", "Login speed", "Image size", "How much the layout jumps while loading"], why: "Cumulative Layout Shift: content jumping around makes people mis-tap." },
      ],
    },
    react: {
      character: { name: "The Component Crafter", says: "I build screens like LEGO: small reusable pieces that update themselves when data changes." },
      recap: [
        "Components are reusable pieces of the screen; props pass data in.",
        "Changing state redraws the screen; useEffect talks to the outside world.",
        "Design four states for every screen: loading, empty, error and full.",
        "Check forms in the browser for speed and on the server for safety.",
        "Most shared \"state\" is server data: let a library like React Query manage it.",
        "React is a library you build around, Angular a full framework, Vue in between.",
        "Choose CSR, SSR, SSG or ISR per page; Next.js does all four.",
        "Apps reach people as native, cross-platform, web (PWA) or desktop builds.",
      ],
      quiz: [
        { q: "Data passed into a component from its parent is called…", options: ["State", "Hooks", "Effects", "Props"], why: "Props flow from parent to child; state lives inside the component." },
        { q: "When a component's state changes, React…", options: ["Reloads the whole page", "Redraws that component", "Clears localStorage", "Calls the server"], why: "React redraws only the parts that depend on that state." },
        { q: "Fetching data when a page opens belongs in…", options: ["useEffect (or a data library)", "The CSS file", "props", "A <form> tag"], why: "Effects run after render to sync with things outside React." },
        { q: "Which is a complete framework from Google, with routing and forms built in?", options: ["React", "Vue", "jQuery", "Angular"], why: "Angular decides most things for you; React leaves those choices to you." },
        { q: "On its own, React mainly handles…", options: ["The screen, built from components", "The database", "Server hosting", "Sending emails"], why: "React is a library for the user interface; you add routing and data tools yourself." },
        { q: "A blog post that rarely changes and must load fast is best as…", options: ["CSR", "useEffect", "SSG", "A bigger server"], why: "Static generation builds the HTML once, ahead of time." },
        { q: "One codebase for both the iPhone and the Android app is…", options: ["SwiftUI", "Jetpack Compose", "React Native or Flutter", "Electron"], why: "Cross-platform tools share one codebase; SwiftUI and Compose are native to one platform each." },
        { q: "A new user opens the orders page and has no orders. Show…", options: ["A blank page", "\"No orders yet. Add one.\"", "\"Error: undefined\"", "A spinner that never stops"], why: "An empty state explains why nothing is there and offers the next step." },
      ],
    },
    backend: {
      character: { name: "The Chef", says: "Orders come in through my window, I cook with the data, and I send back exactly what was asked for." },
      recap: [
        "An API lets programs talk; a CLI is for people; MCP is for AI assistants.",
        "Methods say what you want and status codes how it went; JSON carries the data.",
        "REST is the common style; good APIs use plain names, versions and pages.",
        "OpenAPI describes the API in one file, and types can be generated from it.",
        "Check every input on the server; Spring Boot and ASP.NET Core do the same jobs in Java and C#.",
        "Cache what is slow and read often, and let one request rebuild an expired copy; push slow work to a queue.",
        "RabbitMQ hands out jobs, Kafka keeps an event log, and webhooks call you back.",
        "Async helps code that waits; an idempotency key makes a repeat safe.",
        "Retry with backoff, set failing messages aside, set timeouts, and use durable workflows for long jobs.",
      ],
      quiz: [
        { q: "Which HTTP method should only read data?", options: ["POST", "GET", "DELETE", "PATCH"], why: "GET is for reading; it should never change anything." },
        { q: "Status code 404 means…", options: ["Server crashed", "Created", "Not found", "Not logged in"], why: "404 = the thing you asked for doesn't exist." },
        { q: "A CI settings file is usually written in…", options: ["CSV", "XML", "YAML", "Markdown"], why: "YAML is easy for people to read and edit, so config and CI files use it." },
        { q: "A file that lists every endpoint with its inputs and answers, and powers the /docs page, is…", options: ["An OpenAPI file", "A .env file", "package.json", "A README"], why: "OpenAPI describes the whole API, so tools can make docs, client code and tests from it." },
        { q: "Sending a welcome email after sign-up without slowing the response needs…", options: ["A bigger server", "A longer timeout", "Polling", "A background job or queue"], why: "The request finishes fast; a worker sends the email." },
        { q: "Billing, stock and reports must each read the same \"order paid\" event, even later. Use…", options: ["RabbitMQ", "Kafka", "A cron job", "A CSV file"], why: "Kafka keeps events for a chosen time, so many services can read them again." },
        { q: "A payment provider telling your server \"payment done\" uses a…", options: ["Webhook", "Cookie", "Log file", "Cron"], why: "Webhooks are one server calling another's URL when something happens." },
        { q: "Another service keeps hanging. To stop every request waiting on it, add…", options: ["A bigger database", "More logging", "More memory", "A timeout and a circuit breaker"], why: "The timeout limits each wait; the breaker stops calling the broken service for a while." },
      ],
    },
    auth: {
      character: { name: "The Gatekeeper", says: "I check who you are at the door, and which rooms you may enter once inside." },
      recap: [
        "Never store passwords: store a slow hash with a salt.",
        "Sessions are easy to cancel; JWTs need no server storage; short access tokens plus refresh tokens limit leaks.",
        "CORS lets a page call another site's API only if that API allows it.",
        "Roles (RBAC) cover most apps; row-level security lets the database hide other users' rows.",
        "MFA adds a second proof; OAuth and OpenID Connect power \"Sign in with Google\".",
        "A BaaS (Firebase, Supabase) gives sign-in and data ready-made.",
        "Cookie flags plus a CSRF token keep cookie sign-in safe; emailed codes can replace passwords.",
      ],
      quiz: [
        { q: "Which is safe for storing passwords?", options: ["MD5", "Plain text", "bcrypt or Argon2", "Base64"], why: "They are slow, salted hashes designed for passwords." },
        { q: "The easiest way to log a user out instantly everywhere is…", options: ["Server-side sessions", "Long-lived JWTs", "localStorage flags", "Bigger cookies"], why: "Deleting the server session ends it at once." },
        { q: "Your React app on port 5173 can't call your API on 8000. You likely need to set…", options: ["HTTPS", "CORS on the API", "A bigger server", "MFA"], why: "The browser blocks cross-origin calls unless the API allows them." },
        { q: "With row-level security, what stops user A reading user B's rows?", options: ["The browser", "The database itself", "The CSS", "The network"], why: "The rule lives in the database, so it holds even when the app forgets to check." },
        { q: "\"Sign in with Google\" is built on…", options: ["CORS", "CSRF", "RBAC", "OAuth 2.0 / OpenID Connect"], why: "OAuth gives permission; OpenID Connect adds who you are." },
      ],
    },
    databases: {
      character: { name: "The Librarian", says: "I remember everything your app knows, and I find it for you in milliseconds if you index it well." },
      recap: [
        "SQL for linked tables and correctness; NoSQL for flexible shapes or huge scale.",
        "JOIN links tables; GROUP BY gives one summary per group.",
        "Indexes speed up reads; migrations change the structure safely.",
        "Money as decimals or cents, time in UTC.",
        "ORMs save typing, but watch for N+1 queries.",
        "Store each fact once; constraints refuse impossible data.",
        "Transactions are all-or-nothing; a lock or a version number stops lost edits.",
        "Logic can live inside the database (PL/SQL); search engines find words fast, even misspelt.",
        "Pool connections, copy with replicas, split with shards; only one server may be the main one.",
        "Audit logs are only added to.",
      ],
      quiz: [
        { q: "To keep only customers whose total spend is above 5,000 after grouping, use…", options: ["WHERE", "ORDER BY", "HAVING", "LIMIT"], why: "WHERE filters rows before grouping; HAVING filters the groups afterwards." },
        { q: "Searches on users.email are slow. First try…", options: ["A bigger server", "Deleting old users", "An index on email", "NoSQL"], why: "An index lets the database jump straight to matching rows." },
        { q: "Adding a column to a live production table safely is done with…", options: ["A migration", "Editing rows by hand", "Restarting the server", "A new database"], why: "Migrations are versioned, repeatable structure changes." },
        { q: "Which type is right for prices?", options: ["float", "DECIMAL or whole cents", "text", "boolean"], why: "Floats round, so 0.1 + 0.2 is not exactly 0.3; decimals and cents are exact." },
        { q: "Loading 50 posts, then 1 query per post for its author, is the…", options: ["CAP problem", "Deadlock", "Cold start", "N+1 query problem"], why: "Load authors together with a join or eager loading." },
        { q: "Bank transfers need…", options: ["Eventual consistency", "ACID transactions", "No database", "A cache only"], why: "Money must never be half-moved." },
        { q: "Two admins save the same product. A version column that refuses the second save is…", options: ["Sharding", "An index", "A foreign key", "Optimistic locking"], why: "Each save checks the version it read; if it changed, someone else saved first." },
        { q: "A shop's search must still find \"iPhone\" when people type \"ipone\". Add…", options: ["A search engine such as Elasticsearch", "More RAM", "A stored procedure", "A second SQL table"], why: "Search engines build a word index and handle spelling mistakes and ranking." },
      ],
    },
    architecture: {
      character: { name: "The Architect", says: "Before the bricks, the blueprint. Good structure keeps a growing app from collapsing." },
      recap: [
        "A product has eight parts; a stack is one choice for each, and the ideas carry over.",
        "Layers keep routes, rules and data apart, and a tool in CI keeps them apart.",
        "Start as a modular monolith; split into services only when needed, and replace old systems piece by piece.",
        "Stateless servers scale out easily: more machines, not just a bigger one.",
        "Twelve-factor apps keep settings in env vars and treat logs as a stream.",
        "Events let parts react on their own; an outbox sends them safely, and a saga undoes earlier steps.",
        "DDD splits code by business area; CQRS splits reads from writes; event sourcing keeps every change.",
        "A gateway gives services one front door; a headless CMS serves content by API.",
        "Enterprise systems (ERP, EAM, FSM) run whole companies for decades.",
      ],
      quiz: [
        { q: "The ideas you learn in one stack…", options: ["Are useless elsewhere", "Work only in Python", "Expire every year", "Carry over to other stacks"], why: "Controllers, services, databases and caches look the same in every stack; only the names change." },
        { q: "In a layered app, routes should call…", options: ["The database directly", "Services, which call repositories", "The frontend", "Other routes"], why: "Each layer only talks to the one below." },
        { q: "A small team building a new product should usually start with…", options: ["A modular monolith", "50 microservices", "Serverless only", "No backend"], why: "It's simple to build and test, and can be split later." },
        { q: "Why do stateless servers scale easily?", options: ["They have no database", "They use less CSS", "Any server can handle any request", "They never crash"], why: "No user memory on the server means you can add copies freely." },
        { q: "Adding more servers behind a load balancer is…", options: ["Vertical scaling", "Sharding", "Horizontal scaling", "Caching"], why: "Scaling out: more machines instead of a bigger one." },
        { q: "\"Order paid\" triggers email, stock and analytics on their own. That's…", options: ["MVC", "A monolith", "Polling", "Event-driven architecture"], why: "One event, many independent listeners." },
        { q: "You save an order and must also announce \"order placed\", losing neither if the server crashes. Use…", options: ["Two separate requests", "The outbox pattern", "A bigger server", "An hourly cron job"], why: "The order and the message are saved in one transaction; a worker sends the message later." },
        { q: "A headless CMS…", options: ["Has no database", "Runs only on phones", "Lets editors write content that the site fetches by API", "Replaces Git"], why: "It stores and edits content but has no website of its own; your site asks for the content." },
        { q: "Software that runs finance, stock, staff and projects together is…", options: ["A CDN", "An ERP system", "A linter", "A load balancer"], why: "ERP means enterprise resource planning: one system for the whole company." },
        { q: "Payment worked, but the stock service then failed. A saga will…", options: ["Ignore it", "Restart every server", "Delete the database", "Refund the payment"], why: "Each step has an undo action, run when a later step fails." },
      ],
    },
    devops: {
      character: { name: "The Shipper", says: "Code on your laptop helps nobody. I package it, test it and ship it safely to the world." },
      recap: [
        "Containers share one machine; a Dockerfile packs the app so it runs the same everywhere.",
        "Put rarely changed Dockerfile steps first; Testcontainers give tests a real database.",
        "Build once and ship the same image through every stage.",
        "PaaS to start fast; AWS, Azure and Google Cloud sell the same ideas under different names.",
        "Use two zones, IAM roles with the least rights, and a secrets manager.",
        "Proxies, load balancers and CDNs sit in front of your app; databases stay in private networks.",
        "Files live in object storage behind short-lived signed links.",
        "Compose for one server, Kubernetes for many; probes restart and scale pods.",
        "Watch production with logs, metrics, traces, health checks and SLOs.",
        "Practise restores, agree RPO and RTO, and write blameless reviews.",
        "Release with canaries or flags, describe the cloud in code, and cap the costs.",
      ],
      quiz: [
        { q: "\"It works on my machine\" is mainly solved by…", options: ["More RAM", "Code comments", "A CDN", "Containers (Docker)"], why: "The container carries the same environment everywhere." },
        { q: "A web app only needs to read one storage bucket. It should get…", options: ["The root account's key", "A role allowed only that bucket", "An admin user", "A public bucket"], why: "A narrow IAM role limits the damage if the app is ever broken into." },
        { q: "Where should uploaded photos live, so replacing a server loses none?", options: ["The server's disk", "The Git repository", "Object storage such as S3", "A cookie"], why: "Object storage keeps files apart from servers, which can then come and go." },
        { q: "In Kubernetes, the smallest unit that runs your container is a…", options: ["Node", "Cluster", "Pod", "Service"], why: "A pod usually holds one container; nodes are the machines that run pods." },
        { q: "To see how long one slow request spent in each service, use…", options: ["Logs only", "Traces", "A CDN", "Docker Compose"], why: "A trace follows one request across every service." },
        { q: "\"99.9% of requests succeed\" is an example of…", options: ["A Dockerfile", "An SLO", "A health check", "A canary"], why: "A service level objective is a target; the 0.1% left over is the error budget." },
        { q: "When is a backup proven to work?", options: ["When the file exists", "When it is large", "When it is encrypted", "After you practise restoring it"], why: "Only a real restore shows that the backup is complete and that you know the steps." },
        { q: "\"We may lose at most 15 minutes of orders\" sets the…", options: ["RTO", "SLO", "TTL", "RPO"], why: "RPO is how much data you may lose; RTO is how long recovery may take." },
        { q: "Sending 5% of users to a new version first is a…", options: ["Canary release", "Blue-green swap", "Rollback", "Migration"], why: "A small group tries it first, like a canary in a mine." },
        { q: "A new feature can be switched off in seconds, with no release, using…", options: ["A feature flag", "A migration", "A CDN", "A backup"], why: "The code is already live; the flag decides who sees it." },
      ],
    },
    "system-design": {
      character: { name: "The City Planner", says: "One user is easy. A million at once? Let's plan roads, buses and bridges before the traffic arrives." },
      recap: [
        "Clarify needs, estimate, sketch, design the data, then discuss trade-offs.",
        "Rough numbers are enough: a day has about 86,400 seconds.",
        "Big systems fail in a few known ways; check your design against each.",
        "Caches, queues, WebSockets and transactions are your main building blocks.",
        "There's no single right answer, only explained choices.",
      ],
      quiz: [
        { q: "The first step in designing a system is to…", options: ["Draw microservices", "Clarify the requirements", "Pick a database", "Write code"], why: "You can't design well without knowing what is needed and at what scale." },
        { q: "1 million users × 10 requests a day is about how many per second?", options: ["≈120", "≈10", "≈10,000", "≈1 million"], why: "10 million ÷ 86,400 seconds ≈ 116." },
        { q: "A URL shortener gets far more reads than writes. The key trick is…", options: ["More writes", "WebSockets", "Bigger IDs", "Caching popular links"], why: "Popular links are served from memory, fast." },
        { q: "A service comes back, and thousands of clients retry in the same second. Add…", options: ["A bigger logo", "More retries", "Backoff with a random wait", "A longer URL"], why: "The random part (jitter) spreads the retries out over time." },
      ],
    },
  },
  topics: {
    // Frontend
    "semantic-html": {
      use: ["Every page you build", "A clickable <div> is not a button: keyboards and screen readers miss it"],
      labels: ["<header>", "<nav>", "<main>", "<footer>"],
    },
    "flex-grid": {
      example: "A navbar with a logo left and buttons right: Flexbox. A product gallery of 3×4 cards: Grid.",
      use: ["Flexbox for one row or column; Grid for rows and columns", "Nesting many flexboxes to fake a grid: use Grid instead"],
    },
    responsive: {
      use: ["Every site: most visitors are on phones", "Fixed widths in px make phones scroll sideways"],
      table: { head: ["Screen", "Width", "Cards per row"], rows: [["Phone", "< 768px", "1"], ["Tablet, laptop", "768px+", "2"]] },
    },
    "dom-events": {
      example: "Clicking \"Add to cart\" updates the little cart counter without reloading the page.",
      use: ["Making a page respond to clicks and typing", "Changing the page by hand gets messy in big apps; frameworks help"],
      labels: ["User clicks", "Event fires", "JavaScript runs", "Page updates"],
    },
    accessibility: {
      use: ["Every page, from day one", "Colour alone is not enough: add text or an icon too"],
      table: { head: ["Do this", "Because"], rows: [["Alt text on images", "Screen readers read it aloud"], ["Strong colour contrast", "Readable in sunlight and for low vision"], ["Labels on inputs", "Everyone knows what to type"], ["Visible focus", "Keyboard users see where they are"]] },
    },
    "browser-storage": {
      example: "Staying logged in: a cookie scripts can't read (HttpOnly). Dark mode choice: localStorage. Half-typed form: sessionStorage.",
      use: ["A cookie to stay logged in; localStorage for small settings", "Never keep login details in localStorage: any script on the page can read it"],
    },
    "web-performance": {
      example: "Compressing a 4 MB hero image to 200 KB can cut LCP from 5 seconds to under 2.",
      use: ["Before launch and after big changes; check in PageSpeed Insights", "Testing only on a fast laptop: real phones are much slower"],
    },

    // React
    "components-props": {
      example: "One ProductCard component shows every product: only the name, price and photo props change.",
      use: ["Any part of the screen that repeats", "One giant component for a whole page is hard to change: split it"],
      labels: ["App", "Header", "ProductList", "Logo", "Menu", "ProductCard", "ProductCard"],
    },
    "state-hooks": {
      example: "A like button: tap it, the count state goes up, React redraws the number.",
      use: ["Values that change while the user is on the page", "Changing state directly (count++) does not redraw: call setCount"],
      labels: ["User clicks", "setState", "React redraws", "Screen shows new value"],
    },
    "use-effect": {
      use: ["Timers, fetching data, the browser tab title", "Without the [] list it runs after every redraw, sometimes in a loop"],
      labels: ["Screen is drawn", "Effect runs", "Fetch data", "Set state"],
    },
    forms: {
      example: "A sign-up form shows \"Email looks wrong\" as you type, and the server still checks it again.",
      use: ["Every form", "Checking only in the browser: anyone can skip it and send bad data"],
      labels: ["User types", "Browser check", "Submit", "Server check", "Saved"],
    },
    "controlled-uncontrolled": {
      example: "A password strength meter needs controlled input; a simple search box can be uncontrolled.",
      use: ["Controlled for live checks as you type; uncontrolled for simple forms", "Controlled inputs on a huge form redraw on every key and can feel slow"],
    },
    "state-management": {
      example: "Logged-in user in Context, the shopping cart in Zustand, the product list in React Query.",
      use: ["When many far-apart components need the same data", "Adding a store library too early: start with props and Context"],
    },
    "spa-mpa": {
      example: "Gmail is a SPA; a government information site is often an MPA.",
      use: ["SPA for app-like dashboards; MPA for content sites and blogs", "A plain SPA can hide its content from search engines"],
    },
    "rendering-modes": {
      example: "Docs page: SSG. Product page with live stock: SSR or ISR. Admin dashboard behind a login: CSR.",
      use: ["Pick per page: SSG for docs, SSR for live data, CSR behind a login", "CSR on public pages: search engines may see an empty page"],
    },
    nextjs: {
      use: ["React sites that must show up in search and load fast", "Mixing server and browser code: a secret can end up in the browser"],
      labels: ["Routing", "Server rendering", "Image + font optimisation", "React"],
    },
    i18n: {
      use: ["Apps for more than one language", "Adding it late means hunting every text through the code"],
      table: { head: ["Key", "en", "si", "ta"], rows: [["home", "Home", "මුල් පිටුව", "முகப்பு"], ["buy", "Buy", "මිලදී ගන්න", "வாங்கு"]] },
    },

    // Backend
    "api-cli-mcp": {
      example: "Your app calls a weather API; you type git push in a CLI; an AI assistant reads your files through MCP.",
      use: ["API for app-to-app, CLI for people and scripts, MCP for AI tools", "Changing an API without warning breaks every app that calls it"],
    },
    "http-methods-status": {
      example: "POST /orders creates an order and answers 201 Created; GET /orders/999 answers 404 Not Found.",
      use: ["Every request your app sends or answers", "Answering 200 with an error inside hides failures: use the right code"],
      table: { head: ["Code", "Meaning"], rows: [["200", "OK"], ["201", "Created"], ["400", "Bad input"], ["401 / 403", "Not logged in / not allowed"], ["404", "Not found"], ["500", "Server error"]] },
    },
    "rest-graphql-grpc": {
      example: "A public shop API: REST. A mobile app that needs exact fields: GraphQL. Internal services: gRPC.",
      use: ["REST by default; GraphQL for data-hungry screens; gRPC between services", "One GraphQL request can ask for far too much: limit how deep it goes"],
    },
    "api-design": {
      example: "/api/v1/products?page=2 is page 2 of the list. Later a v2 can change things without breaking old phone apps.",
      use: ["Any API other people or apps will use", "Returning a whole table in one answer: always page long lists"],
      table: { head: ["Good", "Avoid"], rows: [["GET /products", "GET /getAllProducts"], ["POST /orders", "POST /createOrderNow"], ["/api/v1/...", "No versioning"]] },
    },
    validation: {
      use: ["Every endpoint, every field", "Checking the type but not the range: a quantity of -5 still gets in"],
      labels: ["Request arrives", "Check types and rules", "Reject: 400", "Accept: run logic"],
    },
    "sync-async": {
      example: "A page needs weather, news and prices from three services: async asks all three at once, about 1 s instead of 3 s.",
      use: ["Async when code waits a lot on the network or database", "One slow sync call inside async code blocks everything else"],
    },
    caching: {
      use: ["Data that is read often and changes rarely", "A stale copy shows old prices: set an expiry or clear it on change"],
      labels: ["Request", "In cache? Return fast", "Not in cache: ask database", "Save copy in cache"],
    },
    "file-uploads": {
      use: ["Profile photos, documents, attachments", "Trusting the name or type the browser sends: check the real content"],
      labels: ["User uploads", "Check type + size", "Rename + store", "Save path in database"],
    },
    "email-notifications": {
      use: ["Confirmations, password resets, alerts", "Emails land in spam unless your domain is set up to send them"],
    },
    "rate-limiting": {
      use: ["Login, sign-up, public APIs and costly features like AI calls", "Limiting only by IP: many users share one, and attackers switch"],
    },
    "message-queues": {
      use: ["Emails, reports, photo resizing: anything slower than a second", "A job may arrive twice: make each job safe to repeat"],
      labels: ["Server adds job", "Queue holds it", "Worker picks it up", "Job done"],
    },
    realtime: {
      example: "Chat: WebSockets. Live score updates: SSE. Payment confirmed by Stripe: webhook.",
      use: ["SSE for one-way updates, WebSockets for two-way, webhooks between servers", "Polling every second floods the server with empty answers"],
    },

    // Auth
    "password-storage": {
      example: "Even if your database leaks, attackers get hashes, not passwords, and slow hashes take ages to crack.",
      use: ["Every app with passwords", "Fast hashes like MD5 or plain SHA-256 are cracked in hours"],
      labels: ["Password", "Add salt", "Slow hash", "Store the hash"],
    },
    "sessions-jwt": {
      example: "A banking website uses sessions (instant logout); a mobile app talking to many APIs often uses JWTs.",
      use: ["Sessions for classic websites; JWTs for APIs and phone apps", "A JWT can't be cancelled early: keep its life short"],
    },
    "refresh-tokens": {
      use: ["JWT logins that keep users signed in for weeks", "A refresh token kept in localStorage can be stolen: use an HttpOnly cookie"],
      labels: ["Access token expires", "Send refresh token", "Get new access token", "Continue"],
    },
    cors: {
      use: ["Frontend and API on different domains or ports", "Allowing every site (*) is easy and unsafe: list the sites you trust"],
      labels: ["Page on site A", "Calls API on site B", "API says: A is allowed", "Browser lets it through"],
    },
    "rbac-abac": {
      example: "A library app with Member, Librarian and Admin roles (RBAC). \"Only the borrower may renew this loan\" (ABAC).",
      use: ["RBAC for most apps; ABAC for rules about owners, time or place", "Too many fine-grained roles become impossible to manage"],
    },
    mfa: {
      example: "Logging in to your bank sends a one-time code to your phone.",
      use: ["Admin, money and other sensitive accounts", "Text-message codes can be stolen: an app or security key is safer"],
    },
    "oauth-sso": {
      example: "\"Sign in with Google\" on a new app: you never type your Google password into that app.",
      use: ["Social login, and one company login across many tools", "Using plain OAuth to learn who someone is: that is OpenID Connect's job"],
      labels: ["Click Sign in with Google", "Google asks you", "App gets a code", "App gets your profile"],
    },

    // Databases
    "sql-nosql": {
      example: "A shop's orders and payments live in PostgreSQL; a chat app's billions of messages might live in Cassandra.",
      use: ["SQL by default: orders, money, users", "Picking NoSQL to skip planning: the mess shows up later"],
    },
    "sql-joins": {
      example: "Show each order with the customer's name: join orders to users on user_id.",
      use: ["Combining related tables in one answer", "A JOIN with the wrong ON condition multiplies the rows"],
      table: { head: ["order", "user_id", "→ name", "total"], rows: [["#101", "7", "Nimal", "2,400"], ["#102", "3", "Fathima", "980"]] },
    },
    indexes: {
      example: "Searching 5 million orders by customer goes from 4 seconds to 5 milliseconds with one index.",
      use: ["Columns you filter, sort or join on", "Don't index everything: writes get slower"],
      labels: ["Query", "Index lookup", "Exact row"],
    },
    migrations: {
      example: "Adding a phone column: the migration runs on your laptop, in CI and in production the same way.",
      use: ["Every structure change", "Editing a migration that already ran elsewhere: add a new one instead"],
      labels: ["Change model", "Generate migration", "Review", "Apply everywhere"],
    },
    "orm-raw-sql": {
      example: "Use SQLAlchemy for everyday create, read, update and delete; write raw SQL for one complicated monthly report.",
      use: ["ORM for everyday queries; raw SQL for heavy reports", "Gluing user text into raw SQL is unsafe: pass values separately"],
    },
    normalization: {
      example: "Store a customer's address once in customers, not copied into every order row.",
      use: ["Normalise by default; copy data on purpose for busy dashboards", "Copied facts drift apart unless one place updates every copy"],
    },
    "acid-base": {
      example: "Moving Rs. 5,000: subtract from A and add to B happen together, or not at all.",
      use: ["ACID for money, stock and bookings; BASE for likes and views", "A long-running transaction keeps others waiting: keep it short"],
    },
    "n-plus-one": {
      use: ["Lists that show related data", "Hard to see in small tests: count the queries on a page with real data"],
      table: { head: ["Approach", "Queries for 50 posts"], rows: [["One query per author", "51"], ["Join / eager load", "1"]] },
    },
    "nosql-types": {
      example: "MongoDB for product catalogs, Redis for fast lookups, Neo4j for \"friends of friends\".",
      use: ["Pick the kind that matches your data's shape", "Picking by hype: most apps are fine with one SQL database"],
    },
    "connection-pooling": {
      example: "Without a pool, 500 users at once can open 500 connections and crash PostgreSQL.",
      use: ["Every production backend", "Too big a pool still swamps the database: size it to what it can take"],
    },
    "replication-sharding": {
      example: "Copies (read replicas) serve the busy product pages; sharding splits users by country when one server is full.",
      use: ["Replication first; sharding only at very large scale", "A copy may lag a second behind: don't read a fresh write back from it"],
    },
    cap: {
      example: "A bank picks consistency (stop if unsure); a social feed picks availability (show slightly old posts).",
      use: ["Databases spread over several servers", "\"Pick two of three\" is wrong: when the network breaks, pick one of two"],
    },

    // Architecture
    "monolith-microservices": {
      example: "Netflix runs hundreds of microservices; most startups do great with one well-organised app.",
      use: ["A modular monolith for most projects; microservices for big teams with very different needs", "Splitting too early: network calls and many deploys, with no gain"],
    },
    layered: {
      example: "A FastAPI app: routes read the request, services hold the rules, repositories talk to the database.",
      use: ["Any app bigger than a few files", "Business rules leaking into routes get copied and drift apart"],
      labels: ["Routes (API)", "Services (rules)", "Repositories (data)", "Database"],
    },
    "stateless-stateful": {
      example: "A REST API with JWTs is stateless; a multiplayer game server holding the match is stateful.",
      use: ["Stateless by default; stateful only when you must, like live games", "Sign-ins kept in one server's memory: a second server won't know you"],
    },
    "event-driven": {
      example: "When an order is paid, the email, stock and analytics services each react alone, so a slow email never delays the stock.",
      use: ["Many reactions to one action, with services kept independent", "Harder to follow: one event can set off a chain nobody sees in one place"],
      labels: ["Order paid", "Event bus", "Email, stock and analytics react"],
    },
    "api-gateway": {
      example: "The mobile app talks to one gateway; it routes to the users, orders and payments services.",
      use: ["Several backend services behind one address", "One gateway for everything can become a slow single point of failure"],
      labels: ["App", "API gateway", "Users / Orders / Payments"],
    },
    "twelve-factor": {
      example: "The same Docker image runs in staging and production; only the environment variables differ.",
      use: ["Apps that run in the cloud or in containers", "Settings hard-coded per server: each new environment needs a code change"],
      table: { head: ["Factor", "In practice"], rows: [["Config", "Settings in env vars"], ["Processes", "Stateless, disposable"], ["Logs", "Print them; the host collects"], ["Dev/prod parity", "Same stack everywhere"]] },
    },

    // DevOps
    environments: {
      example: "You test a new checkout on staging with fake cards before real customers ever see it.",
      use: ["Every real project", "Never test risky changes on production"],
      labels: ["Development", "Staging", "Production"],
    },
    "containers-vms": {
      example: "Your app, its database and a web server each run in a container on one cloud VM.",
      use: ["Containers to package apps; VMs for whole machines and strong isolation", "A container is not a full security wall: don't run untrusted code in one"],
      labels: ["Your app containers", "Docker", "Operating system", "Server hardware"],
    },
    dockerfile: {
      use: ["Every app you deploy, and the same setup for every teammate", "Baking passwords into the image: anyone with the image can read them"],
      labels: ["Dockerfile", "docker build → image", "docker run → container"],
    },
    "ci-cd": {
      example: "Push to main → a CI tool runs 800 tests → if all pass, the new version goes live by itself.",
      use: ["Every project, even solo ones", "Slow or flaky checks get ignored; keep them fast and reliable"],
      labels: ["Push code", "Check + test", "Build", "Deploy"],
    },
    "cloud-models": {
      example: "A Next.js site on Vercel is PaaS; renting a bare cloud server and installing everything yourself is IaaS.",
      use: ["PaaS to launch fast; IaaS when you need full control", "Serverless bills grow with every call: a bot or a loop can cost a lot"],
      table: { head: ["Model", "You manage"], rows: [["IaaS", "OS and up"], ["PaaS", "Just your code"], ["SaaS", "Nothing"], ["Serverless", "Functions"]] },
    },
    "proxy-load-balancer": {
      example: "A proxy handles HTTPS and sends /api to the backend, the rest to the frontend; a balancer shares traffic over three copies.",
      use: ["A proxy in front of every live app; a balancer once you run 2+ copies", "A balancer that never checks its copies keeps sending users to a dead one"],
      labels: ["Visitor", "Proxy / load balancer", "App copy 1 / 2 / 3"],
    },
    cdn: {
      example: "Images for Sri Lankan visitors come from a server in Singapore instead of the USA.",
      use: ["Images, videos, JS and CSS for users far away", "An old cached file shows after a release: give changed files new names"],
    },
    "compose-kubernetes": {
      example: "A backend, frontend and database all start with one docker compose up command.",
      use: ["Compose for one server; Kubernetes for many", "Kubernetes for a small app: lots of work for little gain"],
    },
    observability: {
      example: "Metrics show error rate jumping at 2 pm; logs show the error; a trace shows it came from the payment service.",
      use: ["Every live app", "Logs with no alerts: nobody looks until users complain"],
    },
    "deploy-strategies": {
      example: "A canary sends 5% of traffic to v2; error rate looks fine, so it rolls out to 100%.",
      use: ["Blue-green for an instant switch back; canary for risky changes", "Database changes must work with old and new code during the switch"],
    },
    iac: {
      example: "One Terraform file rebuilds your whole cloud setup in a new region in minutes. Run it twice: nothing changes the second time.",
      use: ["Cloud setups you'll rebuild, copy or review", "Clicking changes in the cloud console: the files stop matching reality"],
    },

    // System design
    scaling: {
      example: "A ticket site before a big concert: add more servers for the rush, remove them afterwards.",
      use: ["A bigger machine first; more machines for big or spiky traffic", "More servers do nothing when the database is the slow part"],
    },
    "design-steps": {
      use: ["Planning any new project or a big new feature", "Drawing boxes before asking questions: you design the wrong thing"],
      labels: ["Requirements", "Estimate scale", "High-level boxes", "Data model", "Deep dive + trade-offs"],
    },
    estimation: {
      use: ["Sizing servers and storage before you build", "Chasing exact numbers: round hard; the rough size is what matters"],
      table: { head: ["Item", "Rough number"], rows: [["Seconds in a day", "≈ 86,400"], ["1 photo", "≈ 2 MB"], ["1M users × 10 req/day", "≈ 120 req/s"]] },
    },
    "design-url-shortener": {
      use: ["Practising designs with far more reads than writes", "Codes in order (1, 2, 3) let anyone guess every link: make them random"],
      labels: ["Long URL", "Make short code", "Store code → URL", "Redirect visitors"],
    },
    "design-chat": {
      use: ["Messaging, support chat and live comments", "Servers restart and phones lose signal: plan for reconnecting"],
      labels: ["Sender", "WebSocket server", "Queue + store", "Receiver"],
    },
    "design-marketplace": {
      use: ["Shops, booking and delivery apps", "Holding stock with no time limit blocks other buyers: release it after a few minutes"],
      labels: ["Browse + search", "Cart", "Checkout (lock stock)", "Pay", "Order"],
    },
  },
};
