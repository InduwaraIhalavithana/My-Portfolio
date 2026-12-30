// Every word on the site, except the case studies and the study guide, which have their own files.
export const en = {
  meta: {
    description:
      "Portfolio of Induwara Ihalavithana, full-stack and AI/ML engineer from Sri Lanka: projects, research and CV.",
  },
  nav: {
    home: "Home",
    projects: "Projects",
    labs: "Labs",
    skills: "Skills",
    research: "Research",
    about: "About",
    contact: "Contact",
    githubProfile: "GitHub profile",
    toggleTheme: "Toggle dark mode",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    sections: "Sections",
    guide: "Study",
  },
  common: {
    location: "Sri Lanka",
    university: "Uva Wellassa University",
    downloadCv: "Download CV",
  },
  hero: {
    role: "Full-stack & AI/ML engineer",
    phrases: [
      "Full-stack platforms for farmers, donors and organisers",
      "AI research for safer medicine",
      "Software in English, Sinhala and Tamil",
    ],
    seeProjects: "See my projects",
    portraitAlt: "Portrait of Induwara Ihalavithana",
    stats: ["Full-stack platforms", "Languages in every app", "Tests in one project", "User roles designed"],
  },
  projects: {
    fullStory: "Read the full story",
    title: "Platforms I've built end to end",
    intro:
      "Each one has a database, an API, a web frontend, access by role, tests and CI, and works in English, Sinhala and Tamil.",
    sourceCode: "Source code",
    liveDemo: "Live demo",
    techStack: "Tech stack",
    cover: "cover",
    watchDemo: "Watch demo",
    items: {
      smartagri: {
        tagline: "From crop choice to market sale",
        context: "University group project",
        summary:
          "An agriculture platform that takes a Sri Lankan farmer from choosing a crop to selling the harvest. A machine-learning model recommends the three best crops for a plot from its soil, climate and location, and explains why each one was picked. Land owners then track their farms and cultivation tasks, and sell to traders through a built-in marketplace. My part: crop recommendation, crop guidance, crop tracking, yield and selling-price estimation, the weather page and the interface design, including light and dark mode, the language switcher and the Need Help button. I also deployed it to Azure. The rest is the team's work.",
        highlights: [
          "Random Forest + XGBoost crop recommendation: the top 3 of 41 Sri Lankan crops, each with a plain explanation",
          "Cultivation tracker that builds a task schedule for every crop, with growth, fertiliser and pest guides",
          "Marketplace with live order updates, price negotiation, simulated checkout, PDF receipts and seller ratings",
          "Land Owner, Trader and Admin roles; one account can hold two roles and switch live",
          "7-day forecast for all 25 districts, with weather alerts and task reminders from background jobs",
        ],
        stats: ["User roles", "Languages", "Districts"],
      },
      "sharing-excess": {
        tagline: "Food and essentials for people in need",
        context: "Group project, later rebuilt individually",
        summary:
          "A website that fights hunger and poverty in Sri Lanka, rebuilt as v3 on Django, HTMX and PostGIS. People give food and everyday essentials (clothes, school supplies, household and baby items) to those who need them most, nearby and free, with no money involved. People in the same district see things first; asking holds the amount for them until the donor answers, and contact details are shared only after a yes. Approved NGOs ask for food for the people they serve and run food drives.",
        highlights: [
          "Nearest first with PostGIS: own district, then the districts next door, or by distance from where you are",
          "Stock held under a database row lock and a check constraint, proven by race and property-based tests",
          "Live stock and alerts over WebSockets, Web Push and email, with background jobs in Celery",
          "Privacy built in: data download, account deletion, consents and scheduled clean-up, strict CSP, ZAP and CodeQL in CI",
          "698 unit tests and 189 browser tests with axe accessibility checks in English, Sinhala and Tamil, light and dark",
        ],
        stats: ["Unit tests", "Browser tests", "Languages"],
      },
      conferencehub: {
        tagline: "Run a conference end to end",
        context: "Personal project",
        summary:
          "A platform for running a conference from the first announcement to the last rating, rebuilt as v3 on GraphQL, MongoDB and Next.js. Organisers publish multi-day events with tracks, speakers and a venue map. Attendees register without an account, confirm with a 6-digit email code and get a QR ticket; the waitlist fills freed seats automatically. At the door any phone scans tickets, even offline, and during the event ticket holders ask the speakers questions live. Running events appear as “Happening now”, and emails an hour before and at the start keep people on time.",
        highlights: [
          "Registration without an account: a 6-digit email code, a QR ticket, saved sessions and calendar links",
          "Offline check-in desk: scans wait on the device and sync later, with live numbers from every desk",
          "Live Q&A with upvotes and organiser moderation, plus anonymous session ratings after the event",
          "GraphQL API in strict layers checked in CI, atomic seat limits in MongoDB, Redis and a background worker",
          "Help on every page: 19 step-by-step guides, searchable answers, and a language switch that keeps your place",
          "232 API tests, 269 browser test runs with accessibility checks, and Lighthouse 90+ on every pull request",
        ],
        stats: ["Roles", "Backend tests", "Languages"],
      },
      landalert: {
        tagline: "Disaster warnings from the community",
        context: "Personal project",
        summary:
          "A website where people in Sri Lanka warn each other about floods, landslides, blocked roads, accidents, fallen trees, damaged buildings and power cuts. A person with an account chooses the type and sets a pin on the street map. Others confirm it, dispute it or say it is over, and three confirmations mark it as confirmed. Everyone can read the warnings, on a map and as a list, without an account. They are community warnings, not official ones, and every page says so.",
        highlights: [
          "Private by design: nobody sees who posted, comments show a number instead of a name, and the site never asks where you are",
          "Posting and voting rules in an Oracle PL/SQL package with row locks, called by an account that can only read the warnings itself",
          "Reading goes on from memory when the database stops, and the page says how old the list is",
          "With about 4,000 active warnings on one computer, 50 people posting and voting while 50 read: 95 of 100 requests under 145 ms",
          "A backup restored in about 3.5 minutes and a broken release rolled back in 25 seconds, both tried on test data",
          "1,256 tests: 196 for the API on a real Oracle, 828 for the website and 232 in the browser with accessibility checks",
        ],
        stats: ["Tests", "Areas", "Languages"],
      },
    },
  },
  labs: {
    fullStory: "Read the full story",
    title: "Labs and demos",
    intro: "Smaller, focused builds where I practise infrastructure and system administration on real machines.",
    sourceCode: "Lab files",
    techStack: "Tech stack",
    cover: "cover",
    watchDemo: "Watch demo",
    previousSlide: "Previous slide",
    nextSlide: "Next slide",
    showSlide: "Show slide",
    stepsTitle: "What the demo shows",
    solvedTitle: "Problems I solved along the way",
    items: {
      "network-automation": {
        tagline: "Manual vs automated network setup",
        summary:
          "A two-VM lab on Ubuntu Server and VirtualBox. I set a server's static IP by hand with Netplan, then had a control node do the same job with one Ansible playbook, without logging in to the server.",
        steps: [
          "Manual: write a Netplan YAML file on the server and apply it",
          "Automated: one Ansible playbook pushes and applies the settings over SSH",
        ],
        solved: [
          "Hyper-V slowing VirtualBox down",
          "Cloned VMs keeping the old network card IDs",
          "Ansible timing out on privilege escalation with sudo-rs",
        ],
        slides: [
          "Why manual setup doesn't scale",
          "Netplan: one computer, one settings file",
          "Ansible: one command, many machines",
          "Which tool, when?",
          "The lab: two computers on one laptop",
          "What to remember",
        ],
      },
    },
  },
  skills: {
    title: "What I work with",
    intro: "Every item here is used in at least one of the projects or labs above.",
    groups: {
      frontend: "Frontend",
      backend: "Backend",
      data: "Data & ML",
      devops: "DevOps & Cloud",
      quality: "Quality",
    },
  },
  research: {
    title: "Research work",
    intro:
      "Where AI meets real-world systems: my current research applies machine learning and blockchain to make drug traceability secure and to spot unusual transactions in Sri Lanka's supply chain.",
    viewPoster: "View full poster",
    openPoster: "Open the full poster (PDF)",
    posterAlt: "Research poster",
    problemTitle: "The problem",
    objectivesTitle: "Objectives",
    techTitle: "Key technologies",
    downloadPoster: "Download poster (PDF)",
    posterNote: "Presented earlier, under the project's first title.",
    supervisor: "Supervisor",
    roleTitle: "My role",
    progressTitle: "Progress so far",
    previousSlide: "Previous slide",
    nextSlide: "Next slide",
    showSlide: "Show slide",
    items: {
      "pharma-supply-chain": {
        status: "Ongoing",
        venue: "Final-year research project",
        affiliation: "Department of Computer Science and Informatics, Uva Wellassa University",
        question:
          "How can blockchain and artificial intelligence be integrated into a supply chain framework to provide secure drug traceability and effective counterfeit detection in Sri Lanka?",
        problem: [
          "Sri Lanka's drug supply chain (NMRA → SPC → MSD → hospitals and pharmacies) runs on fragmented, paper-based records.",
          "In 2023 about 22,500 substandard immunoglobulin vials reached state hospitals through forged documents.",
          "Records can be altered without detection, and suspicious patterns are only found after harm occurs.",
        ],
        objectives: [
          "Analyse supply chain activities and define requirements for tamper-proof traceability",
          "Develop an AI model to detect suspicious and counterfeit drug transactions",
          "Integrate blockchain and AI for real-time supply chain monitoring",
          "Evaluate transparency, security and counterfeit detection performance",
        ],
        technologies: [
          "Permissioned blockchain, smart contracts",
          "Unique IDs for products, locations, parties",
          "Anomaly detection on transactions",
          "Throughput, latency and scalability benchmarks",
        ],
        role:
          "AI lead: I build, tune and validate the Isolation Forest and Autoencoder models that flag suspicious drug transactions.",
        progress: [
          "Research poster presented",
          "Research proposal submitted and presented (November 2026)",
          "Proposal approved (December 2026); data access agreed with NMRA, SPC, MSD, a hospital and a pharmacy",
          "Now: collecting data and building the first prototype",
        ],
        slides: [
          "The problem: medicines that cannot be traced",
          "Literature review and research gap",
          "Research question, aim, objectives and scope",
          "Methodology",
          "Expected outcomes and contribution",
        ],
      },
    },
  },
  guideTeaser: {
    title: "Want to become an engineer? Start here.",
    intro:
      "Free slide decks for students who want to become full-stack or AI/ML engineers. Every important topic, from the basics to the hard parts, explained in plain words with real-life examples, diagrams and short quizzes.",
    points: ["topics in plain words", "slide decks", "role paths"],
    cta: "Open the study guide",
    sampleLabel: "Example topics",
  },
  about: {
    title: "I see a problem. I build the solution.",
    p1Start:
      "I became a software engineer to help people. I see what is happening in the world and in my own country, people struggling with problems that should not exist, and I keep asking the same question: ",
    p1Strong: "what would actually fix this?",
    p1End: " Then I build it and put it live.",
    p2: "That is how my work started: farmers guessing what to plant, good food thrown away while families go without, counterfeit medicine reaching state hospitals. My platforms go the whole way, from data model and AI to interface, tests and deployment, in Sinhala and Tamil as well as English so they reach everyone. The medicine work is ongoing research. I also share what I have learned: a free study guide of {count} slide decks for students who want to become full-stack or AI/ML engineers.",
    motto: "Whatever I can help with, I want to.",
    educationLabel: "Education",
    degree: "BSc (Hons) in Computer Science and Technology",
    studyStatus: "Final year · graduating 2027",
    facts: [
      { label: "Based in", value: "Sri Lanka" },
      { label: "Focus", value: "Full-stack · AI/ML" },
      { label: "Builds with", value: "React · FastAPI · PostgreSQL" },
      { label: "Cares about", value: "Tests, accessibility, local languages" },
    ],
  },
  contact: {
    title: "Let's build something useful",
    text: "Open to full-stack and AI/ML engineering roles, research and collaborations. The quickest way to reach me is below.",
    emailMe: "Email me",
  },
  footer: {
    builtWith: "Built with Next.js, Tailwind CSS and Motion",
  },
};

export type Dictionary = typeof en;
