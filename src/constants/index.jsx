// src/constants/index.jsx

import {
  FaReact,
  FaNodeJs,
  FaDocker,
  FaPython,
  FaJava,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaBrain,
  FaCode,
  FaServer,
  FaRobot,
  FaCloud,
  FaSearch,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiVercel,
  SiMysql,
  SiFastapi,
  SiExpress,
  SiRedux,
} from "react-icons/si";

// ======================================================
// NAVIGATION LINKS
// ======================================================

export const navLinks = [
  { name: "Home", link: "#hero" },
  { name: "About", link: "#about" },
  { name: "Skills", link: "#skills" },
  { name: "Projects", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Coding Profiles", link: "#profiles" },
  { name: "Achievements", link: "#achievements" },
  { name: "Education", link: "#education" },
  { name: "Certificates", link: "#certificates" },
  { name: "Contact", link: "#contact" },
];

// ======================================================
// HERO WORD SLIDER
// ======================================================

export const words = [
  {
    text: "Ideas",
    imgPath: "/images/ideas.svg",
  },
  {
    text: "Concepts",
    imgPath: "/images/concepts.svg",
  },
  {
    text: "Designs",
    imgPath: "/images/designs.svg",
  },
  {
    text: "Innovation",
    imgPath: "/images/code.svg",
  },
];

// ======================================================
// TECHNICAL SKILLS
// ======================================================

export const skillsData = [
  {
    title: "Programming Languages",
    skills: [
      {
        name: "Java",
        icon: <FaJava size={32} color="#f89820" />,
      },
      {
        name: "Python",
        icon: <FaPython size={32} color="#3776AB" />,
      },
      {
        name: "JavaScript",
        icon: <SiJavascript size={32} color="#F7DF1E" />,
      },
      {
        name: "SQL",
        icon: <FaDatabase size={32} color="#60a5fa" />,
      },
    ],
  },

  {
    title: "AI & LLM Engineering",
    skills: [
      {
        name: "RAG",
        icon: <FaBrain size={32} color="#a78bfa" />,
      },
      {
        name: "LLM Integration",
        icon: <FaRobot size={32} color="#60a5fa" />,
      },
      {
        name: "Prompt Engineering",
        icon: <FaCode size={32} color="#34d399" />,
      },
      {
        name: "Semantic Search",
        icon: <FaSearch size={32} color="#38bdf8" />,
      },
      {
        name: "Embeddings",
        icon: <FaBrain size={32} color="#818cf8" />,
      },
      {
        name: "Reranking",
        icon: <FaSearch size={32} color="#f472b6" />,
      },
    ],
  },

  {
    title: "Backend Development",
    skills: [
      {
        name: "FastAPI",
        icon: <SiFastapi size={32} color="#009688" />,
      },
      {
        name: "Node.js",
        icon: <FaNodeJs size={32} color="#68A063" />,
      },
      {
        name: "Express.js",
        icon: <SiExpress size={32} color="#ffffff" />,
      },
      {
        name: "REST APIs",
        icon: <FaServer size={32} color="#60a5fa" />,
      },
      {
        name: "JWT Authentication",
        icon: <FaCode size={32} color="#a78bfa" />,
      },
    ],
  },

  {
    title: "Frontend Development",
    skills: [
      {
        name: "React.js",
        icon: <FaReact size={32} color="#61DAFB" />,
      },
      {
        name: "Redux Toolkit",
        icon: <SiRedux size={32} color="#764ABC" />,
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss size={32} color="#06B6D4" />,
      },
      {
        name: "HTML5",
        icon: <SiHtml5 size={32} color="#E34F26" />,
      },
      {
        name: "CSS3",
        icon: <SiCss3 size={32} color="#1572B6" />,
      },
    ],
  },

  {
    title: "Databases & Storage Systems",
    skills: [
      {
        name: "MongoDB",
        icon: <SiMongodb size={32} color="#47A248" />,
      },
      {
        name: "MySQL",
        icon: <SiMysql size={32} color="#4479A1" />,
      },
      {
        name: "PostgreSQL",
        icon: <SiPostgresql size={32} color="#4169E1" />,
      },
      {
        name: "Qdrant",
        icon: <FaDatabase size={32} color="#dc2626" />,
      },
      {
        name: "B+ Tree Indexing",
        icon: <FaDatabase size={32} color="#60a5fa" />,
      },
    ],
  },

  {
    title: "Developer Tools & Deployment",
    skills: [
      {
        name: "Git",
        icon: <FaGitAlt size={32} color="#F05032" />,
      },
      {
        name: "GitHub",
        icon: <FaGithub size={32} color="#ffffff" />,
      },
      {
        name: "Docker (Basics)",
        icon: <FaDocker size={32} color="#2496ED" />,
      },
      {
        name: "Vercel",
        icon: <SiVercel size={32} color="#ffffff" />,
      },
      {
        name: "Render",
        icon: <FaCloud size={32} color="#a78bfa" />,
      },
    ],
  },
];

// ======================================================
// ADDITIONAL TECHNOLOGIES
// ======================================================

export const additionalTech = [
  { name: "Groq API" },
  { name: "Cohere Rerank" },
  { name: "FastEmbed" },
  { name: "PyPDF" },
  { name: "YOLOv8" },
  { name: "EasyOCR" },
  { name: "Flask" },
  { name: "Java NIO" },
  { name: "Cloudinary" },
  { name: "Clerk" },
  { name: "Stripe" },
  { name: "NodeMailer" },
  { name: "Node-Cron" },
  { name: "Inngest" },
  { name: "Postman" },
  { name: "Swagger / OpenAPI" },
  { name: "Vite" },
  { name: "Framer Motion" },
  { name: "GSAP" },
];

// ======================================================
// COMPUTER SCIENCE FUNDAMENTALS
// ======================================================

export const coursework = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Database Management Systems",
  "Operating Systems",
  "Computer Networks",
  "Computer Architecture",
  "Software Engineering Fundamentals",
];

// ======================================================
// TECHNICAL STATISTICS
// ======================================================

export const skillStats = [
  {
    value: "900+",
    label: "DSA Problems Solved",
    description: "Across coding platforms",
  },
  {
    value: "1590",
    label: "Peak LeetCode Rating",
    description: "Competitive programming",
  },
  {
    value: "8.45",
    label: "Academic CGPA",
    description: "NIT Manipur",
  },
  {
    value: "1405",
    label: "CodeChef Rating",
    description: "2-Star Coder",
  },
];

// ======================================================
// EXPERIENCE & CONTRIBUTIONS
// ======================================================

export const expCards = [
  {
    title: "Open Source Contributor",
    company: "GirlScript Summer of Code (GSSoC)",
    logoPath: "/images/gssoc_logo.png",
    date: "2025",
    location: "Remote",
    status: "Open Source",

    description:
      "Participated in a collaborative open-source development program to strengthen practical software engineering skills and gain exposure to community-driven development.",

    responsibilities: [
      "Participated in community-driven open-source development.",
      "Gained practical exposure to Git and GitHub collaboration workflows.",
      "Developed familiarity with repository management, issue tracking, and pull request workflows.",
      "Strengthened technical problem-solving, collaboration, and software development skills.",
    ],

    techStack: [
      "Git",
      "GitHub",
      "Open Source",
      "Version Control",
      "Collaboration",
    ],

    link: "",
  },
];

// ======================================================
// PROJECTS
// ======================================================

export const projects = [
  // ----------------------------------------------------
  // 1. DOCUMIND AI
  // ----------------------------------------------------

  {
    title: "DocuMind AI – Intelligent Document Assistant",

    featured: true,

    category: "AI Engineering",

    image: "/images/documind.png",

    description:
      "An end-to-end Retrieval-Augmented Generation application that enables users to upload PDF documents and ask natural language questions, receiving context-aware answers with verifiable source citations.",

    keyFeatures: [
      "Implemented an end-to-end RAG pipeline covering PDF extraction, chunking, embeddings, retrieval, reranking, and answer generation.",

      "Used FastEmbed with BAAI/bge-small-en-v1.5 to generate 384-dimensional document and query embeddings.",

      "Integrated Qdrant Cloud for cosine similarity-based vector retrieval.",

      "Implemented two-stage retrieval using top-10 vector search candidates followed by Cohere reranking to select relevant context.",

      "Integrated Groq-hosted LLM inference for grounded answer generation with page-level citations.",

      "Implemented relevance thresholding and no-answer handling for unsupported questions.",

      "Built document upload, listing, deletion, duplicate detection, and question-answering REST APIs.",

      "Added token usage tracking, response latency, and estimated inference cost.",
    ],

    technologies: [
      "React",
      "Python",
      "FastAPI",
      "RAG",
      "Qdrant",
      "FastEmbed",
      "Cohere",
      "Groq",
      "PyPDF",
      "REST APIs",
    ],

    liveDemoLink: "",

    sourceCodeLink:
      "https://github.com/VandanaSh178/DocuMind-AI",
  },

  // ----------------------------------------------------
  // 2. AERODB CORE
  // ----------------------------------------------------

  {
    title: "AeroDB-Core – Java Database Storage Engine",

    featured: true,

    category: "Database Systems",

    image: "/images/aerodb.png",

    description:
      "A lightweight database storage engine built from scratch in Java to explore database internals, disk-based page management, memory buffering, record storage, and efficient indexing.",

    keyFeatures: [
      "Implemented disk-based storage using fixed-size 4KB pages with Java NIO FileChannel and ByteBuffer.",

      "Designed a buffer pool manager with a page table and LRU replacement policy.",

      "Implemented dirty-page tracking and pin counts for buffer management.",

      "Designed slotted-page storage for variable-length records.",

      "Implemented RecordId-based record addressing and page compaction.",

      "Developed a B+ Tree index supporting efficient key lookup and node splitting.",

      "Used linked leaf nodes to support sequential traversal and range-query access patterns.",
    ],

    technologies: [
      "Java",
      "Java NIO",
      "FileChannel",
      "ByteBuffer",
      "B+ Tree",
      "LRU Cache",
      "Buffer Pool",
      "Database Internals",
      "Data Structures",
    ],

    liveDemoLink: "",

    sourceCodeLink:
      "https://github.com/VandanaSh178/AeroDB",
  },

  // ----------------------------------------------------
  // 3. SHELFSYNC
  // ----------------------------------------------------

  {
    title: "ShelfSync – Library Management System",

    featured: true,

    category: "Full-Stack Development",

    image: "/images/shelfsync.png",

    description:
      "A full-stack library management platform that automates book inventory, user authentication, borrowing and returning workflows, fine calculation, and administrative operations.",

    keyFeatures: [
      "Implemented secure JWT authentication using HttpOnly cookies and bcrypt password hashing.",

      "Developed role-based access control for administrators and library users.",

      "Implemented email OTP verification and password recovery workflows.",

      "Built book inventory management with CRUD operations and Cloudinary image uploads.",

      "Developed book borrowing, returning, transaction history, and fine calculation features.",

      "Implemented automated overdue reminders and unverified-account cleanup using scheduled cron jobs.",

      "Designed a responsive React interface with centralized Redux Toolkit state management.",
    ],

    technologies: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Tailwind CSS",
      "Cloudinary",
      "NodeMailer",
      "Node-Cron",
    ],

    liveDemoLink:
      "https://shelf-sync-1.vercel.app/",

    sourceCodeLink:
      "https://github.com/VandanaSh178/ShelfSync",
  },

  // ----------------------------------------------------
  // 4. QUICKSHOW
  // ----------------------------------------------------

  {
    title: "QuickShow – Movie Ticket Booking Platform",

    featured: false,

    category: "Full-Stack Development",

    image: "/images/project1.png",

    description:
      "A MERN-based movie ticket booking application with secure authentication, movie discovery, interactive seat selection, online payments, and automated booking notifications.",

    keyFeatures: [
      "Implemented multi-session authentication using Clerk.",

      "Integrated movie discovery and showtime management.",

      "Developed interactive seat selection and temporary seat reservation workflows.",

      "Integrated Stripe for online ticket payments.",

      "Implemented automated booking notifications and background jobs using Inngest.",

      "Built an administrative dashboard for movie and booking management.",
    ],

    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Clerk",
      "Stripe",
      "Inngest",
      "TMDB API",
      "Tailwind CSS",
      "REST APIs",
    ],

    liveDemoLink:
      "https://quick-show-client10.vercel.app/",

    sourceCodeLink:
      "https://github.com/VandanaSh178/QuickShow-Deploy1",
  },

  // ----------------------------------------------------
  // 5. SMART CAMPUS ANPR
  // ----------------------------------------------------

  {
    title: "Smart Campus – Automatic Number Plate Recognition",

    featured: false,

    category: "Computer Vision",

    description:
      "A computer vision-based campus vehicle monitoring system designed to automate number plate recognition, vehicle registration verification, and campus entry records.",

    keyFeatures: [
      "Used YOLOv8 for number plate detection.",

      "Integrated EasyOCR for extracting vehicle registration numbers.",

      "Developed a Python and Flask-based backend.",

      "Designed a dashboard for vehicle monitoring and registration management.",

      "Implemented PDF-based audit report generation using ReportLab.",
    ],

    technologies: [
      "Python",
      "YOLOv8",
      "EasyOCR",
      "Flask",
      "Computer Vision",
      "HTML",
      "CSS",
      "JavaScript",
      "ReportLab",
    ],

    liveDemoLink: "",

    sourceCodeLink: "",
  },

  // ----------------------------------------------------
  // 6. PERSONAL FINANCE TRACKER
  // ----------------------------------------------------

  {
    title: "Personal Finance Tracker",

    featured: false,

    category: "Full-Stack Development",

    description:
      "A personal finance management application for tracking income, expenses, and financial activity through an interactive dashboard.",

    keyFeatures: [
      "Implemented income and expense tracking workflows.",

      "Used PostgreSQL for structured financial data storage.",

      "Integrated OAuth-based authentication.",

      "Developed financial visualizations using Chart.js.",

      "Built backend services for managing financial transactions.",
    ],

    technologies: [
      "JavaScript",
      "Node.js",
      "PostgreSQL",
      "OAuth",
      "Chart.js",
      "SQL",
    ],

    liveDemoLink: "",

    sourceCodeLink: "",
  },
];

// ======================================================
// CODING PROFILES
// ======================================================

export const codingProfiles = [
  {
    name: "LeetCode",

    username: "vandana17sh",

    link: "https://leetcode.com/u/vandana17sh/",

    logo: "/images/leetcode.png",

    stats: {
      "Problems Solved": "518+",
      Rating: "1543",
      "Peak Rating": "1590",
    },
  },

  {
    name: "CodeChef",

    username: "gaze_grace_42",

    link: "https://www.codechef.com/users/gaze_grace_42",

    logo: "/images/codechef-logo-startuptalky.jpg",

    stats: {
      Stars: "2-Star",
      Rating: "1405",
    },
  },

  {
    name: "GeeksforGeeks",

    username: "striver__178",

    link: "https://www.geeksforgeeks.org/user/striver__178/",

    logo: "/images/gfg_logo.png",

    stats: {
      "Problems Solved": "311+",
      "Coding Score": "1068+",
    },
  },

  {
    name: "Codeforces",

    username: "vandana_sharma",

    link: "https://codeforces.com/profile/vandana_sharma",

    logo: "/images/codeforces-Logo-Vector.svg-.png",

    stats: {
      "Contests Participated": "5+",
    },
  },

  {
    name: "HackerRank",

    username: "23105021_ece",

    link: "https://www.hackerrank.com/profile/23105021_ece",

    logo: "/images/HackerRank-logo.png",

    stats: {
      Focus: "Problem Solving",
    },
  },
];

// ======================================================
// ACHIEVEMENT STATISTICS
// ======================================================

export const achievementsStats = [
  {
    value: "900+",
    label: "DSA Problems Solved",
  },
  {
    value: "1590",
    label: "Peak LeetCode Rating",
  },
  {
    value: "8.45",
    label: "Academic CGPA",
  },
  {
    value: "Top 5",
    label: "Department Rank",
  },
];

// ======================================================
// ACHIEVEMENTS
// ======================================================

export const achievements = [
  {
    title: "2nd Position – Ten Days of Code",
    organization: "NIT Durgapur",
    category: "Competitive Programming",
    featured: true,

    description:
      "Secured second position in a Java programming competition demonstrating strong algorithmic thinking and problem-solving proficiency.",
  },

  {
    title: "AlgoUniversity Graph Camp",
    organization: "AlgoUniversity",
    category: "Technical Recognition",
    year: "2026",
    featured: true,

    description:
      "Shortlisted for the Graph Camp focused on graph algorithms, advanced problem-solving, and competitive programming.",
  },

  {
    title: "Regen Hackathon Finalist",
    organization: "Regen Hackathon",
    category: "Hackathon",
    featured: true,

    description:
      "Selected as a finalist in a hackathon focused on collaborative problem-solving and technology-driven innovation.",
  },

  {
    title: "Open Source Contributor",
    organization: "GirlScript Summer of Code",
    category: "Open Source",
    year: "2025",
    featured: false,

    description:
      "Participated in a collaborative open-source development program to strengthen software engineering and community collaboration skills.",
  },

  {
    title: "Top 5 Department Rank",
    organization: "NIT Manipur",
    category: "Academic Excellence",
    featured: false,

    description:
      "Ranked among the top five students in the Electronics and Communication Engineering department with a CGPA of 8.45/10.",
  },

  {
    title: "900+ DSA Problems Solved",
    organization: "Competitive Programming Platforms",
    category: "Problem Solving",
    featured: false,

    description:
      "Solved over 900 data structures and algorithms problems across multiple coding platforms, strengthening algorithmic thinking and programming proficiency.",
  },
];

// ======================================================
// EDUCATION
// ======================================================

export const education = [
  {
    institution: "National Institute of Technology Manipur",
    degree: "Bachelor of Technology (B.Tech)",
    branch: "Electronics and Communication Engineering",
    duration: "2023 – 2027",
    cgpa: "8.45/10",
    rank: "Top 5",
    location: "Imphal, Manipur, India",
    logoPath: "/images/nitmanipur.jpeg",
    status: "Final Year",

    coursework: [
      "Computer Architecture",
      "Digital Electronics",
      "Digital Communication",
      "Control Systems",
    ],

    technicalFoundations: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
    ],

    activities: [
      "Ranked among the top 5 students in the department.",

      "Solved 900+ DSA problems across coding platforms.",

      "Active participation in coding competitions, hackathons, and open-source development.",

      "Built practical projects involving AI engineering, database internals, backend development, and full-stack applications.",

      "Developed strong analytical thinking and software engineering fundamentals.",
    ],
  },
];

// ======================================================
// SOCIAL LINKS
// ======================================================

export const socialImgs = [
  {
    name: "LinkedIn",

    link: "https://www.linkedin.com/in/vandana-sharma-2baba6205/",

    imgPath: "/images/linkedin.png",
  },

  {
    name: "GitHub",

    link: "https://github.com/VandanaSh178",

    imgPath: "/images/github.png",
  },

  {
    name: "Email",

    link: "mailto:23105021.ece@nitmanipur.ac.in",

    imgPath: "/images/email.webp",
  },
];

// ======================================================
// TECHNOLOGY LOGO SHOWCASE
// ======================================================

export const logoIconsList = [
  {
    name: "Java",
    icon: <FaJava size={40} color="#f89820" />,
  },

  {
    name: "Python",
    icon: <FaPython size={40} color="#3776AB" />,
  },

  {
    name: "JavaScript",
    icon: <SiJavascript size={40} color="#F7DF1E" />,
  },

  {
    name: "React",
    icon: <FaReact size={40} color="#61DAFB" />,
  },

  {
    name: "FastAPI",
    icon: <SiFastapi size={40} color="#009688" />,
  },

  {
    name: "Node.js",
    icon: <FaNodeJs size={40} color="#68A063" />,
  },

  {
    name: "Express.js",
    icon: <SiExpress size={40} color="#ffffff" />,
  },

  {
    name: "MongoDB",
    icon: <SiMongodb size={40} color="#47A248" />,
  },

  {
    name: "PostgreSQL",
    icon: <SiPostgresql size={40} color="#4169E1" />,
  },

  {
    name: "MySQL",
    icon: <SiMysql size={40} color="#4479A1" />,
  },

  {
    name: "Qdrant",
    icon: <FaDatabase size={40} color="#dc2626" />,
  },

  {
    name: "Docker",
    icon: <FaDocker size={40} color="#2496ED" />,
  },

  {
    name: "Git",
    icon: <FaGitAlt size={40} color="#F05032" />,
  },

  {
    name: "GitHub",
    icon: <FaGithub size={40} color="#ffffff" />,
  },

  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss size={40} color="#06B6D4" />,
  },

  {
    name: "Vercel",
    icon: <SiVercel size={40} color="#ffffff" />,
  },
];

// ======================================================
// PROFESSIONAL STRENGTHS
// ======================================================

export const abilities = [
  {
    imgPath: "/images/seo.png",

    title: "Algorithmic Problem Solving",

    desc: "Solved 900+ DSA problems across coding platforms, developing strong analytical thinking and efficient algorithmic problem-solving skills.",
  },

  {
    imgPath: "/images/code.svg",

    title: "Backend & System Engineering",

    desc: "Experienced in building REST APIs, authentication systems, database storage engines, and backend application workflows.",
  },

  {
    imgPath: "/images/ideas.svg",

    title: "AI & LLM Engineering",

    desc: "Hands-on experience developing RAG applications, semantic search pipelines, vector retrieval, reranking, and grounded LLM responses.",
  },

  {
    imgPath: "/images/devices.png",

    title: "Full-Stack Development",

    desc: "Build end-to-end applications using React, FastAPI, Node.js, Express.js, and modern database technologies.",
  },

  {
    imgPath: "/images/chat.png",

    title: "Collaboration & Communication",

    desc: "Developed teamwork and technical communication skills through hackathons, open-source participation, and collaborative projects.",
  },

  {
    imgPath: "/images/time.png",

    title: "Continuous Learning",

    desc: "Committed to strengthening computer science fundamentals, exploring emerging technologies, and improving software engineering practices.",
  },
];

// ======================================================
// CERTIFICATES
// ======================================================

export const certificates = [
  {
    title: "Round 1 – Online MCQ Assessment + Coding",

    issuer: "Adobe India Hackathon",

    date: "August 2025",

    link: "/images/adobe.pdf",
  },

  {
    title: "React.js Unfiltered – AIALCHEMIST",

    issuer: "Unstop",

    date: "July 2025",

    link: "https://unstop.com/certificate-preview/9c60ca95-b782-4cfa-97bb-db51f4fe3d0b",
  },

  {
    title: "Call2Code",

    issuer: "Unstop",

    date: "July 2025",

    link: "https://unstop.com/certificate-preview/f795f561-d5c8-4ee2-b2ca-e0aa91a1158c",
  },

  {
    title: "CodingQuest – DSA Problem Solving Round",

    issuer: "Unstop",

    date: "July 2025",

    link: "https://unstop.com/certificate-preview/52751990-af2d-47b3-972d-296f3d88f220",
  },

  {
    title: "First-Ever Devantra Weekly Coding Contest",

    issuer: "CodeRush Weekly",

    date: "June 2025",

    link: "https://unstop.com/certificate-preview/e186ec54-b38f-4708-a862-70e71f7e27df",
  },

  {
    title: "Treasure Hunt",

    issuer: "Samsung Galaxy AI All Treasure Hunt",

    date: "June 2025",

    link: "https://unstop.com/certificate-preview/06ea271d-67a6-4186-87bd-8b83e07e99f4",
  },

  {
    title: "Coders Arena 2025 – The Battle of Algorithms",

    issuer: "Developers Club Events",

    date: "June 2025",

    link: "https://unstop.com/certificate-preview/6966fca6-6f5b-4386-99ad-2528e6d7eba7",
  },

  {
    title: "AlgoQuiz – DSA MCQ Faceoff",

    issuer: "Coders Arena 2025",

    date: "June 2025",

    link: "https://unstop.com/certificate-preview/68e7f3f6-8954-4b64-9e6a-06e7f6853726",
  },
];