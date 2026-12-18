import {
  aeon,
  bankIslam,
  denso,
  devfest,
  doctorDay,
  evlife,
  federalCourt,
  futsal,
  fyp,
  insight,
  mashMelt,
  pawsible,
  rostam,
  spendly,
  Photo,
} from "./photos";

/** Everything the site says, in one place. Photos and their captions are in photos.ts. */

export type Job = {
  period: string;
  company: string;
  role: string;
  location: string;
  description: string;
  cover?: { src: string; alt: string };
  highlights: string[];
  tech: string[];
  photos: Photo[];
  pdf?: { src: string; title: string };
};
export const experiences: Job[] = [
  {
    period: "October 2026 – Present",
    company: "Multimax Sales and Services",
    role: "Full Stack Developer Internship",
    location: "Quantum, AI & Data Department",
    description: "Building ePUSPAL, a permit system for Unit PUSPAL at the Ministry of Communications.",
    highlights: [
      "Developing the system with Laravel, Blade, Tailwind CSS and MySQL: the public portal, registration for four account types, the pre-application workflow up to its PDF approval letter, script review and the officer console.",
      "Designed the integration layer for MyDigital ID, SSM and MyGPKI, and built the MyDigital ID login and SSM company verification.",
      "Wrote the business, system and user requirement specifications for all 12 modules, following the KRISA guidelines.",
      "Worked through the requirements with 23 ministry officers in a three-day workshop, rated 4.83 out of 5, and present each finished module to them.",
      "Backed by more than 170 automated PHPUnit tests. Ministry users passed all 9 acceptance test cases for the registration module.",
    ],
    tech: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    photos: [],
  },

  {
    period: "April 2024 – September 2024",
    company: "Federal Court of Malaysia",
    role: "Assistant System Analyst",
    location: "Putrajaya",
    description: "Developed and implemented internal systems and supported national-level IT infrastructure projects.",

    cover: {
      src: "/images/poj.jpg",
      alt: "Federal Court of Malaysia",
    },

    highlights: [
      "Developed and implemented the e-Latihan Industri system using PHP and MySQL, including full-stack development (database design, backend logic, and system deployment) for internship application management across Malaysian courts.",
      "Supported rollout of Time Attendance Management System (TAMS) at Istana Kehakiman, Putrajaya, including documentation and user training (approx. 500+ staff users).",
      "Supervised 4 subcontract workers during RVT cabling installation at Kompleks Mahkamah Kuala Lumpur and Mahkamah Pengerang, ensuring quality control and compliance with technical standards.",
    ],

    tech: ["PHP", "MySQL"],

    photos: federalCourt,
  },

  {
    period: "December 2023 – March 2024",
    company: "Denso (MALAYSIA) Sdn Bhd",
    role: "HR Digitalization Internship",
    location: "Bandar Baru Bangi, Selangor",
    description: "Contributed to HR Digital Transformation using Microsoft Power Platform and automation tools.",

    cover: {
      src: "/images/denso.jpg",
      alt: "Denso Malaysia",
    },

    highlights: [
      "Contributed to HR Digital Transformation (DX) project by developing and supporting digital workflows using Microsoft PowerApps, Power Automate, and SharePoint Lists.",
      "Supported the automation of HR processes to improve operational efficiency and reduce manual workflow.",
      "Participated in RPA training (Denso Asia) and supported internal staff training sessions on UiPath RPA tools, contributing to employee upskilling in automation technologies.",
      "Created PowerApps training documentation (E-Book) for employee learning and system adoption.",
    ],

    tech: ["Power Apps", "Power Automate", "SharePoint", "UiPath"],

    pdf: {
      src: "/images/denso/PowerAppsManual.pdf",
      title: "PowerApps Training Manual",
    },

    photos: denso,
  },
];

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  poster?: string;
  thesisReport?: string;
  researchPaper?: string;
  promoVideo?: string;
  photos: Photo[];
};
/** The first one is shown large. */
export const projects: Project[] = [
  {
    title: "EVLife",
    description:
      "EVLife is my Final Year Project (FYP), a mobile application developed for electric vehicle (EV) users in Malaysia. The application provides smart EV features including live charging station discovery, intelligent trip planning, EV charging session management, service booking, vehicle analytics, and EVA, an AI-powered assistant that helps users with EV-related information and support in real time.",
    tech: ["React Native", "Expo", "Firebase", "Google Maps API", "Llama 3.1", "TypeScript"],
    poster: "/documents/evlife/EVLife-Poster.png",
    thesisReport: "/documents/evlife/EVLife-Report-Thesis.pdf",
    researchPaper: "/documents/evlife/EVLife-Research-Paper.pdf",
    promoVideo: "https://youtu.be/-WMPvXjB_wg",
    photos: evlife,
  },
  {
    title: "Pawsible",
    description:
      "Bilingual (English and Malay) pet adoption platform connecting rescue shelters in 11 countries with adopters. Swipeable pet cards, an interactive shelter map, a find-a-match quiz, staff dashboards and an adoption workflow that is safe under concurrent decisions, backed by automated tests and CI.",
    tech: ["Next.js 16", "TypeScript", "PostgreSQL", "Prisma", "Vitest"],
    github: "https://github.com/Aiman-Rahimi/pawsible",
    photos: pawsible,
  },
  {
    title: "Spendly",
    description:
      "Personal finance manager with JWT auth, category-based expense logging, and a dashboard of charts that makes your spending habits uncomfortably visible.",
    tech: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    github: "https://github.com/Aiman-Rahimi/spendly",
    demo: "https://spendly-rosy.vercel.app/",
    photos: spendly,
  },
  {
    title: "Rostam Mart",
    description:
      "ASP.NET MVC e-commerce platform for online grocery shopping, featuring role-based authentication, shopping cart, checkout processing, order tracking, and an admin dashboard with sales reporting.",
    tech: ["ASP.NET MVC", "C#", "SQL Server"],
    github: "https://github.com/Aiman-Rahimi/RostamMart-",
    photos: rostam,
  },
  {
    title: "InsightAI",
    description:
      "Upload a sales CSV, get instant visual analytics. Chart.js-powered visualisations with one-click report export to PDF, CSV or JSON. Built for non-technical users.",
    tech: ["JavaScript", "Chart.js"],
    github: "https://github.com/Aiman-Rahimi/insightAI",
    demo: "https://insight-ai-orpin.vercel.app/",
    photos: insight,
  },
];

export type Activity = {
  category: string;
  title: string;
  date: string;
  location: string;
  people?: string;
  description: string;
  photos: Photo[];
};
export const activities: Activity[] = [
  {
    category: "Final Year Project",
    title: "Final Year Project (FYP) Showcase",
    date: "June 2026",
    location: "UniKL MIIT, Kuala Lumpur",
    people: "Project Team & Evaluators",
    description:
      "Presented our Final Year Project (FYP) to a panel of academic and industry evaluators, demonstrating the system architecture, security implementation, and core functionalities.",
    photos: fyp,
  },
  {
    category: "Industrial Visit",
    title: "Industrial Visit to Bank Islam HQ",
    date: "April 2026",
    location: "Menara Bank Islam, Kuala Lumpur",
    people: "UniKL MIIT Students",
    description:
      "Visited Bank Islam Headquarters to gain insights into corporate operations, financial technology infrastructure, and career opportunities for technology students.",
    photos: bankIslam,
  },
  {
    category: "Technopreneurship",
    title: "Mash & Melt Business Plan & Showcase",
    date: "January 2026",
    location: "UniKL MIIT, Kuala Lumpur",
    people: "10-Member Project Team",
    description:
      "Developed a comprehensive business plan and successfully generated RM1,840.00 in total sales, achieving a solid net profit of RM720.86 within the event duration. Handled lean cost management, pre-order marketing strategies, and high-volume food production under a structured 10-member team organization.",
    photos: mashMelt,
  },
  {
    category: "Tech Conference",
    title: "DevFest Kuala Lumpur 2025",
    date: "December 2025",
    location: "Asia Pacific University of Technology & Innovation (APU)",
    people: "Attendee",
    description:
      "Attended DevFest KL 2025 (GDG KL x Cloud KL), participating in deep-dive technical talks and workshops covering Cloud, AI, Web, Mobile, Firebase, and Flutter. Gained valuable insights into contemporary development practices, including building AI applications entirely in Dart.",
    photos: devfest,
  },
  {
    category: "Sports",
    title: "Phantom Sports Carnival 2025",
    date: "November 2025",
    location: "UniKL MIIT, Kuala Lumpur",
    people: "Team Member / Committee",
    description:
      "Participated as a key team member and supported the committee management during the Phantom Sports Carnival 2025 organized by UniKL MIIT. Successfully competed in the intense futsal tournament, securing a proud 3rd place finish and bringing home the bronze medal.",
    photos: futsal,
  },
  {
    category: "Volunteering",
    title: "World Family Doctor Day 2025: Fit CPR Run",
    date: "July 2025",
    location: "Academy of Medicine of Malaysia, Putrajaya",
    people: "Event Crew",
    description:
      "Contributed as an event crew member for the 'Fit CPR Run' held in conjunction with World Family Doctor Day 2025. Assisted in logistical execution and managed operations at designated water stations along the track, successfully supporting the event's entry into the Malaysia Book of Records for the 'Most Participants in a CPR Themed Run'.",
    photos: doctorDay,
  },
  {
    category: "Workshop",
    title: "FutureBiz & Process Automation Workshop with AEON Bank",
    date: "June 2025",
    location: "UniKL MIIT, Kuala Lumpur",
    people: "Event Coordinator",
    description:
      "Coordinated the 'FutureBiz Workshop: Process Automation Using AI' powered by AEON Bank. Gained core knowledge on digital banking transformation, shariah-compliant digital solutions, and practical frameworks for optimizing business processes through intelligent automated systems with insights from AEON Bank's leadership team including their CTO.",
    photos: aeon,
  },
];

export type Recognition = {
  title: string;
  org: string;
  description: string;
  year: string;
  type: "award" | "cert";
  issuer?: string;
  /** Dean's List semesters, out of how many */
  semesters?: [number, number];
  /** What is struck on the medal */
  medal?: { big: string; under?: string; rim: string };
};
export const recognition: Recognition[] = [
  {
    title: "Dean's List",
    org: "Universiti Kuala Lumpur (UniKL MIIT)",
    description:
      "Achieved Dean's List recognition for 5 of 6 semesters for academic excellence during the Bachelor's degree programme.",
    year: "2024 – Present",
    type: "award",
    semesters: [5, 6],
    medal: { big: "5/6", under: "semesters", rim: "Dean's List, Universiti Kuala Lumpur" },
  },
  {
    title: "Dean's List",
    org: "Kolej Profesional MARA Beranang",
    description:
      "Achieved Dean's List recognition for 4 of 6 semesters for academic excellence during the Diploma in Computer Science programme.",
    year: "2022 – 2024",
    type: "award",
    semesters: [4, 6],
    medal: { big: "4/6", under: "semesters", rim: "Dean's List, Kolej Profesional MARA Beranang" },
  },
  {
    title: "College Outstanding Performance Award",
    org: "Kolej Profesional MARA Beranang",
    description:
      "Recognised for outstanding overall performance combining academic achievement and contribution during the diploma programme.",
    year: "2024",
    type: "award",
    medal: { big: "2024", rim: "College Outstanding Performance Award" },
  },
  {
    title: "Silver Award",
    org: "Innovation, Invention & Entrepreneurship Carnival 2023",
    description:
      "Won Silver for CuriDosa – Smart Vault Security System, a technically impressive and creatively designed project.",
    year: "2023",
    type: "award",
    medal: { big: "Silver", under: "2023", rim: "Innovation, Invention & Entrepreneurship Carnival" },
  },
  {
    title: "RCNA – Wireless Local Area Network",
    org: "Ruijie Certified Network Associate",
    issuer: "Ruijie Networks",
    description:
      "Certified in wireless local area network fundamentals and configuration as part of the Ruijie Certified Network Associate track.",
    year: "2024",
    type: "cert",
  },
  {
    title: "Google Project Management Professional Certificate",
    org: "Coursera",
    issuer: "Google",
    description:
      "Covers core project management skills including project planning, execution, agile methodologies, and stakeholder communication.",
    year: "2024",
    type: "cert",
  },
  {
    title: "Python Certificate",
    org: "HackerRank",
    issuer: "HackerRank",
    description: "Validated proficiency in Python programming fundamentals, data structures, and problem solving.",
    year: "2024",
    type: "cert",
  },
];
