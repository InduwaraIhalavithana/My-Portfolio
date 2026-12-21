import type { TrackExtras, TrackText } from "../types";

// The "Lessons from real projects" deck, plus the slides added to older decks in December 2026.
export const lessonsText: TrackText = {
  sections: {
    lessons: { title: "Lessons from real projects", intro: "Mistakes that really happened while building real products, and the habit that prevents each one." },
  },
  topics: {
    // Lessons deck
    "tests-vs-product": {
      title: "Passing tests ≠ a working product",
      line: "Tests only check what someone thought to test. Use the product yourself before you call it done.",
      analogy: "Every part of a new car passed inspection, but nobody took it for a drive.",
      example: "All 168 API tests pass, yet changing the language resets dark mode and the page scrolls sideways on phones. No test looked there.",
      use: ["Before saying “done”","After every large change"],
      labels: ["Tests pass","Open the real app","Walk through each role","Done"],
    },
    "checks-can-fail": {
      title: "A check must be able to fail",
      line: "A check that can never fail tells you nothing. Break something on purpose and make sure the check notices.",
      analogy: "Press the test button on a smoke alarm. Silence could mean no smoke, or a dead battery.",
      example: "A test looks for sideways scrolling, but the CSS hides all overflow, so the test passes even when text is cut off.",
      use: ["Every new test or CI step","When a result looks too good"],
      labels: ["Write the check","Break it on purpose","See it fail","Fix it and trust it"],
    },
    "test-like-users": {
      title: "Test the way people use it",
      line: "Use real devices, real sizes, every language and both themes. Most bugs hide where the developer never looks.",
      analogy: "A chef tastes the dish at the customer's table, not only in the kitchen.",
      example: "A start script works from the developer's terminal, but fails when the owner double-clicks it. Only a real double-click shows the problem.",
      use: ["Final checks of any feature","Anything with a screen"],
      table: {head: ["Check","Why"], rows: [["Phone width","Text gets cut off"],["Every language","Words get longer"],["Light and dark","Colours clash"],["Two user roles","Permissions break"]]},
    },
    "one-sentence-purpose": {
      title: "Purpose in one sentence",
      line: "Before designing, write what the product is for in one sentence and get the owner to agree.",
      analogy: "Agree on the destination before arguing about the road.",
      example: "A team builds a site about reducing food waste, but the owner wanted to fight hunger. The home page, wording and categories must all change at the end.",
      use: ["The first day of any project","When the team disagrees about features"],
    },
    "mockup-vs-product": {
      title: "An approved mock-up ≠ an approved product",
      line: "People judge a design only when they can use it. Show real, clickable pages early and ask how they feel.",
      analogy: "You like a shirt in the photo, then try it on and change your mind.",
      example: "The client approves the drawings, then rejects the finished site: too plain and too much text. Two real pages in week one would have shown it.",
      use: ["Any visual work for someone else","Before building many pages"],
      labels: ["Sketch","Two real pages","Honest feedback","Build the rest"],
    },
    "findable-features": {
      title: "A feature nobody can find does not exist",
      line: "Building it is half the work. Give it a clear name and one fixed, visible place.",
      analogy: "A fire extinguisher locked in a cupboard with no sign.",
      example: "The app has guides on many pages, but the owner asks where they are: the button moves from page to page and never says “Help”.",
      use: ["Help, search, settings and export buttons","Any feature people rarely use"],
    },
    "parity-completeness": {
      title: "Parity ≠ completeness",
      line: "Copying everything the old version had also copies its gaps. Make a table of pages and roles, then look for empty cells.",
      analogy: "Photocopying a form with missing fields gives you a perfect copy with missing fields.",
      example: "The rewrite keeps every old help guide, so the check passes. But visitors who are not signed in never had one, and still don't.",
      use: ["Rewrites and migrations","Reviewing a finished feature"],
      table: {head: ["Help guide?","Visitor","Member","Admin"], rows: [["Home","✗","✓","✓"],["Search","✗","✓","✗"]]},
    },
    "longest-language": {
      title: "The longest language decides the layout",
      line: "Words grow when translated. Design buttons, menus and cards for the longest language, not only for English.",
      analogy: "Build the doorway for the tallest person in the house.",
      example: "A menu fits in English at 1280 px, but in Tamil the account button is pushed off the screen.",
      use: ["Apps in more than one language","Menus, buttons, tabs and cards"],
    },
    "translation-feature": {
      title: "Translation is a feature",
      line: "Agree on a word list first, translate meaning instead of words, and read every string beside the original.",
      analogy: "An interpreter who carries your meaning, not a dictionary read aloud.",
      example: "“Event” is translated as “festival” in dozens of places. With an agreed word list, the mistake is caught once, at the start.",
      use: ["Every multilingual product","Help text, emails and error messages"],
      labels: ["Agree on words","Translate meaning","Read side by side","Check on screen"],
    },
    "prove-database": {
      title: "Prove which database is connected",
      line: "Before anything that writes or deletes, print the database name and check it. Never trust the setting alone.",
      analogy: "A surgeon confirms the patient's name before the operation, even with the file in hand.",
      example: "You point the app at a test database, but the .env file overrides it, so the demo rows land in the real one.",
      use: ["Seeding, migrating or deleting data","Working with several environments"],
    },
    "merge-not-deploy": {
      title: "A merge is not a deployment",
      line: "Code on the main branch may not be running yet. Open the live site and look at the new feature itself.",
      analogy: "Posting a letter is not the same as the letter arriving.",
      example: "The pull request is merged and the site answers 200 OK, but the server still runs last week's container.",
      use: ["Every release","When a fix “didn't work” online"],
      labels: ["Merge","Build","Deploy","See it live"],
    },
    "one-yes-one-action": {
      title: "A yes covers one action",
      line: "Permission for one step is not permission for the next. Ask before you push, delete or touch real data.",
      analogy: "Being lent a car for today is not permission to take it tomorrow.",
      example: "You are asked to check the admin accounts. You find one missing and create it. Helpful, but nobody asked: report it and ask first.",
      use: ["Pushing, merging, deploying and deleting","Working with AI assistants or in a team"],
    },

    // Added to: frontend
    "design-tokens": {
      title: "Design tokens",
      line: "Named values for colours, spacing and sizes, kept in one place and used everywhere.",
      analogy: "A paint shop's colour code: every wall ordered with that code matches.",
      example: "Dark mode changes 20 token values in one file; the 60 components that use them update by themselves.",
      use: ["Any site with more than a few pages","Light and dark themes"],
    },

    // Added to: react
    "server-driven-ui": {
      title: "Server-driven pages (HTMX)",
      line: "The server sends small pieces of ready HTML and the page swaps them in, with very little JavaScript.",
      analogy: "A waiter replaces one plate on your table instead of setting the whole table again.",
      example: "Changing a filter on a list asks the server for the new rows only, and they appear without reloading the page.",
      compare: ["React, Vue: JSON from an API, screens built in the browser. Best for rich, app-like screens.","HTMX, Django templates: HTML from the server. Less code; great for forms, lists and content."],
      use: ["Forms, lists and dashboards with a Python backend","Small teams that want one codebase"],
    },
    "pwa-offline": {
      title: "PWA & offline support",
      line: "A web app that can be installed like a phone app and still shows something useful without internet.",
      analogy: "A shop that leaves a notice and a catalogue at the door when it is closed.",
      example: "A service worker keeps the styles, icons and an offline page in a cache. When the signal drops, people see that page instead of a browser error.",
      use: ["Users with slow or broken connections","Phone-first apps that don't need an app store"],
      labels: ["Page asks for a file","Service worker","Online: from the network","Offline: from the cache"],
    },

    // Added to: backend
    idempotency: {
      title: "Idempotency",
      line: "Doing the same request twice has the same effect as doing it once.",
      analogy: "Pressing a lift button five times still calls one lift.",
      example: "A user double-taps “Request”. Both calls carry the same key; the server creates one request and returns it both times. No key? Set a value instead of adding to it, or let a unique rule refuse the copy (upsert, “insert if not exists”).",
      use: ["Payments, orders and sign-ups","Anything that may be retried"],
      labels: ["Request with a key","Key seen before?","No: do the work","Yes: return the first result"],
    },
    "retries-backoff": {
      title: "Retries with backoff",
      line: "When something outside fails, try again later, waiting longer each time, and stop after a limit.",
      analogy: "A busy phone line: you call again after one minute, then five, then twenty.",
      example: "The mail server is down for ten minutes. The job retries after 30 s, 60 s, 2 min and so on, and the email still arrives.",
      use: ["Emails, payments and other outside services","Only for actions that are safe to repeat"],
      table: {head: ["Try","Wait before it"], rows: [["1","0 s"],["2","30 s"],["3","60 s"],["4","2 min"]]},
    },
    "scheduled-jobs": {
      title: "Scheduled jobs",
      line: "Work that runs by the clock, with no user clicking anything.",
      analogy: "A sprinkler on a timer waters the garden whether or not you are home.",
      example: "Every 5 minutes a job closes food offers that passed their time and gives unclaimed stock back.",
      use: ["Reminders, expiry, reports and clean-up","Make each job safe to run twice"],
      labels: ["Clock","Scheduler","Queue","Worker runs the job"],
    },
    "generated-types": {
      title: "Generated API types",
      line: "The frontend's types are generated from the API's schema, so a mismatch fails the build instead of the user.",
      analogy: "Cutting a key from the lock itself instead of drawing it from memory.",
      example: "The backend renames fullName to name. CI regenerates the types and the frontend build fails within minutes, long before release.",
      use: ["A frontend and backend in different languages","Teams that change the API often"],
      labels: ["API schema","Generate types","Frontend uses them","CI checks they match"],
    },
    "graphql-dataloader": {
      title: "GraphQL DataLoader",
      line: "Collects many small lookups made during one request and turns them into one database query.",
      analogy: "Collect everyone's order at the office and go to the shop once.",
      example: "A page lists 50 talks with their speakers. Without a loader: 51 queries. With one: 2.",
      use: ["GraphQL fields that load related data","Fixing N+1 queries"],
      labels: ["50 fields ask","Loader collects the ids","One query","Results handed back"],
    },

    // Added to: databases
    "check-constraints": {
      title: "Database constraints",
      line: "Rules stored in the database itself, so no bug in any program can save impossible data.",
      analogy: "A height bar at a car park: too-tall vans cannot enter, whoever is driving.",
      example: "A bug tries to set the stock to −2. The database refuses and the transaction is rolled back.",
      use: ["Stock, prices, dates and unique emails","The last line of defence behind validation"],
    },
    overselling: {
      title: "Preventing overselling",
      line: "When many people want the last item, check and reduce the stock in one unbreakable step.",
      analogy: "One ticket seller with one roll of tickets cannot sell the same seat twice.",
      example: "Ten people press Book for the last seat at the same moment. One succeeds and nine see “sold out”.",
      compare: ["Lock the row, check, update, release. Others wait their turn.","One command: reduce the stock only if enough is left. No waiting lock in your code."],
      use: ["Seats, stock, coupons and bookings","Any limited number that people share"],
    },
    geospatial: {
      title: "Geospatial data",
      line: "Storing places as points on the Earth so the database can answer “what is near me?”.",
      analogy: "Pins on a map and a compass for drawing circles around you.",
      example: "Show food offers within 5 km, nearest first, using a spatial index instead of measuring every row.",
      use: ["Delivery, maps and “near me” search","Checking whether a place is inside an area"],
    },
    "time-series": {
      title: "Time-series data",
      line: "Measurements with a time on each one: mostly added, rarely changed, and read in ranges.",
      analogy: "A patient's temperature chart: a new reading every hour, and the old ones never change.",
      example: "Every check-in at a conference is stored with its time, so a chart can show arrivals per minute at each door.",
      use: ["Sensors, metrics, prices and check-ins","Charts over time"],
      table: {head: ["Time","Door","Arrivals"], rows: [["09:00","A","12"],["09:01","A","18"],["09:01","B","7"]]},
    },

    // Added to: auth
    "cookie-sessions-csrf": {
      title: "Cookie sessions done safely",
      line: "Keep the sign-in in a cookie scripts cannot read, sent only over HTTPS, and protect every change with a CSRF token.",
      analogy: "A wristband that opens the door, plus a secret word you must say before ordering.",
      example: "A bad site makes the browser post a form to your app. The cookie may go along, but the token is missing, so the server refuses.",
      use: ["Websites with their own backend","When sign-out must work at once"],
      table: {head: ["Setting","Protects against"], rows: [["HttpOnly","Scripts stealing the cookie"],["Secure","Sending it without HTTPS"],["SameSite","Most cross-site requests"],["CSRF token","Forged forms"]]},
    },
    "email-codes": {
      title: "Sign-in with emailed codes",
      line: "Instead of a password, the user types a short code sent to their email. It works once and expires in minutes.",
      analogy: "A delivery PIN: only the person holding the phone can collect the parcel.",
      example: "The user enters their email, gets 482 913, types it and is signed in. After five wrong tries the code stops working.",
      use: ["Apps people open rarely and forget passwords for","Limit tries and store only a hash of the code"],
      labels: ["Enter email","Code sent","Type the code","Signed in"],
    },

    // Added to: security
    csp: {
      title: "Content Security Policy (CSP)",
      line: "A header that tells the browser which scripts, styles and images it may load. Everything else is blocked.",
      analogy: "A guest list at the door: if your name is not on it, you do not get in.",
      example: "An attacker manages to inject a script. It is not on the list, so the browser refuses to run it.",
      use: ["Every production site, as a second wall against XSS","Start in report-only mode, then enforce it"],
    },
    "static-dynamic-scanning": {
      title: "Static vs dynamic scanning",
      line: "Two ways for a machine to look for security holes: reading the code, or attacking the running app.",
      analogy: "Static: checking the house plans. Dynamic: trying every door and window.",
      example: "CodeQL finds user input reaching a query; ZAP finds that a security header is missing on the running site.",
      compare: ["Reads the source without running it. Early, and points to the exact line. CodeQL, Bandit.","Attacks the running app from outside, like a visitor. Finds wrong settings too. OWASP ZAP."],
      use: ["Both, automatically in CI","Scan only systems you own or may test"],
    },

    // Added to: testing
    "property-race-tests": {
      title: "Property-based & race tests",
      line: "Let the computer invent hundreds of inputs, or fire requests at the same moment, to find cases you would never think of.",
      analogy: "A toy tester who pulls, drops and bites in every possible way, not only as the manual says.",
      example: "Rule: the stock is never below zero. The tool tries random orders of actions, finds one that breaks it, and shows the shortest version.",
      compare: ["Many random inputs, one rule that must always hold. Hypothesis.","The same action many times at once; only the right number may succeed."],
      use: ["Money, stock and scheduling logic","After fixing a race condition"],
    },
    "quality-gates": {
      title: "Accessibility & performance gates",
      line: "CI fails when a page becomes harder to use or slower than an agreed limit, so quality cannot slip quietly.",
      analogy: "A weighing scale at the airport gate: over the limit, and the bag does not fly.",
      example: "A new colour makes text hard to read. axe fails the pull request in every language and theme before anyone merges it.",
      use: ["Public sites and student projects alike","Set the limit at today's level, then raise it"],
      labels: ["Pull request","axe + Lighthouse","Below the limit: stop","OK: merge"],
    },

    // Added to: architecture
    "enforced-boundaries": {
      title: "Boundaries enforced in CI",
      line: "Write down which part of the code may use which, and let a tool fail the build when someone crosses the line.",
      analogy: "A fence keeps cattle out of the road better than a sign does.",
      example: "Rule: the web layer may not import the database layer. A shortcut written at midnight fails CI in the morning.",
      use: ["Modular monoliths and layered apps","Large rewrites"],
      labels: ["Web / API","Services","Repositories","Database"],
    },
    "sync-async-servers": {
      title: "Sync vs async servers",
      line: "How a server runs many requests at once: several worker processes, or one process that switches while it waits.",
      analogy: "Sync: ten cooks with one pan each. Async: one waiter serving twenty tables while the food cooks.",
      example: "Building pages is processor work, so more processes served pages several times faster; live connections stayed on an async server.",
      compare: ["gunicorn (WSGI): several processes. Great for pages and processor work.","uvicorn (ASGI): one process handles many waiting connections. Great for WebSockets, SSE and slow APIs."],
      use: ["Choosing how to deploy a Python backend","Measure before you change it"],
    },

    // Added to: sdlc
    "safe-data-migration": {
      title: "Moving real data safely",
      line: "Back up, rehearse on a copy, do a dry run that changes nothing, then move the data and compare the counts.",
      analogy: "Moving house: list every box, practise the route, and count the boxes at the other end.",
      example: "The import script prints “would create 2 users, 0 changes made”. Only after that looks right does someone run it for real.",
      use: ["Rewrites and new databases","Any script that changes many rows"],
      labels: ["Back up","Rehearse on a copy","Dry run","Move and compare"],
    },
  },
};

export const lessonsExtras: TrackExtras = {
  sections: {
    lessons: {
      character: {name: "The Veteran", says: "I've made these mistakes so you don't have to. Each one cost real hours; each lesson takes a minute."},
      recap: [
        "Green tests are the start of checking, not the end. Use the product as people will.",
        "Agree on the purpose first; show real pages early.",
        "Design for the longest language and make every feature easy to find.",
        "Prove the database, see the release live, and ask before each risky step.",
      ],
      quiz: [
        {q: "How do you know a new automated check really works?", options: ["It is green","It runs fast","You broke something on purpose and it failed","It has many lines"], why: "A check that cannot fail proves nothing."},
        {q: "Your pull request is merged. How do you know users have the feature?", options: ["Open the live site and use it","The merge button is purple","The tests passed","The site answers 200"], why: "Merging, building and deploying are separate steps. Only the live feature proves all three."},
        {q: "You are about to load demo data. What comes first?", options: ["Run it quickly","Trust the .env file","Delete the old rows","Print and check the database name"], why: "Settings can be overridden; the connected database cannot lie about its name."},
        {q: "Which language should a menu's width be tested in?", options: ["Only English","Every language, especially the longest","The shortest one","The team's favourite"], why: "If the longest words fit, the shorter ones do too."},
      ],
    },
  },
  topics: {},
};
