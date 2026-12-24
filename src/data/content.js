/* =====================================================================
   content.js  —  ALL THE WORDS ON YOUR SITE LIVE HERE
   =====================================================================

   This is the only file you need to edit to change your content.
   The other files read from it and build the page automatically.

   HOW TO EDIT
   - Change the text between the quotes "like this".
   - To add an item to a list, copy one { ... } block, paste it after
     a comma, and change its text.
   - To remove an item, delete its whole { ... } block (and its comma).

   PLACEHOLDERS
   - If you leave a value empty ( "" ), the site shows a dashed
     "Add ..." box instead, so you can see what is still missing.
   - Fill the value in and the dashed box disappears.

   While `npm run dev` is running, the browser updates as soon as you save.
   ===================================================================== */


/* ---------------------------------------------------------------------
   1. PROFILE  —  your name, headline and the short intro at the top
   --------------------------------------------------------------------- */
export const PROFILE = {
  // Your nickname: the big name on the page
  name: "Lennon",
  // Your full name: shown above the big name, in the footer and the browser tab
  fullName: "John Lennon D. Caidoy",
  // Your job titles, newest first. The line above your name cycles through them.
  roles: [
    "Production Support & Quality Analyst",
    "Application Systems Engineer",
    "Data Production Associate",
    "Data Encoder",
  ],
  // Your job title. On the page it appears once, beside your full name.
  // "positioning" is the full sentence for search engines and the no-JavaScript page.
  title: "Production Support & Quality Analyst",
  positioning: "Production Support & Quality Analyst specializing in Java, Spring Boot, and application troubleshooting.",
  // The bold line in the hero. It leaves out the title, which is already beside your name.
  specialty: "Specializing in Java, Spring Boot, and application troubleshooting.",
  // The value statement under the specialty line: what you bring, in plain words
  headline:
    "I keep enterprise applications healthy: testing releases before they go live, investigating production issues, " +
    "and coordinating fixes with technical teams. Backed by three years of Java and Spring Boot development at Fujitsu.",
  // A short, bold one-liner shown under your name
  pitch: "I find the *bug* before your users do.", // words between *stars* get a marker highlight
  // Your photo (put files in the public folder). webp is smaller; jpg is the backup for old browsers.
  photo: "lennon.jpg",
  photoWebp: "lennon.webp",
  // Your CV in the public folder (the hero and Contact link to it). "" hides the hero link.
  cvFile: "John-Lennon-Caidoy-CV.pdf",
  photoAlt: "Portrait of Lennon in a dark suit",
  // The small green-dot badge on your photo. Leave "" to hide it.
  availability: "", // e.g. "Open to new roles". Empty = no badge above your name (removed per Lennon)
  email: "johnlennon.caidoy8@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/john-lennon-caidoy-719990271",
  githubUrl: "https://github.com/johnlennoncaidoy",
  githubLabel: "github.com/johnlennoncaidoy",
};


/* ---------------------------------------------------------------------
   1b. TERMINAL INTRO  —  lines typed out in the little terminal in the hero
   Start a line with "$ " to make it look like a command.
   type: "info", "ok" or "warn" colours the tag at the start.
   --------------------------------------------------------------------- */
export const TERMINAL_LINES = [
  { text: "$ whoami" },
  { tag: "INFO", type: "info", text: "Lennon: Production Support & QA at iCare, ex-Java developer at Fujitsu" },
  { tag: "INFO", type: "info", text: "Tickets raised in SIT and go-live: 800+" },
  { tag: "WARN", type: "warn", text: "Bugs don't last long around here" },
  { tag: " OK ", type: "ok",   text: "Next up: learning AI engineering" },
];


/* ---------------------------------------------------------------------
   2. WELCOME SCREEN  —  shown once, on a visitor's first visit
   --------------------------------------------------------------------- */
export const WELCOME = {
  message:
    "I'm a technology professional with experience in Java development, enterprise application support, " +
    "quality assurance and business analysis. This site is a quick tour of my work and how I work.",
  // The three small boxes under the message
  highlights: [
    { title: "Selected work", text: "Enterprise case studies and my part in them" },
    { title: "Experience",    text: "From Java development to QA at iCare" },
    { title: "Skills",        text: "Languages, frameworks, tools and testing" },
  ],
};


/* ---------------------------------------------------------------------
   3. QUICK FACTS  —  the row of small boxes for recruiters
   countTo: optional. If set, that number animates (counts up) on load.
   --------------------------------------------------------------------- */
/* ---------------------------------------------------------------------
   1d. 60-SECOND SUMMARY  —  the compact card behind the hero button
   One screen for busy recruiters. Keep every line true and short.
   --------------------------------------------------------------------- */
export const QUICK_VIEW = {
  title: "Lennon in 60 seconds",
  lead: "Production Support and Quality Analyst with three years of Java development behind me, working toward AI engineering.",
  rows: [
    { label: "Now",       value: "Production Support & Quality Analyst, iCare (since March 2026). Support four applications; raised 800+ tickets through testing and go-live." },
    { label: "Before",    value: "Application Systems Engineer, Fujitsu (2022 – 2025). Java, Spring Boot and PL/SQL on an enterprise system." },
    { label: "Strengths", value: "QA and testing (SIT, UAT, regression), production support, business analysis, process improvement" },
    { label: "Tools",     value: "Datadog, GitLab, Oracle SQL Developer, ticketing systems, AI-assisted development" },
    { label: "Next",      value: "AI engineering: learning machine learning and generative AI" },
    { label: "Based in",  value: "Manila, Philippines" },
  ],
};

export const QUICK_FACTS = [
  { label: "Current role",     value: "Support & Quality Analyst, iCare" },
  { label: "Java development", value: "3 years at Fujitsu", countTo: 3 },
];

/* ---------------------------------------------------------------------
   3b. ACHIEVEMENTS  —  the four cards under the hero
   value: the big number. label: what it counts. source: where it's from.
   Keep every number one you can explain in an interview.
   --------------------------------------------------------------------- */
export const ACHIEVEMENTS = [
  { value: "4",    label: "enterprise applications supported in production", source: "iCare" },
  { value: "800+", label: "testing and implementation tickets raised",        source: "iCare" },
  { value: "~180", label: "of 300+ tickets raised in the first go-live month", source: "iCare" },
  { value: "3 yrs", label: "Java and Spring Boot development",                 source: "Fujitsu" },
];


/* ---------------------------------------------------------------------
   3c. CASE STUDIES  —  three short stories: Situation, Action, Result, Tools
   Generic on purpose: no internal system names, screens, member data or
   business rules. Only facts you have confirmed.
   --------------------------------------------------------------------- */
export const CASE_STUDIES = [
  {
    title: "Production support for a new enterprise system",
    context: "iCare · 2026 – present",
    situation:
      "A new internal core system and three client-facing companion apps were going live, and issues had to be " +
      "validated and routed quickly for several departments.",
    action:
      "Tested the system for about two months of SIT before go-live, then supported go-live and post-launch: " +
      "creating, validating and investigating tickets, coordinating fixes with technical teams and verifying them.",
    result:
      "Raised 800+ tickets across testing and implementation, and approximately 180 of the 300+ tickets in the first " +
      "go-live month. Now supporting four applications in production.",
    tools: ["SIT", "UAT", "Regression testing", "Ticketing system", "Datadog"],
  },
  {
    title: "MAP application support",
    context: "iCare · Member Portal Association (MAP)",
    situation:
      "MAP is one of three client-facing companion apps used outside the company, so problems reach clients " +
      "directly and need a clear owner.",
    action:
      "Supported MAP through SIT, go-live and post-launch, then recently took the lead on its production support: " +
      "validating reported issues, investigating them and coordinating fixes with the technical team.",
    result:
      "One clear point of contact for MAP production issues, from first report to verified fix.",
    tools: ["Production support", "Issue investigation", "Ticketing system", "Datadog"],
  },
  {
    title: "Java and Spring Boot enhancements",
    context: "Fujitsu · Mar 2022 – Aug 2025",
    situation:
      "A client in the bakery industry needed its enterprise system enhanced and maintained to its own " +
      "requirements and quality standards.",
    action:
      "Developed and maintained application features in Java, Spring Boot and PL/SQL, used GitLab for source control, " +
      "handled deployments manually and documented system functionality for handover.",
    result:
      "Three years and five months of enhancement and maintenance work on a live enterprise system (March 2022 to August 2025), delivered to the client's requirements and quality standards.",
    tools: ["Java", "Spring Boot", "PL/SQL", "GitLab", "Technical documentation"],
  },
];


/* ---------------------------------------------------------------------
   4. PROJECTS  —  "Selected work" cards
   owner:  "Work project · Company" for things you did at a job, "Personal project" for your own.
   The FIRST project is shown larger, as the featured one.
   link:   optional URL (for example a GitHub repo). Empty = "Ask me about it".
   --------------------------------------------------------------------- */
export const PROJECTS = [
  {
    title: "Workflow improvements and wireframes",
    owner: "Work project · iCare · 2026 – present",
    description:
      "Turning enhancement requests and day-to-day pain points into clearer workflows: reviewing how a process runs today, " +
      "sketching the improved screens and steps, and cutting manual work that invites human error.",
    tags: ["Business analysis", "Wireframing", "Workflow design", "Process improvement"],
    myPart: "Analyst: workflow review, wireframes and improvement proposals, worked through with users and departments.",
    link: "",
  },
  {
    title: "This portfolio",
    owner: "Personal project · 2026",
    description:
      "A React site with 16 themes, visitor preferences (text size, motion, recruiter mode), a scroll-aware sidebar and a real-time chat backed by Supabase, where row-level " +
      "security keeps each visitor's conversation private. Deployed automatically with GitHub Actions.",
    // image: a screenshot in the public folder. imageAlt describes it for screen readers.
    image: "projects/portfolio.webp",
    imageAlt: "Screenshot of this portfolio's first screen on a computer, in the Charcoal theme",
    // Optional phone screenshot: the enlarged view then gets a Desktop / Mobile switch
    imageMobile: "projects/portfolio-mobile.webp",
    imageMobileAlt: "Screenshot of this portfolio's first screen on a phone, in the Charcoal theme",
    // Optional live address: shown in the browser bar of the enlarged view, with a "Visit site" button
    siteUrl: "https://johnlennoncaidoy.github.io/",
    tags: ["React", "Vite", "Tailwind CSS", "Supabase", "AI-assisted development"],
    myPart: "Planned, designed and shipped it, building with Claude Code as an AI pair programmer.",
    link: "https://github.com/johnlennoncaidoy/johnlennoncaidoy.github.io",
  },
  // TO ADD A PERSONAL PROJECT: copy this block, remove the two slashes, fill it in.
  // {
  //   title: "My project name",
  //   owner: "Personal",
  //   description: "One or two sentences about what it does.",
  //   tags: ["React", "TypeScript"],
  //   myPart: "Built it on my own.",
  //   link: "https://github.com/johnlennoncaidoy/your-repo",
  // },
];


/* ---------------------------------------------------------------------
   5. ABOUT ME
   --------------------------------------------------------------------- */
export const ABOUT = {
  lead:
    "I like understanding a system end to end: why the business needs it, how the code works, " +
    "and how to prove it works before people rely on it.",
  paragraphs: [
    "I spent three years at Fujitsu as an Application Systems Engineer, developing and enhancing a Java and Spring Boot " +
      "enterprise system for a client in the bakery industry, with PL/SQL, GitLab, manual deployments and technical documentation.",
    "Since March 2026 I've been a Production Support and Quality Analyst at Insular Health Care (iCare). I joined for about " +
      "two months of system integration testing before go-live, and now support four applications, the core system and three client-facing apps (recently leading " +
      "production support for one of them), test enhancements and fixes, and work with departments on requirements and better workflows.",
    "Before Fujitsu I worked in data, as a Data Encoder at PT&T and a Data Production Associate at Kantar.",
    "Long term, I want to specialise in AI engineering. I'm learning machine learning and generative AI and already use " +
      "AI-assisted development to prototype, but it's a direction I'm growing into, not professional experience yet.",
  ],
  // The list on the right. Leave value "" to show a placeholder.
  facts: [
    { label: "Based in",  value: "Manila, Philippines" },
    { label: "Education", value: "BS Computer Science, Access Computer and Technical Colleges (2015 – 2019)" },
    { label: "Training",  value: "OJT, Bureau of Internal Revenue (2019)" },
    { label: "Focus",     value: "Production support, QA, business analysis" },
    { label: "Currently", value: "iCare" },
    { label: "Strengths", value: "Analysis and problem solving" },
  ]
};


/* ---------------------------------------------------------------------
   5b. FOCUS  —  "Where I'm focused", shown at the bottom of About
   goal:  the main long-term interest (the big highlighted card)
   now:   things you're doing in your work today
   base:  areas backed by your work experience
   Keep each line short and true. Leave a list empty [] to hide it.
   --------------------------------------------------------------------- */
export const FOCUS = {
  goal: {
    tag: "Long-term goal",
    title: "AI Engineering",
    text: "The specialisation I'm working toward: putting AI to work inside real business systems. I'm learning it now, not yet working as an AI engineer, and already prototype with AI-assisted tools (this site is one).",
    items: [
      "Artificial intelligence & AI engineering",
      "Machine learning & generative AI",
      "Workflow automation",
      "Technical prototyping",
    ],
  },
  now: {
    title: "Doing now",
    items: [
      { name: "Workflow optimization & process improvement", text: "At iCare: reviewing how work flows, streamlining manual steps and leaving less room for human error." },
      { name: "UI/UX design & wireframing", text: "Wireframing improved screens and workflows for enhancement requests." },
    ],
  },
  base: {
    title: "Backed by experience",
    items: [
      { name: "Software engineering (SWE)", text: "About three years of Java and Spring Boot at Fujitsu." },
      { name: "Business analysis (BA)", text: "Requirements, stakeholders and improvement proposals at iCare." },
      { name: "Quality assurance (QA) & software testing", text: "Functional, UAT and regression testing at iCare." },
    ],
  },
};


/* ---------------------------------------------------------------------
   6. SKILLS  —  grouped, with no levels or percentages on purpose
   Each group is shown as a box of small "chips" with one PASS count.
   exploring: true  = shown with dashed chips, meaning "learning, not yet professional".
   --------------------------------------------------------------------- */
export const SKILL_GROUPS = [
  { title: "Production support",   note: "Live systems at iCare",
    items: ["Production troubleshooting", "Issue investigation", "Initial issue validation", "Ticket management", "Incident investigation", "Application monitoring", "Multi-department support", "Client-facing issue resolution", "Application maintenance"] },
  { title: "Quality assurance",    note: "Testing at iCare",
    items: ["System integration testing (SIT)", "UAT", "Functional testing", "Regression testing", "Power testing", "Defect investigation", "Defect reporting", "Fix verification"] },
  { title: "Development",          note: "Fujitsu and my studies",
    items: ["Java", "Spring Boot", "Spring MVC", "PL/SQL", "Maven", "JavaScript", "HTML", "CSS", "Tailwind CSS", "PHP", "Laravel", "C++", "OOP", "MVC"] },
  { title: "Tools and monitoring", note: "Daily workflow",
    items: ["Datadog (dashboards, RUM, Bits AI)", "Oracle SQL Developer", "GitLab", "GitHub", "Git", "Ticketing systems", "VS Code", "Eclipse", "AI-assisted development (Claude Code)", "Microsoft Excel"] },
  { title: "Process improvement",  note: "Requirements and workflows",
    items: ["Enhancement requests", "Requirements analysis", "Workflow analysis", "Workflow redesign", "Wireframing", "Stakeholder communication", "Technical documentation", "System enhancements", "Data interpretation"] },
  { title: "Currently learning", exploring: true,
    note: "Where I'm heading. Learning, not yet professional experience",
    items: ["AI engineering", "Machine learning", "Generative AI", "Workflow automation", "Continuous testing", "React"] },
];


/* ---------------------------------------------------------------------
   7. EXPERIENCE  —  your career timeline, NEWEST FIRST (current job at the top)
   company:   leave "" to show a dashed "Add company" box
   role:      job title
   duration:  how long you were there, e.g. "7 months"
   period:    optional dates, e.g. "March 2026 – Present"
   current:   true for the job you have now (highlighted, shown first)
   note:      optional one-line context
   focus:     key responsibilities, short phrases (only real ones)
   todo:      optional dashed placeholder for missing details
   --------------------------------------------------------------------- */
export const EXPERIENCE = [
  {
    company: "iCare (Insular Health Care, Inc.)",
    role: "Production Support & Quality Analyst",
    duration: "",
    period: "March 2026 – Present",
    current: true,
    note: "Production support for four applications, from SIT through go-live and beyond.",
    // stats: big numbers at the top of this job. highlights: what you do, short and true.
    stats: [
      { value: "4",     label: "applications I support in production" },
      { value: "800+",  label: "tickets raised in testing and implementation" },
      { value: "~180",  label: "of 300+ tickets in the first go-live month" },
      { value: "≤1 day", label: "turnaround on dependent enrollment" },
    ],
    highlights: [
      { title: "Production support", text: "Support four applications in production: the internal core system and three client-facing companion apps, HR Portal, Member Portal Association (MAP) and the iCare Mobile App." },
      { title: "Issue management", text: "Own production issues end to end: ticket creation, initial validation, investigation and coordination with technical teams." },
      { title: "Monitoring with Datadog", text: "Use Datadog to monitor applications and track performance: check dashboards, analyze user behavior with RUM and use Bits AI to support incident investigation." },
      { title: "Dependent enrollment", text: "Support dependent enrollment operations with a turnaround of one business day or less." },
      { title: "SIT to post-launch", text: "Took part in SIT, go-live and post-launch support across all four applications, so I can quickly identify and validate reported issues." },
      { title: "Power testing", text: "Validate the systems end to end, find defects, check enhancements and verify fixes." },
      { title: "Business analysis", text: "Take enhancement requests, review existing workflows and recommend changes that are easier to use and less prone to human error." },
      { title: "Workflow design", text: "Design wireframes, streamline manual processes and turn operational needs into practical system changes." },
      { title: "Cross-functional coordination", text: "Work with users, departments and technical teams to clarify issues and requirements and keep everyone updated." },
      { title: "MAP production support lead", text: "Recently took the lead on production support for the Member Portal Association (MAP) app." },
    ],
    focus: ["Production support", "Ticket management", "SIT", "UAT", "Quality assurance", "Datadog monitoring", "Business analysis"],
    todo: "",
  },
  {
    company: "Fujitsu",
    role: "Application Systems Engineer",
    duration: "3 years",
    period: "Mar 2022 – Oct 2025",
    note: "Enterprise system enhancement for a client in the bakery industry.",
    focus: ["Java development", "Spring Boot", "PL/SQL", "Application maintenance", "System enhancements",
            "GitLab", "Manual deployment", "Technical documentation"],
    // highlights: same facts as the CV, nothing added
    highlights: [
      { title: "Feature development", text: "Developed and maintained application features in Java, Spring Boot and PL/SQL, to client requirements and quality standards." },
      { title: "System enhancements", text: "Worked on an enterprise system enhancement project for a client in the bakery industry, from March 2022 to August 2025." },
      { title: "Source control and deployment", text: "Used GitLab for source control and handled deployments manually." },
      { title: "Documentation", text: "Documented system functionality for handover and future maintenance." },
    ],
    todo: "",
  },
  {
    company: "Kantar Group Media Company",
    role: "Data Production Associate",
    duration: "7 months",
    period: "Feb 2021 – Oct 2021",
    note: "",
    focus: ["Data processing", "Production operations", "Data analysis", "Statistical reports", "Cross-functional teamwork"],
    // highlights: same facts as the CV, nothing added
    highlights: [
      { title: "Data processing", text: "Processed data and supported day-to-day production operations." },
      { title: "Statistical reports", text: "Analyzed data and prepared statistical reports." },
      { title: "Teamwork", text: "Worked with cross-functional teams across data production." },
    ],
    todo: "",
  },
  {
    company: "PT&T (Philippine Telegraph and Telephone Corporation)",
    role: "Data Encoder",
    duration: "2 months",
    period: "Dec 2019 – Jan 2020",
    note: "First professional job.",
    focus: ["Data encoding", "Database maintenance", "Checking data against source documents"],
    // highlights: same facts as the CV, nothing added
    highlights: [
      { title: "Data encoding", text: "Encoded data accurately and consistently." },
      { title: "Database maintenance", text: "Maintained database records and kept them up to date." },
      { title: "Accuracy checks", text: "Checked entries against source documents to catch errors." },
    ],
    todo: "",
  },
];


/* ---------------------------------------------------------------------
   7b. PLAYBOOK  —  "How I handle issues" (interactive section)
   WORKFLOW: the stages of a production issue, from report to closure.
             Each stage: name, short summary, and the activities in it.
   INCIDENTS: SIMULATED examples (not real incidents, systems or people).
             They show how I work, using made-up details only. Each one
             is told stage by stage, following WORKFLOW.
   Keep these generic: no real system names, member data or business rules.
   --------------------------------------------------------------------- */
export const WORKFLOW = [
  {
    name: "Issue reported",
    summary: "A user or department reports a problem and a ticket is created.",
    activities: [
      "Create the ticket with clear steps, screenshots, time and who is affected",
      "Acknowledge the reporter so they know it's being handled",
      "Check for duplicate or related tickets",
    ],
  },
  {
    name: "Initial assessment",
    summary: "Confirm the issue is real and decide how urgent it is.",
    activities: [
      "Reproduce the issue with a test account or the reporter's steps",
      "Check how many users and which apps are affected",
      "Set priority by impact, and escalate right away if it's critical",
    ],
  },
  {
    name: "Investigation",
    summary: "Find where and why it happens, together with the technical team.",
    activities: [
      "Check monitoring in Datadog: dashboards, errors and real-user sessions (RUM)",
      "Narrow it down to a screen, a step or a recent change",
      "Share findings with developers and agree on a fix",
    ],
  },
  {
    name: "Validation",
    summary: "Test the fix before it reaches users.",
    activities: [
      "Verify the fix in the test environment with the original steps",
      "Run regression tests on related features so nothing else breaks",
      "Confirm the expected result with the business owner when needed",
    ],
  },
  {
    name: "Resolution",
    summary: "The fix goes live and is watched closely.",
    activities: [
      "Coordinate the release timing with the technical team",
      "Monitor the app after release for new errors",
      "Update the affected users and departments",
    ],
  },
  {
    name: "Closure",
    summary: "Close the loop and prevent it from happening again.",
    activities: [
      "Confirm with the reporter that it works, then close the ticket",
      "Document the cause and the fix for the team",
      "Raise an enhancement request if a process or screen invites the same error",
    ],
  },
];

/* Each incident walks through the six WORKFLOW stages, in the same order:
   stages[0] = Issue reported, [1] = Initial assessment, [2] = Investigation,
   [3] = Validation, [4] = Resolution, [5] = Closure.
   An entry can be one sentence (text) or a list of short lines.
   log: the ticket's activity log, one short line per stage (made-up times).
   TICKET_STATUS: the ticket's status at each stage. */
export const TICKET_STATUS = ["New", "Triaged", "Investigating", "Testing", "Resolved", "Closed"];

export const INCIDENTS = [
  {
    id: "login",
    title: "Members can't log in to the portal",
    severity: "High",
    app: "Member portal (fictional)",
    log: [
      "09:05 · Opened from 3 department reports",
      "09:20 · Reproduced, set to High, escalated",
      "10:10 · Login errors traced to release config",
      "13:30 · Fix verified in test, regression passed",
      "15:00 · Fix released, dashboards normal",
      "Next day · Closed after confirmation",
    ],
    stages: [
      "Right after a release, several members report \"invalid credentials\" on the member portal, even with the correct password. The mobile app still works.",
      [
        "Reproduced it with a test account: web login fails, mobile app works",
        "Members can't view benefits or send requests online, and calls to support go up",
        "Several departments affected at once, so it's set to high priority and escalated",
      ],
      [
        "Datadog RUM showed login errors starting right after the release time",
        "Tried two browsers and cleared sessions to rule out the user's side",
        "Shared the timeline and failing requests with developers, who traced it to a configuration change in the release",
      ],
      [
        "Tested the fix in the test environment: login, logout and password reset",
        "Regression-tested pages that need a signed-in member",
        "Confirmed with two departments using their test accounts",
      ],
      [
        "Fix released the same day",
        "Watched the dashboards afterwards: login errors back to normal",
        "Updated the affected departments",
      ],
      [
        "Tickets closed after the departments confirmed",
        "Cause and fix documented for the team",
        "Added a login check to the post-release test list",
      ],
    ],
  },
  {
    id: "member-info",
    title: "A member's details look wrong",
    severity: "Medium",
    app: "Member portal (fictional)",
    log: [
      "10:40 · Opened from a member's report",
      "11:00 · Mismatch confirmed, set to Medium",
      "13:15 · Delayed update found, 5 records affected",
      "Next day · Records re-checked in test",
      "Next day · Records refreshed in production",
      "Day 3 · Closed, enhancement request raised",
    ],
    stages: [
      "A member sees a misspelled name and an old address in the portal, while the details in the core system are correct.",
      [
        "Confirmed the mismatch by comparing the portal with the core system (read-only)",
        "One member reported it, but records updated the same day might be affected too",
        "Medium priority: no service blocked, but wrong details erode trust",
      ],
      [
        "Found the portal still showed the version from before a recent update",
        "Checked other records updated the same day: a handful had the same delay",
        "Shared the list with developers to find why the update didn't come through",
      ],
      [
        "Developers re-ran the update for the affected records in the test environment first",
        "Checked each affected record against the core system",
      ],
      [
        "Records refreshed in production",
        "Confirmed the corrected details with the member's department",
      ],
      [
        "Ticket closed and documented",
        "Raised an enhancement request for an alert when updates don't come through",
      ],
    ],
  },
  {
    id: "dependent",
    title: "A newly enrolled dependent has no coverage",
    severity: "High",
    app: "HR portal (fictional)",
    log: [
      "08:50 · Opened from an employee's report",
      "09:00 · Set to High (1-day turnaround)",
      "09:40 · Request stuck at an approval step",
      "11:30 · Coverage checked in the mobile app",
      "11:45 · Coverage active, employee updated",
      "Same day · Closed, notification fix scheduled",
    ],
    stages: [
      "An employee enrolled their newborn through the HR portal, but the dependent doesn't show up as covered in the mobile app.",
      [
        "The family can't use the dependent's coverage until it's fixed",
        "Time-sensitive: dependent enrollment has a one-business-day turnaround, so it's high priority",
      ],
      [
        "Traced the request: submitted correctly, but stuck waiting for an approval step",
        "Found the approver didn't get a notification for this request type",
      ],
      [
        "Once approved, checked that coverage shows in the mobile app",
        "Tested the notification for this request type in the test environment",
      ],
      [
        "Coverage visible within the turnaround time",
        "Employee updated that the dependent is now covered",
      ],
      [
        "Ticket closed and documented",
        "Notification fix scheduled, plus a status label so employees can see pending steps",
      ],
    ],
  },
];


/* ---------------------------------------------------------------------
   8. CONTACT
   type: "link" opens a website, "email" opens the mail app,
         "file" downloads a file (put the PDF in the public folder,
         then write "your-file.pdf").
   Leave value "" to show a placeholder.
   --------------------------------------------------------------------- */
export const CONTACT = {
  heading: "Let's talk.",
  text:
    "The quickest way to reach me is email or LinkedIn. My CV has the full details. " +
    "If you prefer, you can also leave a message in the chat on this site.",
  // Order matters: the first three are the main ways to reach you.
  // type "chat" is shown last, as a secondary option.
  links: [
    { label: "Email",    type: "email", value: "johnlennon.caidoy8@gmail.com" },
    { label: "LinkedIn", type: "link",  value: "https://www.linkedin.com/in/john-lennon-caidoy-719990271", text: "linkedin.com/in/john-lennon-caidoy" },
    { label: "CV",       type: "file",  value: "John-Lennon-Caidoy-CV.pdf", text: "Download CV (PDF)" },
    { label: "GitHub",   type: "link",  value: "https://github.com/johnlennoncaidoy", text: "github.com/johnlennoncaidoy" },
    { label: "Chat",     type: "chat",  value: "open", text: "Leave a message on this site" },
  ],
};

