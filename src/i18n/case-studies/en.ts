import type { CaseStudyText } from "./types";

// English case studies. Every reason here is taken from the project's README or decision records.
export const caseEn: CaseStudyText = {
  back: "Back to the home page",
  problem: "The problem",
  solution: "The solution",
  tools: "Technology, and why I used it",
  toolsIntro: "What each tool does here and why it was picked, in plain words.",
  challenges: "Hard parts and how they were solved",
  hard: "What was hard",
  fix: "What fixed it",
  limits: "Good to know",
  screens: { projects: "Screenshots", labs: "Slides" },
  screensNote: {
    projects: "Select a picture to see it full size.",
    labs: "From the lab presentation. Select a slide to see it full size.",
  },
  openImage: "Open full size",
  links: "Links and further reading",
  next: "Next",
  linkLabels: {
    gallery: "All screenshots",
    docs: "Full documentation",
    decisions: "Why each tool: decision records",
    rules: "Business rules and their tests",
    quality: "Speed and accessibility results",
    security: "Security notes",
    api: "API reference",
    playbook: "The Ansible playbook",
    troubleshooting: "Troubleshooting table",
  },
  items: {
    smartagri: {
      problem: [
        "Choosing the right crop depends on soil, rainfall, temperature, season and district all at once. Small farmers often have nobody to ask.",
        "After planting, a farmer has to remember when to water, fertilise and watch for pests.",
        "Finding a buyer and agreeing on a price is a separate struggle at the end.",
      ],
      solution: [
        "The farmer enters soil and climate values. SmartAgri suggests the best three of 41 crops and says why.",
        "Choosing a crop creates a task list for the whole season, with growth, fertiliser, pest and disease guides.",
        "Live weather and a 7-day forecast for all 25 districts help plan the week.",
        "The harvest is sold in a built-in marketplace: negotiate, confirm, pay (simulated), deliver and rate.",
        "Orders and alerts change on screen as soon as they are saved, and a background worker sends weather alerts and task reminders.",
      ],
      tools: [
        "Builds the pages people click on. The same parts, such as cards and menus, are reused on every screen instead of being written again.",
        "Types the code that talks to both servers, from their own API descriptions, so a changed field is caught before the app runs.",
        "The server behind the pages, in Python. It checks every value sent in, and the crop model is Python too, so both sides speak one language.",
        "Two models vote together. Random Forest is easy to explain, and XGBoost covers its weak spots, so the answer is stronger than either alone.",
        "Stores farms, crops, tasks and orders. These belong to each other, and a relational database keeps those links correct.",
        "A queue and a worker send email and run the scheduled jobs, so nobody waits for them while using the app.",
        "Tells an open page that an order or alert has changed, so the screen updates without a reload.",
        "A weather service that supplies live conditions and forecasts for every district, so farmers do not type the weather in by hand.",
        "Docker packs each part with everything it needs, so it runs the same on any computer. nginx is the single front door.",
        "Drives a real browser through every role and checks the pages in three languages for broken layouts and accessibility problems.",
        "Runs the tests on every change and builds the release only if they pass, so broken code is caught early.",
        "A rented computer in the cloud that put the platform on the internet with a real HTTPS address.",
      ],
      challenges: [
        {
          problem: "A recommendation nobody understands is hard to trust.",
          fix: "The app follows the paths inside the Random Forest and turns them into reasons such as “your rainfall is within the ideal range”.",
        },
        {
          problem: "A shorter “quick predict” form got the top crop right only about 47% of the time.",
          fix: "It was removed. The full form, with soil nutrients and climate, reaches about 90% on the project's test data.",
        },
        {
          problem: "The crop model and the main website have very different needs.",
          fix: "They run as two separate services, so the model does not need the database and either one can change alone.",
        },
        {
          problem: "A long-lived sign-in token kept in browser storage could be read by an injected script.",
          fix: "It moved into an httpOnly cookie, the short-lived token stays in memory only.",
        },
        {
          problem: "Deleting an account also removed the other person's order history.",
          fix: "Finished orders now stay under the name “Deleted user”, the account is emptied, and there are 7 days to change your mind.",
        },
        {
          problem: "After an update the page could load blank, because the browser reused an old copy of the start page.",
          fix: "The start page is now rechecked on every visit, and a file that no longer exists answers “not found”.",
        },
      ],
      limits: [
        "A university group project, built by a team of four. My part: crop recommendation, crop guidance, crop tracking, yield and selling-price estimation, the weather page and the interface design, including light and dark mode, the language switcher and the Need Help button. I also deployed it to Azure. The rest is the team's work.",
        "The training data is synthetic, based on published crop guides rather than field measurements. Treat it as decision support, not expert advice.",
        "Payments are simulated. There is no online demo now, as the server has been removed; the demo video shows it working.",
      ],
      shots: [
        "Home page",
        "Crop recommendation, with the reasons behind it",
        "Crop guide: every stage from land preparation to harvest",
        "Land owner dashboard: season progress and task alerts",
        "Cultivation tracker: progress and weekly tasks",
        "Live weather and the 7-day forecast",
      ],
    },
    "sharing-excess": {
      problem: [
        "Good food and useful things are thrown away while families nearby go without.",
        "Giving through phone calls and chat groups is messy: the same item gets promised to two people.",
        "Posting an address or phone number in public is not safe.",
      ],
      solution: [
        "A donor posts a photo, how much there is and until when. It is live at once.",
        "People in the same district see it first, then the districts next door.",
        "Asking holds that amount straight away, so nobody else can be promised it.",
        "Phone numbers and the pickup address appear only after the donor says yes.",
      ],
      tools: [
        "The Python framework behind the site. It comes with accounts, forms and an admin panel, so far less had to be written by hand.",
        "Let pages update small parts without heavy JavaScript. Pages load fast on cheap phones and still work if scripts fail.",
        "The database keeps stock exact even when many people ask together. PostGIS adds real map distances, so “nearest first” is true.",
        "Do slow jobs such as emails and photos in the background, so nobody waits for a page. Failed jobs are tried again.",
        "Keeps a line open to the browser, so stock and requests change on screen without reloading.",
        "Sends a notification even when the site is closed. It is an open standard, so no outside company account is needed.",
        "Playwright opens real browsers and clicks through the site; axe checks that people with disabilities can use it.",
        "Docker runs the whole site the same way anywhere. GitHub Actions tests every change before it is accepted.",
      ],
      challenges: [
        {
          problem: "Fifty people ask for the last ten portions at the same moment.",
          fix: "The database locks that row while it counts. In a load test exactly 10 were given and 40 people were told it was gone.",
        },
        {
          problem: "Sinhala and Tamil fonts made every page heavier, even in English.",
          fix: "Each language now loads only its own font, which saves English pages about 180 KB.",
        },
        {
          problem: "People's data must stay theirs.",
          fix: "Anyone can download their data, withdraw consent or delete their account, and old records are cleaned up on a schedule.",
        },
      ],
      limits: [
        "Group project, later rebuilt individually. The screenshots show demo data, not real people.",
        "It runs on your own computer with Docker and is not hosted online yet.",
        "The site does not check food quality or supervise handovers.",
      ],
      shots: [
        "Home page",
        "Map of what is shared in each district",
        "Find page: filters and live “Just shared”",
        "A listing: how much is left and for how long",
        "Donor dashboard: accept or decline requests",
        "Home page in Sinhala, dark theme",
      ],
    },
    conferencehub: {
      problem: [
        "Small organisers run events with forms, spreadsheets and paper lists that do not know about each other.",
        "Events get overbooked, or seats stay empty when people cancel late.",
        "Queues build up at the door, and venue internet often fails at the worst time.",
      ],
      solution: [
        "Organisers publish one page with the agenda, speakers and a venue map.",
        "Attendees register without an account: a 6-digit email code, then a QR ticket.",
        "When a seat frees up, the waitlist fills it automatically.",
        "Any phone scans tickets at the door, even offline. During the event people ask questions live, and afterwards they rate the sessions.",
      ],
      tools: [
        "Builds each public page on the server, so it opens fast and search engines can read it. TypeScript catches mistakes before the code runs.",
        "The page asks for exactly the data it needs in one request, instead of calling several addresses to show one conference.",
        "Hosts the API in Python and handles what GraphQL does not suit, such as file uploads and calendar files.",
        "A conference with its days, talks and speakers is stored as one document, the same way it is shown. Text in three languages fits naturally.",
        "A very fast memory store for sign-in sessions, request limits and passing live updates between screens.",
        "Sends emails and timed reminders in a separate process, using the same code style as the API. Failed emails are retried.",
        "Keep the sign-in where scripts on the page cannot read it, so a bad script cannot carry the session away.",
        "Playwright tests the site in a real browser. Lighthouse scores speed and accessibility, and a score below 90 blocks the change.",
      ],
      challenges: [
        {
          problem: "Two people take the last seat at the same time.",
          fix: "A seat is taken in one single step that works only while seats are left, so overbooking cannot happen.",
        },
        {
          problem: "The internet drops while tickets are being scanned.",
          fix: "The desk keeps scans on the device and sends them when the connection returns.",
        },
        {
          problem: "A slow mail server made people wait, and failed emails were lost.",
          fix: "Emails moved to a background worker that tries three times.",
        },
      ],
      limits: [
        "A personal project. The people and conferences in the screenshots are demo data.",
        "It runs on your own computer and is not hosted online.",
        "MongoDB and GraphQL suited the project, and were also chosen to learn them after three projects on PostgreSQL.",
      ],
      shots: [
        "Home page with a countdown to the next event",
        "A conference page with registration",
        "Conference editor in three languages",
        "Check-in desk: scan with any camera",
        "Live Q&A, sorted by votes",
        "Analytics: sign-ups and arrivals",
      ],
    },
    landalert: {
      problem: [
        "When a road floods or a tree falls on a power line, the people who see it have no simple place to tell everyone else.",
        "A message in a chat group reaches only that group, and nobody can tell if it is still true an hour later.",
        "A public warning can be wrong or fake, so readers need to see how sure it is.",
      ],
      solution: [
        "A person with an account chooses one of seven types and sets a pin on the street map. There is no text and no photo to misuse.",
        "Others vote: I see it too, Not true, or It's cleared. Three confirmations mark a warning as confirmed.",
        "Each warning ends by itself after some hours, so old ones do not stay on the map.",
        "The admin can hide bad warnings, delete comments and block people. Every one of these steps is logged.",
      ],
      tools: [
        "A strict, typed base for the API, with ready parts for sign-in, sessions, emails and timed jobs.",
        "Builds the pages from small parts with typed texts: a sentence missing in Sinhala or Tamil stops the build.",
        "The rules for posting and voting run inside the database, where two people acting at the same moment meet. The API can read the warnings but not change them directly.",
        "Changes the tables in numbered steps, so every copy of the database ends up the same.",
        "The street map for the pin. It loads only when it is chosen, because the map's server then sees the visitor's address.",
        "Sends the pages with strict security rules, and tells the browser never to share the location.",
        "The API is tested on a real Oracle that starts just for the tests, not on a stand-in that behaves differently.",
        "Clicks through the real site in three languages and checks accessibility on the way.",
        "One double-click starts everything, and the same checks run on every pull request.",
      ],
      challenges: [
        {
          problem: "The list got slow when many people posted at once, because every post read the whole list again.",
          fix: "Everyone who waits now shares one reading that starts after their change was saved, and one finished list. In normal use the list went from 408-875 ms to 65-132 ms.",
        },
        {
          problem: "Two people mark the same fallen tree in the same second.",
          fix: "The database lets one through at a time for each type, and asks the second person: is it this one?",
        },
        {
          problem: "Comments without names, but readers still need to know who is answering whom.",
          fix: "Each person gets a number that counts only on that warning. The account behind it never leaves the server, except for the admin when a comment is reported.",
        },
      ],
      limits: [
        "The warnings are not official, and the ones in the pictures are made up.",
        "It runs on one computer and is not hosted online.",
        "When 50 people post without any pause, a post takes 2 to 2.5 seconds. That misses the target of 0.3 seconds.",
        "Not tested with a screen reader or on a real phone.",
        "The street map in the pictures is © OpenStreetMap contributors.",
      ],
      shots: [
        "All warnings on the map and as a list",
        "One warning: how sure it is and what to do",
        "Votes, Notify me and comments without names",
        "Post a warning: type and pin",
        "The warnings page in Sinhala",
        "Help: emergency numbers and questions",
      ],
    },
    "network-automation": {
      problem: [
        "Setting up one server by hand is easy. A hundred servers mean a hundred logins and a hundred edits.",
        "Every manual edit is a chance for a typo, and one typo can cut a server off the network.",
      ],
      solution: [
        "First, the manual way: write a settings file on the server and apply it, to see what the work involves.",
        "Then the automated way: a second machine sends the settings with one command, without anyone logging in to the server.",
        "Finally, check the new address to prove that it worked.",
      ],
      tools: [
        "Sends the same instructions to one machine or a thousand. Nothing has to be installed on the servers, and running it twice does no harm.",
        "Ubuntu's built-in way to set network addresses: one short text file and one command to apply it.",
        "A simple text format that people can read. Both Netplan and Ansible use it, so there is only one format to learn.",
        "A secure, encrypted connection between the machines. With keys, no login password is typed each time.",
        "A free operating system that is common on real servers, so the practice carries over to real work.",
        "Runs two pretend computers on one laptop, so mistakes are safe and no extra hardware is needed.",
      ],
      challenges: [
        {
          problem: "Installing Ubuntu hung for hours because Windows Hyper-V was running underneath VirtualBox.",
          fix: "Turned off Hyper-V and the related Windows features, then installed with the network unplugged.",
        },
        {
          problem: "The cloned machine kept the old network card IDs, so its settings did not match.",
          fix: "Gave it a new machine ID and a clean network file.",
        },
        {
          problem: "Ansible timed out waiting for the admin password prompt of the newer sudo-rs.",
          fix: "Switched the server back to the classic sudo.",
        },
      ],
      limits: [
        "A group project, built for the university course CST 436-2 System Administration and Maintenance.",
        "The playbook adds an address before anything is removed, so Ansible never cuts its own connection.",
      ],
      shots: [
        "Why manual setup doesn't scale",
        "Netplan: one computer, one settings file",
        "Ansible: one command, many machines",
        "Which tool, when?",
        "The lab: two computers on one laptop",
        "What to remember",
      ],
    },
  },
};
