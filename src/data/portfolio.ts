import type { Portfolio } from "@/types/portfolio";

export const portfolio: Portfolio = {
  site: {
    navigation: [
      { label: "About", href: "/#about" },
      { label: "Skills", href: "/#skills" },
      { label: "Projects", href: "/#projects" },
      { label: "Education", href: "/#education" },
      { label: "Contact", href: "/#contact" },
    ],
    resumeLabel: "Download Resume",
    contactIntro:
      "Have a question, project idea, or opportunity? Send a message below or reach out directly.",
    footerNote: "All rights reserved.",
  },
  profile: {
    name: "Elcan Aliyev",
    location: "Baku, Azerbaijan",
    tagline:
      "Aspiring Systems Engineer & Administrator with a foundation in software engineering — and a game developer in my free time.",
    summary: [
      "I'm an aspiring Systems Engineer and Administrator based in Baku, Azerbaijan, with a strong background in software engineering. I enjoy understanding how systems work end-to-end — from infrastructure, automation, and reliability to writing clean, maintainable software.",
      "Outside of systems and engineering work, I spend my free time building games, experimenting with gameplay mechanics, tooling, and interactive worlds.",
    ],
    email: "elcanaliyevinfo@gmail.com",
    resumeUrl: "/resume.pdf",
    socials: [
      {
        label: "GitHub",
        href: "https://github.com/elcanaIiyev/",
        icon: "github",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/elcan-aliyev",
        icon: "linkedin",
      },
      {
        label: "Email",
        href: "mailto:elcanaliyevinfo@gmail.com",
        icon: "mail",
      },
    ],
  },
  skills: [
    {
      category: "Programming Languages",
      skills: ["Python", "C", "C#", "C++", "SQL"],
    },
    {
      category: "AI & Machine Learning",
      skills: [
        "LLM APIs & Integration",
        "Prompt Engineering",
        "RAG",
        "Embeddings & Vector Search",
        "NumPy & Pandas",
        "Scikit-learn",
      ],
    },
    {
      category: "Tools & Technologies",
      skills: ["Docker", "Wazuh", "Git/GitHub", "FastAPI", "Next.js", "Unity"],
    },
    {
      category: "Systems & Additional Skills",
      skills: [
        "Linux Shell",
        "Windows Server",
        "Community Management",
        "Public Speaking",
        "Problem Solving",
        "Time Management",
      ],
    },
    {
      category: "Spoken Languages",
      skills: ["Turkish (C1)", "English (C1)", "Russian (C1)", "German (A2)"],
    },
  ],
  projects: [
    {
      slug: "confix",
      title: "Confix — Smart Field Reporting Platform",
      category: "SaaS Architecture",
      summary:
        "Hackathon SaaS platform built at the AZCON x Holberton Hackathon for critical infrastructure field reporting, risk assessment, and security operations.",
      description: [
        "Built at the AZCON x Holberton Hackathon, Confix provides a structured SaaS foundation for teams handling critical infrastructure field reports, risk assessments, and security operations.",
        "Engineered around clean backend separation with authentication, role-based access control (RBAC), dependency injection, and layered architecture.",
      ],
      highlights: [
        "Designed for critical infrastructure field reporting, risk assessment, and security operations.",
        "Utilized authentication, role-based access control (RBAC), dependency injection, and layered architecture.",
      ],
      architecture: {
        containerLabel: "Layered SaaS Boundary",
        nodes: [
          {
            label: "Field Client",
            detail: "Incident & risk reports",
          },
          {
            label: "Auth & RBAC",
            detail: "Role-scoped access guard",
          },
          {
            label: "Application Layer",
            detail: "DI services & workflows",
          },
          {
            label: "Domain & Risk",
            detail: "Validation & assessment rules",
          },
          {
            label: "Data Layer",
            detail: "Isolated repository access",
          },
        ],
        footnote:
          "Dependencies point inward toward domain logic so authentication, persistence, and transport stay decoupled.",
      },
      decisions: [
        {
          choice: "Role-Based Access Control (RBAC)",
          rationale:
            "Critical infrastructure operations separate field reporters, reviewers, and security admins — enforcing permissions at the service boundary prevents privilege leaks.",
        },
        {
          choice: "Dependency Injection & Layered Architecture",
          rationale:
            "Isolating business rules from storage and transport keeps modules testable and makes swapping infrastructure adapters straightforward without rewriting domain workflows.",
        },
      ],
      tech: [
        "SaaS Architecture",
        "Authentication",
        "RBAC",
        "Dependency Injection",
        "Layered Architecture",
      ],
      cover: {
        src: "/images/projects/confix.jpg",
        alt: "Confix — Smart Field Reporting Platform logo",
        width: 1344,
        height: 756,
      },
      links: {
        repo: "https://github.com/elcanaIiyev/Confix",
      },
      featured: true,
      role: "AZCON x Holberton Hackathon",
    },
    {
      slug: "dargah",
      title: "Dargah — Smart City Platform",
      category: "Full-Stack & AI",
      summary:
        "Digital monitoring and smart services platform for regional administration built at the OpenWave Hackathon with automated AI request classification.",
      description: [
        "Developed for the OpenWave Hackathon, Dargah streamlines regional administration workflows by combining citizen request tracking with automated AI classification and report summarization.",
        "The stack pairs a responsive Next.js 15 and TypeScript frontend with a containerized FastAPI backend running in Docker for seamless deployment.",
      ],
      highlights: [
        "Containerized the FastAPI backend using Docker for seamless deployment.",
        "Implemented AI-driven automated request classification and report summarization.",
        "Built a responsive frontend using Next.js 15 and TypeScript.",
      ],
      architecture: {
        containerLabel: "Web Frontend + Dockerized FastAPI Backend",
        nodes: [
          {
            label: "Next.js 15 UI",
            detail: "TypeScript citizen & admin views",
          },
          {
            label: "FastAPI Backend",
            detail: "Containerized REST API",
          },
          {
            label: "AI Pipeline",
            detail: "Auto-classification & summary",
          },
          {
            label: "Admin Monitoring",
            detail: "Prioritized regional reports",
          },
        ],
        footnote:
          "Decoupled frontend and containerized Python API allow independent iteration on UI workflows and AI models.",
      },
      decisions: [
        {
          choice: "Next.js 15 + TypeScript Frontend",
          rationale:
            "Strict TypeScript contracts between request forms, dashboards, and API responses catch payload mismatches early while keeping the UI responsive across desktop and mobile devices.",
        },
        {
          choice: "Dockerized FastAPI + AI Summarization",
          rationale:
            "Running FastAPI in Docker simplified deployment and kept Python AI classification/summarization logic cleanly separated from the web frontend.",
        },
      ],
      tech: ["Next.js 15", "TypeScript", "Python", "FastAPI", "Docker", "AI"],
      cover: {
        src: "/images/projects/dargah.jpg",
        alt: "Dargah — Smart City Platform logo",
        width: 1344,
        height: 756,
      },
      links: {},
      featured: true,
      role: "OpenWave Hackathon",
    },
    {
      slug: "ai-sentinel",
      title: "AI-Sentinel",
      category: "AI & Security",
      summary:
        "AI-integrated cyber attack preventer built for the AI4 Cyber Hackathon that analyzes system logs to detect anomalies and automate threat reporting.",
      description: [
        "Built during the AI4 Cyber Hackathon, AI-Sentinel combines real-time SIEM monitoring with LLM-powered log analysis to spot security anomalies and surface actionable threat reports.",
        "The backend is built with Python and FastAPI for high-performance REST APIs, integrated with Wazuh for continuous security monitoring, and packaged in Docker for consistent, scalable deployment.",
      ],
      highlights: [
        "Built a containerized infrastructure using Docker to ensure scalability and consistent deployment.",
        "Integrated Wazuh for real-time security monitoring and threat detection.",
        "Implemented AI capabilities using advanced LLMs to enhance automation, log analysis, and intelligent threat reporting.",
        "Developed the backend with Python and FastAPI, creating efficient and high-performance REST APIs.",
      ],
      architecture: {
        containerLabel: "Docker Containerized Infrastructure",
        nodes: [
          {
            label: "System Logs",
            detail: "Host & service telemetry",
          },
          {
            label: "Wazuh SIEM",
            detail: "Real-time rule detection",
          },
          {
            label: "FastAPI Service",
            detail: "Python REST ingestion API",
          },
          {
            label: "LLM Analyzer",
            detail: "Anomaly triage & context",
          },
          {
            label: "Threat Report",
            detail: "Actionable security alerts",
          },
        ],
        footnote:
          "All core services run inside isolated Docker containers for reproducible hackathon and lab deployments.",
      },
      decisions: [
        {
          choice: "Wazuh SIEM + LLM Triage",
          rationale:
            "Deterministic SIEM rules catch known indicators at high volume, while LLMs summarize correlated anomalies into readable threat reports — reducing alert fatigue without relying on an LLM for raw log collection.",
        },
        {
          choice: "Python, FastAPI & Docker",
          rationale:
            "FastAPI provides typed, async REST endpoints with minimal boilerplate alongside Python's AI ecosystem, while Docker guarantees the SIEM and API stack start identically across machines.",
        },
      ],
      tech: ["Python", "FastAPI", "Docker", "Wazuh", "LLMs"],
      cover: {
        src: "/images/projects/ai-sentinel.jpg",
        alt: "AI-Sentinel — AI-integrated cyber attack preventer logo",
        width: 1344,
        height: 756,
      },
      links: {},
      featured: true,
      role: "AI4 Cyber Hackathon",
    },
  ],
  experience: [],
  education: [
    {
      institution: "Baku State University | SABAH",
      degree: "Bachelor's Degree",
      field: "Computer Science",
      start: "2023",
      end: "Present",
      details: ["GPA: 81/100"],
    },
    {
      institution: "Holberton School Azerbaijan",
      degree: "Computer Science",
      start: "2025",
      end: "2026 (Graduated)",
      details: [
        "Awarded a full-tuition (100%) scholarship by Pasha Holding and IDDA.",
        "Intensive hands-on training in algorithms, data structures, Linux, low-level programming, and full-stack development.",
      ],
    },
  ],
  certifications: [
    {
      name: "Computer Science Certificate",
      issuer: "Holberton School Azerbaijan",
      category: "Computer Science",
      description:
        "Completed intensive project-based software engineering training covering algorithms, system programming, Linux, and full-stack web development.",
    },
    {
      name: "IELTS Academic — Overall Band Score 7.5 (CEFR Level C1)",
      issuer: "IELTS",
      category: "Language Proficiency",
      description:
        "Demonstrated advanced proficiency in English listening, reading, writing, and speaking for academic and professional environments.",
    },
  ],
  seo: {
    title: "Elcan Aliyev — Portfolio",
    description:
      "Personal portfolio of Elcan Aliyev — aspiring Systems Engineer & Administrator with software engineering experience and a passion for game development.",
    keywords: [
      "Elcan Aliyev",
      "portfolio",
      "Systems Engineer",
      "System Administrator",
      "Software Engineering",
      "Game Development",
    ],
  },
};
