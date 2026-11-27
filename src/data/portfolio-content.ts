export const profile = {
  name: "Suhud Ayodeji Yekini",
  title: "Software & Data Systems Engineer",
  location: "London, UK",
  headline: "Building software systems that solve real-world problems.",
  summary:
    "I build full-stack applications, backend systems and data-driven solutions. From designing APIs and data models to developing complete applications and automating complex workflows, I enjoy turning challenging problems into practical, reliable software.",
  about: [
    "I'm a Software & Data Systems Engineer based in London, interested in building applications and systems that make complex processes simpler and more effective.",
    "My experience spans full-stack development, backend engineering, data processing and automation. I've worked on operational analytics systems in a professional environment while independently developing SaaS products involving multi-tenancy, authentication, permissions, database modelling and application architecture.",
    "I enjoy tackling unfamiliar technical challenges, understanding how systems work beneath the surface and continuously improving the way I approach engineering. Good engineering is not just about writing code; it's about understanding the problem, making thoughtful decisions and building solutions that are reliable, maintainable and useful.",
  ],
  tagline: "Evolving through Technology, Code, Motivation and Fitness.",
};

export const saasProjects = [
  {
    name: "SuSchool",
    type: "School Management SaaS",
    description:
      "An actively developed school management SaaS designed to adapt functionality and costs to the needs of different educational institutions.",
    highlights: [
      "Designed a modular feature architecture for selectively enabled organisational functionality.",
      "Built role, permission and curriculum-aware access workflows, with staff access scoped to managed curriculum structures.",
      "Developed domain workflows across students, enrolment, attendance, staff, curriculum and organisational management.",
      "Working on real-time updates, offline support and tests for business logic and reusable components.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Socket.IO",
      "TanStack Query",
      "Redux",
      "Vitest",
      "React Testing Library",
      "Docker",
      "Firebase",
    ],
    statusNote:
      "Active development. This is a private repository. Contact me for questions regarding access.",
    repositories: [
      {
        label: "Private Frontend",
        url: "https://github.com/SuhudAlyeqeenDotGithub/suschool-frontend",
      },
      {
        label: "Private Backend",
        url: "https://github.com/SuhudAlyeqeenDotGithub/suschool-backend",
      },
    ],
  },
  {
    name: "Gleynr",
    type: "Building Analytics SaaS",
    description:
      "An in-development multi-tenant analytics product concept for turning building sensor events into operational insights, including visit and footfall analytics across sites.",
    highlights: [
      "Designing event and visit-counting models, organisation-level isolation and timestamped data queries.",
      "Developing organisation, site and user workflows with role and site-level permission concepts.",
      "Exploring a modular dashboard and subscription structure combining plans with site capacity and usage.",
      "The frontend includes interactive prototype workflows; much of its dashboard state is local demonstration data.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "TanStack Query",
      "Docker",
      "Firebase",
    ],
    statusNote:
      "Active development. This is a private repository. Contact me for questions regarding access.",
    repositories: [
      {
        label: "Private Frontend",
        url: "https://github.com/SuhudAlyeqeenDotGithub/gleynr-frontend",
      },
      {
        label: "Private Backend",
        url: "https://github.com/SuhudAlyeqeenDotGithub/gleynr-backend",
      },
    ],
  },
];

export const caseStudy = {
  title: "Turning Operational Sensor Data into Actionable Insights",
  summary:
    "A full-stack analytics dashboard that transforms operational sensor events into aggregated, filterable visit insights for multiple commercial office sites.",
  technologies: ["Next.js", "TypeScript", "Firebase", "TanStack Query"],
  sections: [
    {
      title: "The challenge",
      description:
        "Operational sensor events needed to become useful views of activity across dates, floors and facilities, replacing fragmented spreadsheet-led analysis with a tool internal teams and clients could use.",
    },
    {
      title: "Data workflow and decisions",
      description:
        "The application transforms event data into visit counts and derived date, floor, facility, hour and category summaries. Filters and cached queries support changing the reporting view without exposing client or site identities.",
    },
    {
      title: "Dashboard and outcomes",
      description:
        "The dashboard provides KPI summaries, trends, distribution charts and tables, alongside configurable visit-threshold analysis. Chart and table views support inspecting and exporting results.",
    },
  ],
  outcome:
    "The work gave internal teams and clients a dedicated way to inspect operational visit patterns. Separately, automation reduced one data-processing workflow to under 10 minutes and saved at least 15 working hours per month.",
};

export const otherProjects = [
  {
    name: "Task Management App",
    status: "Personal project",
    description:
      "A full-stack task manager with account registration and login, JWT-authenticated task endpoints, and interfaces for creating, viewing, editing and deleting tasks. Some dashboard and task content in the repository is sample/demo data; real-time collaboration is not claimed.",
    technologies: [
      "React",
      "Express.js",
      "Redux",
      "Node.js",
      "MongoDB",
      "Mongoose",
    ],
    repository:
      "https://github.com/SuhudAlyeqeenDotGithub/Al-Yeqeen-Task-Tracker-App",
    image: "/taskapp.png",
  },
  {
    name: "Portfolio Assistant",
    status: "Supporting project",
    description:
      "A locally powered portfolio assistant that matches visitor questions to maintained information about my professional background and engineering projects.",
    technologies: ["Next.js", "TypeScript"],
    repository:
      "https://github.com/SuhudAlyeqeenDotGithub/SuhudAyodejiYekiniPortfolio",
    image: "/suhudbot.png",
  },
  {
    name: "Al-Yeqeen Uplift / Core Values App",
    status: "Earlier personal project",
    description:
      "A personal project centred on values, motivation and reflection. It is retained from the earlier portfolio without making claims about unverified feature completeness.",
    technologies: ["Next.js", "Express.js", "Mongoose"],
    repository:
      "https://github.com/SuhudAlyeqeenDotGithub/Alyeqeen-Uplift-FrontEnd",
    image: "/affirmationapp.png",
  },
  {
    name: "Blog CMS",
    status: "Earlier portfolio project",
    description:
      "A blogging and content-management project retained from the previous portfolio. Its repository was not available for feature verification, so specific implementation claims are omitted.",
    technologies: [],
    image: "/portfolioimage.png",
  },
];

export const experience = [
  {
    title: "Data Analyst & Data System Developer",
    period: "Sep 2024 – Present",
    location: "London, UK",
  },
  {
    title: "IT Data Executive",
    period: "Aug 2024 – Nov 2024",
    location: "London, UK",
  },
];

export const automationWork = [
  "Automated transformations of operational records into structured datasets for analysis of cleaning activity and footfall.",
  "Reduced a manual data-processing workflow to under 10 minutes, saving at least 15 working hours per month.",
  "Automated file-ownership audits and streamlined Google Slides-to-PDF reporting; the combined reporting workflow went from four days to approximately two hours (about 95% less time).",
];

export const skillGroups = [
  { name: "Languages", skills: ["JavaScript", "TypeScript", "Python"] },
  {
    name: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "TanStack Query", "Redux"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "Socket.IO"],
  },
  {
    name: "Data & Cloud",
    skills: ["MongoDB", "PostgreSQL", "Mongoose", "Firebase"],
  },
  {
    name: "Testing",
    skills: [
      "Vitest",
      "React Testing Library",
      "Unit Testing",
      "Component Testing",
    ],
  },
  {
    name: "Tools & Libraries",
    skills: [
      "Zod",
      "Pydantic",
      "Alembic",
      "Google Apps Script",
      "GitHub Copilot",
      "Vercel V0",
    ],
  },
  {
    name: "Engineering Concepts",
    skills: [
      "SaaS Architecture",
      "Database Design",
      "System Design",
      "Authentication",
      "Role-Based Access Control (RBAC)",
    ],
  },
  {
    name: "DevOps & Deployment",
    skills: ["Docker", "Google Cloud", "Vercel"],
  },
];

export const education = [
  {
    name: "BTEC Level 3 National Extended Diploma in Information Technology",
    grade: "DDD",
    period: "Sep 2022 – Jul 2024",
  },
  { name: "GCSE Mathematics", grade: "Grade 5", period: "Aug 2022" },
  { name: "GCSE English", grade: "Grade 6", period: "Aug 2022" },
];

export const recognition = [
  {
    name: "Student Governor & Ambassador · Newham College",
    period: "2022 – 2024",
  },
  { name: "Jack Petchey Award", period: "2021" },
];

export const socialLinks = [
  {
    label: "Email · alyekeeniy@gmail.com",
    href: "mailto:alyekeeniy@gmail.com",
    icon: "email",
  },
  {
    label: "GitHub · SuhudAlyeqeenDotGithub",
    href: "https://github.com/SuhudAlyeqeenDotGithub?tab=repositories",
    icon: "github",
    external: true,
  },
  {
    label: "LinkedIn · Suhud Ayodeji Yekini",
    href: "https://www.linkedin.com/in/suhud-yekini-a78330234/",
    icon: "linkedin",
    external: true,
  },
  {
    label: "Website · Portfolio",
    href: "https://suhud-ayodeji-yekini-portfolio.vercel.app/",
    icon: "website",
    external: true,
  },
  {
    label: "X · @SuhudA_official",
    href: "https://x.com/SuhudA_official",
    icon: "website",
    external: true,
  },
  {
    label: "Instagram · @suhuda_official",
    href: "https://www.instagram.com/suhuda_official/",
    icon: "website",
    external: true,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61582986790737",
    icon: "website",
    external: true,
  },
];
