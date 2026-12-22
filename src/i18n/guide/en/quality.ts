import type { TrackText } from "../types";

// Kinds of testing, Nginx, placed inside the decks they belong to (no deck of their own).
export const qualityText: TrackText = {
  sections: {},
  topics: {
    // Testing
    "edge-cases": {
      title: "Edge cases",
      line: "The unusual inputs at the limits, where most bugs hide: empty, zero, too big, wrong type.",
      analogy: "Testing a bridge with no cars, one car and the heaviest truck allowed, not only an ordinary day.",
      example: "The cart works for 2 items. A test with 0 items finds a division by zero, and one with 10,000 finds a time-out.",
      use: ["Every function that takes input: forms, prices, dates, names", "Testing only the happy path: real users type the strange things"],
      table: {
        head: ["Kind", "Try"],
        rows: [
          ["Empty", "\"\", [], no file"],
          ["Limits", "0, -1, the maximum, maximum + 1"],
          ["Very large", "A 10 MB name, 1 million rows"],
          ["Wrong type", "\"abc\" where a number is expected"],
          ["Special text", "Emoji, Sinhala, Tamil, quotes"],
          ["Time", "29 February, midnight, time zones"],
        ],
      },
    },
    "functional-nonfunctional-tests": {
      title: "Functional vs non-functional testing",
      line: "Functional tests check what the app does. Non-functional tests check how well it does it.",
      analogy: "A car: do the brakes stop it? Functional. How fast, safe and quiet is it? Non-functional.",
      example: "Functional: a wrong password shows an error. Non-functional: the login page opens in under one second for 1,000 users.",
      compare: [
        "Does each feature give the right result? Most of the tests in this deck.",
        "Speed, load, security, accessibility, usability.",
      ],
      use: ["Planning what to test before a release", "Testing only features: a correct page that takes 10 s still fails"],
    },
    "integration-tests": {
      title: "Integration testing",
      line: "Test parts working together for real: your API with a real test database, not mocks.",
      analogy: "Each musician plays well alone. The rehearsal shows whether the band plays well together.",
      example: "Every unit test passed, but the API saved prices as text. An integration test that saved and read back an order found it.",
      use: ["API endpoints, database queries, migrations", "Tests on the real database can wipe real data: use a test copy"],
      labels: ["Test sends a request", "Real API", "Test database", "Check the saved row"],
    },
    "ui-tests": {
      title: "UI testing",
      line: "Check the screens people use: that buttons, forms and pages show and behave correctly.",
      analogy: "A mystery shopper who walks into the shop and buys something, like a real customer.",
      example: "A robot browser opens the login page, types an email, clicks Sign in and checks that the welcome message appears.",
      compare: [
        "One component in a fake browser. Fast. Testing Library.",
        "The real app in a real browser, clicked like a user. Playwright, Cypress.",
        "Compares screenshots with approved ones to catch layout changes.",
      ],
      use: ["The main user journeys: sign in, pay, submit", "Finding buttons by CSS class: tests break at every restyle"],
    },
    "smoke-regression": {
      title: "Smoke, regression & acceptance tests",
      line: "Three questions: does it start at all, did old features break, and is it what the customer asked for?",
      analogy: "A new oven: switch it on and watch for smoke, re-cook old dishes, then the chef approves.",
      example: "After each release, a smoke test opens the home page, signs in and checks the server answers. If it fails, roll back.",
      compare: [
        "A few quick checks that the most important parts work. Run after every deployment.",
        "Old tests run again after every change, so fixed bugs stay fixed.",
        "Users or the customer check that the feature meets the requirement (UAT).",
      ],
      use: ["Smoke after each release, regression on every change, acceptance before sign-off", "Skipping the smoke test: a broken release can stay live for hours"],
    },
    "load-stress-tests": {
      title: "Load & stress testing",
      line: "Send many fake users at once to measure speed and to find the point where the app breaks.",
      analogy: "Load: a lift with its normal 10 people. Stress: keep adding people to find the real limit.",
      example: "Before exam results day, 5,000 fake users open the site. Pages slow down after 3,000, so the team adds servers early.",
      compare: [
        "The expected number of users. Are pages still fast enough?",
        "More and more users until it breaks. Where, and does it recover?",
        "A sudden jump, like a sale starting at 8 pm.",
        "Normal load for hours, to find slow leaks of memory.",
      ],
      use: ["Before a launch, sale or results day", "Only on your own test copy, never on someone else's site"],
    },

    // Security
    "security-testing": {
      title: "Security testing",
      line: "Plan how holes get found before attackers find them: tools on every change, people before big releases.",
      analogy: "Hiring a locksmith to try to break into your own house and tell you which lock failed.",
      example: "Before launch, a penetration tester changes an ID in the URL and sees another user's order. It is fixed before release.",
      compare: [
        "Automatic checks of code, libraries and the running site, on every change.",
        "A skilled person attacks the app like a real attacker. Before big releases.",
        "Outside researchers are paid for each real hole they report.",
      ],
      use: ["Scans in CI, a penetration test before launch", "Only with written permission from the owner"],
    },

    // DevOps
    nginx: {
      title: "Nginx",
      line: "A fast web server that often sits in front of your app: it handles HTTPS, serves files and forwards requests.",
      analogy: "An office front desk: checks visitors, hands out leaflets itself, and sends the rest to the right room.",
      example: "Nginx serves the React files directly, sends every /api/ request to FastAPI, and holds the HTTPS certificate.",
      use: ["A server or VM that you run yourself", "A typo in the config takes the site down: run nginx -t before reloading"],
      table: {
        head: ["Job", "What Nginx does"],
        rows: [
          ["Reverse proxy", "Sends /api/ to the backend"],
          ["HTTPS", "Holds the certificate"],
          ["Static files", "Serves images, JS and CSS fast"],
          ["Load balancing", "Shares requests among copies"],
          ["Limits", "Blocks huge uploads and floods"],
        ],
      },
    },
  },
};
