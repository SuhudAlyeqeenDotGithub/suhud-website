import {
  automationWork,
  caseStudy,
  education,
  experience,
  otherProjects,
  profile,
  recognition,
  saasProjects,
  skillGroups,
  socialLinks,
} from "../data/portfolio-content";

export type AssistantIntentId =
  | "background"
  | "approach"
  | "languages"
  | "frontend-skills"
  | "backend-skills"
  | "data-skills"
  | "testing-skills"
  | "professional-experience"
  | "analytics-case-study"
  | "automation"
  | "business-problems"
  | "suschool"
  | "gleynr"
  | "project-comparison"
  | "projects-in-development"
  | "other-projects"
  | "education"
  | "contact";

export interface AssistantIntent {
  id: AssistantIntentId;
  category: string;
  phrases: readonly string[];
  keywords: readonly string[];
  answer: string;
  suggestions: readonly string[];
}

const skillList = (category: string) =>
  skillGroups.find((group) => group.name === category)?.skills.join(", ") ?? "";

const projectAnswer = (projectName: string) => {
  const project = saasProjects.find((item) => item.name === projectName);
  if (!project) return "I do not have verified information about that project.";

  return `${project.description} ${project.highlights.join(" ")} Technologies: ${project.technologies.join(", ")}. ${project.statusNote}`;
};

const rolesDescription = experience
  .map((role) => `${role.title} (${role.period})`)
  .join(" and ");

export const chatbotKnowledge = {
  profile,
  skills: skillGroups,
  professionalExperience: experience,
  principleCleaningServices: {
    caseStudy,
    automationWork,
  },
  projects: {
    saas: saasProjects,
    other: otherProjects,
  },
  education,
  recognition,
  contact: socialLinks.filter((link) =>
    ["email", "github", "linkedin"].includes(link.icon),
  ),
} as const;

export const assistantIntents: readonly AssistantIntent[] = [
  {
    id: "background",
    category: "Professional background",
    phrases: [
      "who is suhud",
      "tell me about suhud",
      "tell me about his background",
      "what is his background",
      "what does suhud do",
    ],
    keywords: ["background", "software engineer", "data systems", "based"],
    answer: `${profile.name} is a ${profile.title} based in ${profile.location}. ${profile.summary}`,
    suggestions: [
      "What is his approach to engineering?",
      "What does he do at Principle Cleaning Services?",
      "Which projects are in development?",
    ],
  },
  {
    id: "approach",
    category: "Engineering approach",
    phrases: [
      "what is his approach to software engineering",
      "how does he approach engineering",
      "what does he specialise in",
      "what does he specialize in",
      "what does he focus on",
    ],
    keywords: ["approach", "specialise", "specialize", "engineering focus"],
    answer: `${profile.about[2]} His interests span full-stack applications, backend systems, data processing, system design and automation.`,
    suggestions: [
      "What programming languages does he use?",
      "Tell me about his professional experience.",
    ],
  },
  {
    id: "languages",
    category: "Technical skills · Languages",
    phrases: [
      "what programming languages does he use",
      "which languages does he know",
      "does he work with python",
      "can he use python",
    ],
    keywords: ["programming languages", "javascript", "typescript", "python"],
    answer: `The portfolio lists these languages: ${skillList("Languages")}. Python is part of the stack being developed for Gleynr's backend.`,
    suggestions: [
      "What backend frameworks does he use?",
      "What databases has he worked with?",
    ],
  },
  {
    id: "frontend-skills",
    category: "Technical skills · Frontend",
    phrases: [
      "does he have experience with react and next.js",
      "what frontend technologies does he use",
      "what frontend frameworks does he know",
    ],
    keywords: [
      "frontend",
      "react",
      "next.js",
      "tailwind",
      "tanstack query",
      "redux",
    ],
    answer: `The portfolio lists these frontend technologies: ${skillList("Frontend")}.`,
    suggestions: [
      "What backend frameworks does he use?",
      "Which projects use React and Next.js?",
    ],
  },
  {
    id: "backend-skills",
    category: "Technical skills · Backend",
    phrases: [
      "what backend frameworks does he know",
      "what backend frameworks does he use",
      "what does he use for backend development",
    ],
    keywords: [
      "backend",
      "framework",
      "frameworks",
      "fastapi",
      "express.js",
      "node.js",
      "rest api",
      "socket.io",
    ],
    answer: `The portfolio lists these backend technologies: ${skillList("Backend")}. FastAPI is part of the Gleynr backend stack currently in development.`,
    suggestions: [
      "What databases has he worked with?",
      "Tell me about Gleynr.",
    ],
  },
  {
    id: "data-skills",
    category: "Technical skills · Data and cloud",
    phrases: [
      "what databases has he worked with",
      "which databases does he use",
      "what data technologies does he know",
    ],
    keywords: [
      "database",
      "databases",
      "mongodb",
      "postgresql",
      "mongoose",
      "firebase",
      "firestore",
    ],
    answer: `The portfolio lists these data and cloud technologies: ${skillList("Data & Cloud")}. MongoDB is listed for SuSchool; PostgreSQL is part of the Gleynr backend stack currently in development.`,
    suggestions: ["What is SuSchool?", "Tell me about Gleynr."],
  },
  {
    id: "testing-skills",
    category: "Technical skills · Testing",
    phrases: [
      "what testing tools does he use",
      "does he write tests",
      "what testing experience does he have",
    ],
    keywords: [
      "testing",
      "vitest",
      "react testing library",
      "unit tests",
      "component tests",
    ],
    answer: `The portfolio lists ${skillList("Testing")}. Unit and component testing are areas of ongoing work for SuSchool.`,
    suggestions: [
      "What is SuSchool?",
      "What other engineering tools does he use?",
    ],
  },
  {
    id: "professional-experience",
    category: "Professional experience",
    phrases: [
      "tell me about his work at principle cleaning services",
      "what is his professional experience",
      "where has he worked",
      "what does he do at principle",
    ],
    keywords: [
      "principle",
      "professional experience",
      "employment",
      "work experience",
    ],
    answer: `At Principle Cleaning Services, Suhud works on operational analytics, data systems and automation. His listed roles are ${rolesDescription}. The work supports analysis of cleaning activity and footfall across commercial office sites.`,
    suggestions: [
      "What analytics systems has he built?",
      "What automation work has he done?",
    ],
  },
  {
    id: "analytics-case-study",
    category: "Principle Cleaning Services · Analytics",
    phrases: [
      "what analytics systems has he built",
      "tell me about the toilet visits dashboard",
      "tell me about his sensor analytics work",
      "what is the operational analytics case study",
    ],
    keywords: [
      "analytics dashboard",
      "sensor data",
      "toilet visits",
      "visit insights",
      "footfall analytics",
    ],
    answer: `${caseStudy.summary} ${caseStudy.sections.map((section) => section.description).join(" ")} Technologies: ${caseStudy.technologies.join(", ")}. Client and site details are kept anonymous.`,
    suggestions: [
      "What automation work has he done?",
      "What business problems has he solved?",
    ],
  },
  {
    id: "automation",
    category: "Principle Cleaning Services · Automation",
    phrases: [
      "what automation work has he done",
      "how has he automated reporting",
      "what google apps script work has he done",
    ],
    keywords: [
      "automation",
      "apps script",
      "google sheets",
      "file ownership",
      "slides to pdf",
      "reporting workflow",
    ],
    answer: automationWork.join(" "),
    suggestions: [
      "What analytics systems has he built?",
      "What business problems has he solved?",
    ],
  },
  {
    id: "business-problems",
    category: "Professional experience · Outcomes",
    phrases: [
      "what business problems has he solved",
      "what problems has he worked on",
      "what impact has his work had",
    ],
    keywords: [
      "business problem",
      "business problems",
      "operational problem",
      "impact",
      "time saved",
    ],
    answer: `${caseStudy.summary} His automation work also reduced a manual data-processing workflow to under 10 minutes, saving at least 15 working hours per month. A reporting workflow went from four days to approximately two hours.`,
    suggestions: [
      "Tell me about his professional experience.",
      "What automation work has he done?",
    ],
  },
  {
    id: "suschool",
    category: "Personal project · SuSchool",
    phrases: [
      "what is suschool",
      "tell me about suschool",
      "how does suschool work",
      "what database does suschool use",
      "which database does suschool use",
    ],
    keywords: [
      "suschool",
      "school management",
      "school saas",
      "curriculum access",
    ],
    answer: projectAnswer("SuSchool"),
    suggestions: [
      "Which features are still in development?",
      "What is the difference between SuSchool and Gleynr?",
      "What is SuSchool's technology stack?",
    ],
  },
  {
    id: "gleynr",
    category: "Personal project · Gleynr",
    phrases: [
      "what is gleynr",
      "tell me about gleynr",
      "how does gleynr work",
      "what database does gleynr use",
      "which database does gleynr use",
    ],
    keywords: [
      "gleynr",
      "building analytics",
      "sensor events",
      "multi-tenant analytics",
    ],
    answer: projectAnswer("Gleynr"),
    suggestions: [
      "Which features are still in development?",
      "What is the difference between SuSchool and Gleynr?",
      "What is Gleynr's technology stack?",
    ],
  },
  {
    id: "project-comparison",
    category: "Personal projects · Comparison",
    phrases: [
      "what is the difference between suschool and gleynr",
      "compare suschool and gleynr",
      "how are suschool and gleynr different",
    ],
    keywords: [
      "difference between suschool and gleynr",
      "compare suschool gleynr",
    ],
    answer:
      "SuSchool is a school-management SaaS focused on education workflows such as curriculum, enrolment and attendance. Gleynr is a building-analytics SaaS concept focused on sensor events, visit analytics and multiple sites. Both are personal projects in development, not launched products.",
    suggestions: ["Tell me about SuSchool.", "Tell me about Gleynr."],
  },
  {
    id: "projects-in-development",
    category: "Personal projects · In development",
    phrases: [
      "which projects are currently in development",
      "what projects is he developing",
      "what is he currently building",
    ],
    keywords: [
      "in development",
      "currently building",
      "active projects",
      "ongoing projects",
    ],
    answer: `The main SaaS projects currently in development are ${saasProjects.map((project) => `${project.name} (${project.type})`).join(" and ")}. Neither is presented as launched. ${saasProjects.map((project) => project.statusNote).join(" ")}`,
    suggestions: ["What is SuSchool?", "Tell me about Gleynr."],
  },
  {
    id: "other-projects",
    category: "Personal projects · Other",
    phrases: [
      "what other projects has he built",
      "what other projects has suhud worked on",
      "tell me about his older projects",
    ],
    keywords: [
      "other projects",
      "older projects",
      "task management app",
      "blog cms",
      "uplift",
    ],
    answer: otherProjects
      .map((project) => `${project.name}: ${project.description}`)
      .join(" "),
    suggestions: [
      "Which projects are in development?",
      "What is the portfolio assistant?",
    ],
  },
  {
    id: "education",
    category: "Education and qualifications",
    phrases: [
      "what did he study",
      "what are his qualifications",
      "where did he study",
      "tell me about his education",
    ],
    keywords: [
      "education",
      "qualification",
      "qualifications",
      "btec",
      "gcse",
      "newham college",
    ],
    answer: `Suhud studied at Newham College London (2020–2024). ${education.map((item) => `${item.name}: ${item.grade} (${item.period})`).join("; ")} Recognition includes ${recognition.map((item) => `${item.name} (${item.period})`).join(" and ")}.`,
    suggestions: [
      "Tell me about his professional experience.",
      "How can I contact him?",
    ],
  },
  {
    id: "contact",
    category: "Contact information",
    phrases: [
      "how can i contact him",
      "how can i connect with him professionally",
      "where can i find his github",
      "how do i reach suhud",
    ],
    keywords: [
      "contact",
      "email",
      "github",
      "linkedin",
      "connect professionally",
    ],
    answer:
      "You can email Suhud or connect through his GitHub, LinkedIn or portfolio website.",
    suggestions: ["What does he specialise in?", "Tell me about his projects."],
  },
];

export const assistantFallback =
  "I don't have that information available at the moment. You can explore my projects or contact me directly if you'd like to know more.";

export const assistantLongQuestionReply =
  "That question is a little long for this assistant. Please shorten it to 1,000 characters or fewer and try again.";

export const assistantWelcomeSuggestions = [
  "Who is Suhud?",
  "What is SuSchool?",
  "Tell me about his work at Principle Cleaning Services.",
  "What programming languages does he use?",
];
