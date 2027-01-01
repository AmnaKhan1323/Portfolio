import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  reactjs,
  nextjs,
  tailwind,
  nodejs,
  python,
  postgresql,
  git,
  docker,
  aws,
  kubernetes,
  aiAgents,
  redux,
  ncratleos,
  nexusai,
  coderise,
  sentinel,
  syncboard,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "achievements",
    title: "Achievements",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Full-Stack Engineering",
    icon: web,
    kind: "webdev",
    description:
      "React, Next.js and TypeScript front ends backed by Node.js and Python services — designed, built and shipped end to end.",
  },
  {
    title: "AI & LLM Integration",
    icon: mobile,
    kind: "ai",
    description:
      "Retrieval-Augmented Generation, vector search and LLM features with citation-backed, production-ready answers.",
  },
  {
    title: "Backend & API Development",
    icon: backend,
    kind: "system-design",
    description:
      "Event-driven APIs and real-time systems with Kafka, Redis, WebSockets and PostgreSQL at production scale.",
  },
  {
    title: "Cloud & Enterprise Systems",
    icon: creator,
    kind: "cn",
    description:
      "Docker, CI/CD and cloud deployments for finance and monitoring platforms used across 35+ countries.",
  },
];

const technologies: TTechnology[] = [
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Next.js",
    icon: nextjs,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
  },
  {
    name: "AWS",
    icon: aws,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "Kubernetes",
    icon: kubernetes,
  },
  {
    name: "AI Agents",
    icon: aiAgents,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Git",
    icon: git,
  },
];

const experiences: TExperience[] = [
  {
    title: "Application Development Engineer-I",
    companyName: "NCR Atleos",
    icon: ncratleos,
    iconBg: "#FFFFFF",
    date: "Sep 2024 - Present",
    points: [
      "Spearheaded core interfaces for an Automated Invoice System (React, Next.js, TypeScript, Tailwind CSS), unblocking compliance and reporting workflows for production users across 6+ locales.",
      "Built a Finance Reconciliation Dashboard with a reusable component library (data tables, filters, comparison views), cutting manual reconciliation effort and sustaining cross-browser support (Chrome, Firefox, Safari, Edge).",
      "Optimized frontend performance via code splitting, lazy loading, and memoization, cutting bundle size by 40%, improving load speed by 50%, and sustaining 90+ Lighthouse scores in production.",
      "Engineered real-time monitoring dashboards with React, WebSockets, and optimistic UI patterns; drove test coverage to 85%+ through automated tests and peer review, safeguarding release quality.",
    ],
  },
{
    title: "Software Engineer Intern",
    companyName: "NCR Atleos",
    icon: ncratleos,
    iconBg: "#FFFFFF",
    date: "Feb 2024 - Sep 2024",
    points: [
      "Owned frontend delivery for finance monitoring dashboards (React, JavaScript) as sole engineer, shipping reusable modules, responsive layouts, and real-time updates that eliminated 15+ hours/week across 3 business units.",
      "Delivered a multi-step approval workflow UI with role-based views and REST API integration, sustaining 99.5% data accuracy across 10K+ monthly records.",
      "Shipped ERP Wiki (Next.js 14 + React 18) covering 18+ modules with full-text search and CRUD flows, applying modern React patterns (hooks, context, suspense) and accessibility-first design.",
    ],
  },
  ];

const projects: TProject[] = [
  {
    name: "AI Interview OS — Structured Hiring Platform",
    kind: "ai",
    description:
      "Autonomous structured-hiring platform: companies define their own interview structure for 18 tech roles and the platform conducts every round end to end — advanced DSA, system design and role deep-dives with scoring, pass/fail gates, anti-cheating integrity signals and exportable decision packets. Mock-interview practice included. Built with Next.js, TypeScript, GraphQL, RAG, LangGraph, MCP, Kafka, Docker and Kubernetes.",
    tags: [
      { name: "next.js-typescript", color: "blue-text-gradient" },
      { name: "graphql-rag", color: "green-text-gradient" },
      { name: "langgraph-mcp", color: "violet-text-gradient" },
    ],
    image: nexusai,
    sourceCodeLink: "https://github.com/AmnaKhan1323/ai-interview-os",
    liveLink: "https://amnakhan1323.github.io/ai-interview-os/",
  },
  {
    name: "NexusAI — Document Intelligence",
    kind: "ai",
    description:
      "Developed a document intelligence platform with Retrieval-Augmented Generation (RAG), enabling natural-language Q&A with citation-backed, hallucination-resistant responses over uploaded PDF/DOCX documents. Implemented chunking, embedding, and vector search pipelines (ChromaDB, Ollama) with asynchronous processing and scalable multi-session chat management.",
    tags: [
      {
        name: "next.js",
        color: "blue-text-gradient",
      },
      {
        name: "python-fastapi",
        color: "green-text-gradient",
      },
      {
        name: "ollama-rag",
        color: "violet-text-gradient",
      },
    ],
    image: nexusai,
    sourceCodeLink: "https://github.com/AmnaKhan1323/nexusai",
    liveLink: "https://amnakhan1323.github.io/nexusai/",
  },
  {
    name: "Code with Amna — Interview Prep Platform",
    kind: "dsa",
    description:
      "Architected a full-stack DSA interview-prep platform with 280+ curated problems across 4 languages, structured learning roadmaps, gamified progress tracking, and a full admin CMS. Built a sandboxed multi-language code execution engine (client-side JS/Python, Judge0-backed Java/C++), timed contests with live leaderboards, and an AI tutoring assistant - built solo, end-to-end.",
    tags: [
      {
        name: "next.js-typescript",
        color: "blue-text-gradient",
      },
      {
        name: "prisma-postgresql",
        color: "green-text-gradient",
      },
      {
        name: "openai-judge0",
        color: "violet-text-gradient",
      },
    ],
    image: coderise,
    // Repo is private — no public Source link (it 404s for visitors).
    liveLink: "https://code-with-amna.onrender.com",
  },
  {
    name: "SyncBoard — Real-Time Kanban",
    kind: "cn",
    description:
      "Built a real-time collaborative Kanban board with live cursors, presence, and chat. Next.js and TypeScript frontend with NextAuth, Prisma/PostgreSQL persistence, and a Socket.io server for instant board updates across users.",
    tags: [
      {
        name: "next.js-typescript",
        color: "blue-text-gradient",
      },
      {
        name: "socket.io",
        color: "green-text-gradient",
      },
      {
        name: "prisma-postgresql",
        color: "violet-text-gradient",
      },
    ],
    image: syncboard,
    sourceCodeLink: "https://github.com/AmnaKhan1323/syncboard",
    liveLink: "https://syncboard-app-1d88.onrender.com",
  },
  {
    name: "Sentinel — Infrastructure Monitor",
    kind: "system-design",
    description:
      "Designed and built a distributed infrastructure monitoring platform covering 26 microservices, with real-time health checks, p50/p95/p99 latency dashboards, and automated anomaly detection. Architected an event-driven ingestion pipeline (Kafka, TimescaleDB) supporting high-throughput telemetry and sub-second WebSocket updates.",
    tags: [
      {
        name: "node.js-kafka",
        color: "blue-text-gradient",
      },
      {
        name: "timescaledb",
        color: "green-text-gradient",
      },
      {
        name: "aws-docker",
        color: "violet-text-gradient",
      },
    ],
    image: sentinel,
    sourceCodeLink: "https://github.com/AmnaKhan1323/sentinel",
    liveLink: "https://amnakhan1323.github.io/sentinel/",
  },
];

// Testimonials section intentionally left empty — not rendered in app
const testimonials: TTestimonial[] = [];

export { services, technologies, experiences, testimonials, projects };
