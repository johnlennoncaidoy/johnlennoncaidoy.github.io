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
  headline:
    "Production Support and Quality Analyst with about three years of Java development behind me. " +
    "I connect business needs to working, well-tested enterprise systems, from requirements through code, testing and support.",
  // A short, bold one-liner shown under your name
  pitch: "I find the *bug* before your users do.", // words between *stars* get a marker highlight
  // Your photo (put files in the public folder). webp is smaller; jpg is the backup for old browsers.
  photo: "lennon.jpg",
  photoWebp: "lennon.webp",
  // Your CV in the public folder (the hero and Contact link to it). "" hides the hero link.
  cvFile: "John-Lennon-Caidoy-CV.pdf",
  photoAlt: "Portrait of Lennon in a dark suit",
  // The small green-dot badge on your photo. Leave "" to hide it.
  availability: "Open to new roles",
  githubUrl: "https://github.com/jolensss",
  githubLabel: "github.com/jolensss",
  // Small note in the footer about how the site was made. Leave "" to hide it.
  colophon: "Built with React, Vite and Tailwind CSS, with help from Claude Code.",
};


/* ---------------------------------------------------------------------
   1b. TERMINAL INTRO  —  lines typed out in the little terminal in the hero
   Start a line with "$ " to make it look like a command.
   type: "info", "ok" or "warn" colours the tag at the start.
   --------------------------------------------------------------------- */
export const TERMINAL_LINES = [
  { text: "$ whoami" },
  { tag: "INFO", type: "info", text: "Lennon: Java developer turned Production Support & QA" },
  { tag: "INFO", type: "info", text: "Experience: Fujitsu, iCare" },
  { tag: "WARN", type: "warn", text: "Bugs don't last long around here" },
  { tag: " OK ", type: "ok",   text: "Ready for the next role" },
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
export const QUICK_FACTS = [
  { label: "Role",             value: "Support and QA Analyst" },
  { label: "Java development", value: "About 3 years", countTo: 3 },
  { label: "Current",          value: "iCare" },
  { label: "Interested in",    value: "SWE, DevOps, BA, AI" },
];


/* ---------------------------------------------------------------------
   4. PROJECTS  —  "Selected work" cards
   owner:  "Company-owned" for work projects, "Personal" for your own.
   The FIRST project is shown larger, as the featured one.
   link:   optional URL (for example a GitHub repo). Empty = "Ask me about it".
   --------------------------------------------------------------------- */
export const PROJECTS = [
  {
    title: "Enterprise system enhancement for the bakery industry",
    owner: "Company-owned · Fujitsu · Mar 2022 – Aug 2025",
    description:
      "Enhancement and maintenance of a Java enterprise system for a client in the bakery industry, " +
      "following the client's requirements and quality standards.",
    tags: ["Java", "Spring Boot", "PL/SQL", "GitLab"],
    myPart: "Application Systems Engineer: development, maintenance and technical documentation.",
    link: "",
  },
  {
    title: "Healthcare release validation",
    owner: "Company-owned",
    description:
      "Testing and validating releases across internal enterprise systems, an HR portal and a mobile app, " +
      "from functional testing and UAT to production checks.",
    tags: ["Functional testing", "UAT", "Regression testing"],
    myPart: "Quality analyst: test execution, defect documentation and release validation.",
    link: "",
  },
  {
    title: "Production issue investigation",
    owner: "Company-owned",
    description:
      "Investigating issues reported in production, reproducing them, documenting findings and coordinating " +
      "with developers and stakeholders until they are resolved.",
    tags: ["Issue analysis", "Documentation", "Coordination"],
    myPart: "Production support: investigation, reproduction and follow-through.",
    link: "",
  },
  {
    title: "Requirements and workflow improvements",
    owner: "Company-owned",
    description:
      "Reviewing business requirements and existing workflows, and proposing clearer steps and system " +
      "enhancements focused on the people who use them.",
    tags: ["Requirements analysis", "Process improvement"],
    myPart: "Analyst: requirement review and improvement proposals.",
    link: "",
  },
  // TO ADD A PERSONAL PROJECT: copy this block, remove the two slashes, fill it in.
  // {
  //   title: "My project name",
  //   owner: "Personal",
  //   description: "One or two sentences about what it does.",
  //   tags: ["React", "TypeScript"],
  //   myPart: "Built it on my own.",
  //   link: "https://github.com/jolensss/your-repo",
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
    "I started in data production and data encoding, then spent about three years as an Application Systems " +
      "Engineer and Java developer, developing and enhancing an enterprise system for a client in the bakery industry.",
    "Since March 2026 I've been a Production Support and Quality Analyst at Insular Health Care (iCare), " +
      "investigating production issues, testing releases and working with stakeholders on requirements and workflow improvements.",
    "Next, I want to grow toward software engineering, DevOps, systems and business analysis, and practical uses of AI.",
  ],
  // The list on the right. Leave value "" to show a placeholder.
  facts: [
    { label: "Based in",  value: "Manila, Philippines" },
    { label: "Education", value: "BS Computer Science, Access Computer and Technical Colleges (2015 – 2019)" },
    { label: "Focus",     value: "Enterprise apps, QA, analysis" },
    { label: "Currently", value: "iCare" },
    { label: "Strengths", value: "Analysis and problem solving" },
  ],
};


/* ---------------------------------------------------------------------
   6. SKILLS  —  grouped, with no levels or percentages on purpose
   exploring: true  = shown with dashed chips, meaning "learning, not yet professional".
   --------------------------------------------------------------------- */
export const SKILL_GROUPS = [
  { title: "Languages",            note: "Programming languages", items: ["Java", "JavaScript", "TypeScript", "PL/SQL", "C++", "PHP"] },
  { title: "Frontend",             note: "Frameworks and styling", items: ["ReactJS", "AngularJS", "HTML", "CSS", "Tailwind CSS", "Laravel"] },
  { title: "Backend and build",    note: "Java ecosystem",         items: ["Spring Boot", "Spring MVC", "Maven"] },
  { title: "Concepts",             note: "How I structure code",   items: ["OOP", "MVC", "Reusable components", "Application architecture"] },
  { title: "Tools",                note: "Daily workflow",         items: ["Git", "GitHub", "GitLab", "VS Code", "Eclipse", "Visual Studio", "Oracle SQL Developer"] },
  { title: "Quality and analysis", note: "Testing and business work",
    items: ["Functional testing", "UAT", "Regression testing", "Requirements analysis", "Technical documentation", "Business process improvement",
      "Statistical data analysis", "Data interpretation", "Microsoft Excel"] },
  { title: "Exploring next", exploring: true,
    note: "Career interests I'm learning toward, not yet professional experience",
    items: ["DevOps", "Systems analysis", "Artificial intelligence"] },
];


/* ---------------------------------------------------------------------
   7. EXPERIENCE  —  your career timeline, OLDEST FIRST
   company:   leave "" to show a dashed "Add company" box
   role:      job title
   duration:  how long you were there, e.g. "7 months"
   period:    optional dates, e.g. "March 2026 – Present"
   current:   true for the job you have now (highlighted, shown last)
   note:      optional one-line context
   focus:     key responsibilities, short phrases (only real ones)
   todo:      optional dashed placeholder for missing details
   --------------------------------------------------------------------- */
export const EXPERIENCE = [
  {
    company: "Bureau of Internal Revenue",
    role: "OJT Encoder",
    duration: "3 months",
    period: "Jan 2019 – Mar 2019",
    note: "On-the-job training during college.",
    focus: ["Database management support", "Records digitization"],
    todo: "",
  },
  {
    company: "PT&T (Philippine Telegraph and Telephone Corporation)",
    role: "Data Encoder",
    duration: "2 months",
    period: "Dec 2019 – Jan 2020",
    note: "First professional job.",
    focus: ["Data encoding", "Database maintenance", "Checking data against source documents"],
    todo: "",
  },
  {
    company: "Kantar Group Media Company",
    role: "Data Production Associate",
    duration: "7 months",
    period: "Feb 2021 – Oct 2021",
    note: "",
    focus: ["Data processing", "Production operations", "Data analysis", "Statistical reports", "Cross-functional teamwork"],
    todo: "",
  },
  {
    company: "Fujitsu",
    role: "Application Systems Engineer",
    duration: "3 years",
    period: "Mar 2022 – Oct 2025",
    note: "",
    focus: ["Java development", "Legacy systems", "Application maintenance", "Enterprise systems",
            "Spring Boot", "PL/SQL", "GitLab and CI/CD", "Technical documentation"],
    todo: "",
  },
  {
    company: "iCare (Insular Health Care, Inc.)",
    role: "Production Support & Quality Analyst",
    duration: "",
    period: "March 2026 – Present",
    current: true,
    note: "",
    focus: ["Production support", "Quality assurance", "UAT", "Business analysis", "Issue investigation", "System enhancements"],
    todo: "",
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
    "Open to roles in software engineering, QA, systems and business analysis. " +
    "The quickest way to reach me is by email.",
  links: [
    { label: "GitHub",   type: "link",  value: "https://github.com/jolensss", text: "github.com/jolensss" },
    { label: "Email",    type: "email", value: "johnlennon.caidoy8@gmail.com" },
    { label: "LinkedIn", type: "link",  value: "https://www.linkedin.com/in/john-lennon-caidoy-719990271", text: "linkedin.com/in/john-lennon-caidoy" },
    { label: "CV",       type: "file",  value: "John-Lennon-Caidoy-CV.pdf", text: "Download CV (PDF)" },
  ],
};

