import type { TrackText } from "../types";

// Slides added to older decks in December 2026.
export const lessonsText: TrackText = {
  sections: {},
  topics: {
    // Added to: frontend
    "design-tokens": {
      title: "Design tokens",
      line: "Named values for colours, spacing and sizes, kept in one place and used everywhere.",
      analogy: "A paint shop's colour code: every wall ordered with that code matches.",
      example: "Dark mode changes 20 colour values in one file, and every button, card and menu updates by itself.",
      use: ["Any site with several pages, or light and dark themes","A colour typed straight into one page will not follow the theme"],
    },

    // Added to: react
    "server-driven-ui": {
      title: "Server-driven pages (HTMX)",
      line: "The server sends small pieces of ready HTML and the page swaps them in, with very little JavaScript.",
      analogy: "A waiter replaces one plate on your table instead of setting the whole table again.",
      example: "Changing a filter on a list asks the server for the new rows only, and they appear without reloading the page.",
      compare: ["React, Vue: the browser gets raw data and builds the screen. Best for rich, app-like screens.","HTMX, Django templates: HTML from the server. Less code; great for forms, lists and content."],
      use: ["Forms, lists and dashboards on a server that already makes HTML","Very interactive screens, like drag and drop, get awkward"],
    },
    "pwa-offline": {
      title: "PWA & offline support",
      line: "A web app that can be installed like a phone app and still shows something useful without internet.",
      analogy: "A shop that leaves a notice and a catalogue at the door when it is closed.",
      example: "A service worker (a script the browser runs in the background) saves an offline page. With no signal, people see it, not an error.",
      use: ["Users with slow or broken connections","An old saved copy can hide a new release: plan how it updates"],
      labels: ["Page asks for a file","Service worker","Online: from the network","Offline: from the saved copy"],
    },

    // Added to: backend
    idempotency: {
      title: "Idempotency",
      line: "Doing the same request twice has the same effect as doing it once.",
      analogy: "Pressing a lift button five times still calls one lift.",
      example: "A user double-taps “Pay”. Both calls carry the same key, so the server charges once and returns the same result twice.",
      use: ["Payments, orders and sign-ups","Without a key, adding 1 twice counts twice; setting a value is safe"],
      labels: ["Request with a key","Key seen before?","No: do the work","Yes: return the first result"],
    },
    "retries-backoff": {
      title: "Retries with backoff",
      line: "When something outside fails, try again later, waiting longer each time, and stop after a limit.",
      analogy: "A busy phone line: you call again after one minute, then five, then twenty.",
      example: "The mail server is down for ten minutes. The job retries after 30 s, 60 s, 2 min, and the email still arrives.",
      use: ["Emails, payments and other outside services","Set a limit, and add a random extra wait (jitter), or everyone retries at the same second"],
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
      line: "The frontend's types are made from the API's description (its schema), so a mismatch fails the build, not the user.",
      analogy: "Cutting a key from the lock itself instead of drawing it from memory.",
      example: "The backend renames fullName to name. CI regenerates the types and the frontend build fails within minutes, long before release.",
      use: ["A frontend and backend in different languages, or an API that changes often","Forgetting to regenerate in CI: the types go stale without warning"],
      labels: ["API schema","Generate types","Frontend uses them","CI checks they match"],
    },
    "graphql-dataloader": {
      title: "GraphQL DataLoader",
      line: "Collects many small lookups made during one request and turns them into one database query.",
      analogy: "Collect everyone's order at the office and go to the shop once.",
      example: "A page lists 50 talks with their speakers. Without a loader: 51 queries. With one: 2.",
      use: ["GraphQL fields that load related data","A loader shared between requests can leak one user's data to another"],
      labels: ["50 fields ask","Loader collects the ids","One query","Results handed back"],
    },

    // Added to: databases
    "check-constraints": {
      title: "Database constraints",
      line: "Rules stored in the database itself, so no bug in any program can save impossible data.",
      analogy: "A height bar at a car park: too-tall vans cannot enter, whoever is driving.",
      example: "A bug tries to set the stock to −2. The database refuses the change, whichever program sent it.",
      use: ["Stock, prices, dates and unique emails","A last line of defence: still check input in the app"],
    },
    overselling: {
      title: "Preventing overselling",
      line: "When many people want the last item, check and reduce the stock in one unbreakable step.",
      analogy: "One ticket seller with one roll of tickets cannot sell the same seat twice.",
      example: "Ten people press Book for the last seat at the same moment. One succeeds and nine see “sold out”.",
      compare: ["Lock the row, check, update, release. Others wait their turn.","One command: reduce the stock only if enough is left. No waiting lock in your code."],
      use: ["Seats, stock, coupons: any limited number people share","Read, check, then write in three steps: two buyers can both pass"],
    },
    geospatial: {
      title: "Geospatial data",
      line: "Storing places as points on the Earth so the database can answer “what is near me?”.",
      analogy: "Pins on a map and a compass for drawing circles around you.",
      example: "Show food offers within 5 km, nearest first, using a spatial index instead of measuring every row.",
      use: ["Delivery, maps, “near me” search and “inside this area?”","Mixing up latitude and longitude puts the shop in the sea"],
    },
    "time-series": {
      title: "Time-series data",
      line: "Measurements with a time on each one: mostly added, rarely changed, and read in ranges.",
      analogy: "A patient's temperature chart: a new reading every hour, and the old ones never change.",
      example: "Every check-in at a conference is stored with its time, so a chart can show arrivals per minute at each door.",
      use: ["Sensors, prices, check-ins and charts over time","Keeping every raw reading forever: roll old data into hourly totals"],
      table: {head: ["Time","Door","Arrivals"], rows: [["09:00","A","12"],["09:01","A","18"],["09:01","B","7"]]},
    },

    // Added to: auth
    "cookie-sessions-csrf": {
      title: "Cookie sessions done safely",
      line: "Set three cookie flags (HttpOnly, Secure, SameSite), and add a CSRF token to every change.",
      analogy: "A wristband that opens the door, plus a secret word you must say before ordering.",
      example: "Set-Cookie: sid=…; HttpOnly; Secure; SameSite=Lax. Scripts can't read it, it never travels without HTTPS, and other sites mostly can't send it.",
      use: ["Websites that keep the sign-in in a cookie","SameSite alone misses some cases: keep the CSRF token too"],
      table: {head: ["Setting","Protects against"], rows: [["HttpOnly","Scripts stealing the cookie"],["Secure","Sending it without HTTPS"],["SameSite","Most cross-site requests"],["CSRF token","Forged forms"]]},
    },
    "email-codes": {
      title: "Sign-in with emailed codes",
      line: "Instead of a password, the user types a short code sent by email. It works once and expires in minutes.",
      analogy: "A delivery PIN: only the person holding the phone can collect the parcel.",
      example: "The user enters their email, gets 482 913, types it and is signed in. After five wrong tries the code stops working.",
      use: ["Apps people open rarely and forget passwords for","Unlimited tries let a bot guess the code: limit tries and store only its hash"],
      labels: ["Enter email","Code sent","Type the code","Signed in"],
    },

    // Added to: security
    csp: {
      title: "Content Security Policy (CSP)",
      line: "A header that tells the browser which scripts, styles and images it may load. Everything else is blocked.",
      analogy: "A guest list at the door: if your name is not on it, you do not get in.",
      example: "An attacker manages to inject a script. It is not on the list, so the browser refuses to run it.",
      use: ["Every production site, as a second wall against XSS","Turning it on at once can block your own scripts: start in report-only mode"],
    },
    "static-dynamic-scanning": {
      title: "Static vs dynamic scanning",
      line: "Two ways for a machine to look for security holes: reading the code, or attacking the running app.",
      analogy: "Static: checking the house plans. Dynamic: trying every door and window.",
      example: "CodeQL finds user input reaching a query; ZAP finds that a security header is missing on the running site.",
      compare: ["Reads the source without running it. Early, and points to the exact line. CodeQL, Bandit.","Attacks the running app from outside, like a visitor. Finds wrong settings too. OWASP ZAP."],
      use: ["Both, run by themselves in CI","Tools raise false alarms: check each finding before you trust or ignore it"],
    },

    // Added to: testing
    "property-race-tests": {
      title: "Property-based & race tests",
      line: "The computer invents hundreds of inputs, or fires requests at once, to find cases you'd never think of.",
      analogy: "A toy tester who pulls, drops and bites in every possible way, not only as the manual says.",
      example: "Rule: the stock is never below zero. The tool tries random orders of actions, finds one that breaks it, and shows the shortest version.",
      compare: ["Many random inputs, one rule that must always hold. Hypothesis.","The same action many times at once; only the right number may succeed."],
      use: ["Money, stock and scheduling rules, and after fixing a race condition","A random test that fails only sometimes: save the failing case to repeat it"],
    },
    "quality-gates": {
      title: "Accessibility & performance gates",
      line: "CI fails when a page becomes harder to use or slower than an agreed limit, so quality cannot slip quietly.",
      analogy: "A weighing scale at the airport gate: over the limit, and the bag does not fly.",
      example: "A new colour makes text hard to read. axe fails the pull request in every language and theme before anyone merges it.",
      use: ["Public sites that must stay fast and usable","A limit too strict on day one gets switched off: start at today's level"],
      labels: ["Pull request","axe + Lighthouse","Below the limit: stop","OK: merge"],
    },

    // Added to: architecture
    "enforced-boundaries": {
      title: "Boundaries enforced in CI",
      line: "Write down which code may use which, and let a tool fail the build when someone crosses the line.",
      analogy: "A fence keeps cattle out of the road better than a sign does.",
      example: "Rule: the web layer may not import the database layer. A shortcut written at midnight fails CI in the morning.",
      use: ["Layered apps, and apps split into modules","Rules written only in a wiki: nobody checks them, so they break"],
      labels: ["Web / API","Services","Repositories","Database"],
    },
    "sync-async-servers": {
      title: "Sync vs async servers",
      line: "How a server runs many requests at once: several worker processes, or one process that switches while it waits.",
      analogy: "Sync: ten phone lines, one call each. Async: one operator who juggles callers while each looks something up.",
      example: "A shop runs gunicorn with four processes for its pages, and uvicorn for its live chat.",
      compare: ["gunicorn (WSGI): several processes. Great for pages and processor work.","uvicorn (ASGI): one process handles many waiting connections. Great for WebSockets, SSE and slow APIs."],
      use: ["Choosing how to run a Python web server","Async does not speed up heavy processor work: add processes for that"],
    },
  },
};
