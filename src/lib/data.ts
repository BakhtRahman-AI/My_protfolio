import type { IconType } from "react-icons";
import { links } from "@/lib/links";
import {
  SiCplusplus,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPlotly,
  SiPostgresql,
  SiPytorch,
  SiPython,
  SiReact,
  SiScikitlearn,
} from "react-icons/si";
import { TbBrandOpenai, TbBrandVscode } from "react-icons/tb";
import {
  FaLeaf,
} from "react-icons/fa";
import {
  LuBookOpen,
  LuBot,
  LuBrain,
  LuDatabase,
  LuEye,
  LuGlobe,
  LuGraduationCap,
  LuHandshake,
  LuRocket,
  LuSparkles,
  LuTrendingUp,
  LuWallet,
} from "react-icons/lu";

/* ------------------------------------------------------------------ */
/*  About highlights                                                   */
/* ------------------------------------------------------------------ */

export type Highlight = {
  title: string;
  description: string;
  icon: IconType;
  accent: string;
};

export const highlights: Highlight[] = [
  {
    title: "Building now",
    description:
      "AI-powered solutions in agriculture, fintech and education.",
    icon: LuRocket,
    accent: "border-cyan-400/20 bg-cyan-400/10 text-cyan-300",
  },
  {
    title: "Learning deeply",
    description:
      "Advanced AI courses across machine learning, deep learning and LLMs.",
    icon: LuBookOpen,
    accent: "border-indigo-400/20 bg-indigo-400/10 text-indigo-300",
  },
  {
    title: "Exploring",
    description: "LLM applications, RAG pipelines, AI agents and MLOps.",
    icon: LuSparkles,
    accent: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
  },
  {
    title: "Open to",
    description:
      "Collaborations, freelance work and AI engineering opportunities.",
    icon: LuHandshake,
    accent: "border-sky-400/20 bg-sky-400/10 text-sky-300",
  },
];

export type Fact = {
  label: string;
  value: string;
  sub?: string;
  icon: IconType;
};

export const facts: Fact[] = [
  {
    label: "Role",
    value: "AI Engineer & Full-Stack Developer",
    icon: LuBot,
  },
  {
    label: "Education",
    value: "Riphah International University",
    sub: "Bachelor’s Degree · Graduated",
    icon: LuGraduationCap,
  },
  {
    label: "Focus",
    value: "Machine Learning · LLMs · Computer Vision",
    icon: LuBrain,
  },
  {
    label: "Ask me about",
    value: "Python · Machine Learning · React · Node.js · Databases",
    icon: LuGlobe,
  },
];

/* ------------------------------------------------------------------ */
/*  Services — "What I do"                                             */
/* ------------------------------------------------------------------ */

export type Service = {
  title: string;
  description: string;
  icon: IconType;
  accent: string;
  tags: string[];
};

export const services: Service[] = [
  {
    title: "Machine Learning",
    description:
      "Predictive models, classification, regression and clustering — trained, evaluated and tuned to turn raw data into reliable predictions.",
    icon: LuBrain,
    accent:
      "border-cyan-400/20 from-cyan-400/20 to-cyan-400/[0.03] text-cyan-300",
    tags: ["Classification", "Regression", "Clustering"],
  },
  {
    title: "LLM Applications",
    description:
      "Chatbots, RAG systems, prompt engineering and AI agents that turn large language models into focused, genuinely useful products.",
    icon: LuBot,
    accent:
      "border-indigo-400/20 from-indigo-400/20 to-indigo-400/[0.03] text-indigo-300",
    tags: ["Chatbots", "RAG", "AI Agents"],
  },
  {
    title: "Computer Vision",
    description:
      "Image classification and detection systems — including Plant Disease Detection, built to help farmers catch crop problems early.",
    icon: LuEye,
    accent:
      "border-emerald-400/20 from-emerald-400/20 to-emerald-400/[0.03] text-emerald-300",
    tags: ["Image Classification", "Detection"],
  },
  {
    title: "Data Visualization",
    description:
      "Insightful dashboards and reports that translate messy datasets into clear, decision-ready visuals.",
    icon: LuTrendingUp,
    accent:
      "border-amber-400/20 from-amber-400/20 to-amber-400/[0.03] text-amber-300",
    tags: ["Dashboards", "Reporting", "Insights"],
  },
  {
    title: "Full-Stack Development",
    description:
      "Web and mobile applications with React, React Native and Node.js — polished interfaces on top of dependable APIs.",
    icon: LuGlobe,
    accent:
      "border-sky-400/20 from-sky-400/20 to-sky-400/[0.03] text-sky-300",
    tags: ["React", "React Native", "Node.js"],
  },
  {
    title: "Database Design",
    description:
      "Relational (MySQL, PostgreSQL) and NoSQL (MongoDB) data models designed for integrity, clarity and room to grow.",
    icon: LuDatabase,
    accent:
      "border-violet-400/20 from-violet-400/20 to-violet-400/[0.03] text-violet-300",
    tags: ["MySQL", "PostgreSQL", "MongoDB"],
  },
];

/* ------------------------------------------------------------------ */
/*  Tech stack                                                         */
/* ------------------------------------------------------------------ */

export type Skill = {
  name: string;
  icon: IconType;
  color: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    description: "Core languages I build with",
    skills: [
      { name: "C++", icon: SiCplusplus, color: "text-blue-400" },
      { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
      { name: "Python", icon: SiPython, color: "text-sky-400" },
    ],
  },
  {
    title: "Frontend & Mobile",
    description: "Interfaces for web and mobile",
    skills: [
      { name: "React", icon: SiReact, color: "text-cyan-400" },
      { name: "React Native", icon: SiReact, color: "text-indigo-300" },
    ],
  },
  {
    title: "Backend",
    description: "APIs and server-side logic",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "text-green-400" },
    ],
  },
  {
    title: "Databases",
    description: "Relational and NoSQL storage",
    skills: [
      { name: "SQL", icon: LuDatabase, color: "text-sky-300" },
      { name: "MySQL", icon: SiMysql, color: "text-sky-500" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-300" },
      { name: "MongoDB", icon: SiMongodb, color: "text-green-500" },
    ],
  },
  {
    title: "AI / Machine Learning",
    description: "Models, LLMs and data",
    skills: [
      { name: "Machine Learning", icon: SiScikitlearn, color: "text-orange-400" },
      { name: "Deep Learning", icon: SiPytorch, color: "text-orange-500" },
      { name: "LLMs", icon: TbBrandOpenai, color: "text-violet-300" },
      {
        name: "Data Visualization",
        icon: SiPlotly,
        color: "text-blue-300",
      },
    ],
  },
  {
    title: "Tools",
    description: "Everyday workflow",
    skills: [
      { name: "Git", icon: SiGit, color: "text-orange-500" },
      { name: "GitHub", icon: SiGithub, color: "text-slate-200" },
      { name: "VS Code", icon: TbBrandVscode, color: "text-sky-400" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */

export type ProjectTheme = {
  surface: string;
  badge: string;
  iconBox: string;
  watermark: string;
};

export type Project = {
  title: string;
  category: string;
  description: string;
  focus: string[];
  stack: string[];
  repo: string;
  icon: IconType;
  theme: ProjectTheme;
};

export const secondaryProjects: Project[] = [
  {
    title: "Hyperlocash",
    category: "Fintech · Payments",
    description:
      "A cash and payments platform built to make local transactions simple and accessible.",
    focus: ["Digital payments", "Cash management", "Accessible fintech"],
    stack: ["React / React Native", "Node.js", "Databases"],
    repo: links.repos.hyperlocash,
    icon: LuWallet,
    theme: {
      surface: "from-indigo-500/20 via-violet-500/10 to-fuchsia-500/10",
      badge: "border-indigo-400/25 bg-indigo-400/10 text-indigo-200",
      iconBox: "border-indigo-400/25 bg-indigo-400/10 text-indigo-200",
      watermark: "text-indigo-300/10",
    },
  },
  {
    title: "ScholarNest",
    category: "EdTech · Education",
    description:
      "An education-focused platform that helps students discover and manage scholarship and learning opportunities.",
    focus: [
      "Scholarship discovery",
      "Opportunity management",
      "Student platform",
    ],
    stack: ["React", "Node.js", "Databases"],
    repo: links.repos.scholarnest,
    icon: LuGraduationCap,
    theme: {
      surface: "from-amber-500/20 via-orange-500/10 to-rose-500/10",
      badge: "border-amber-400/25 bg-amber-400/10 text-amber-200",
      iconBox: "border-amber-400/25 bg-amber-400/10 text-amber-200",
      watermark: "text-amber-300/10",
    },
  },
];

export const featuredProject = {
  title: "Plant Disease Detection using AI",
  category: "AI · Computer Vision",
  description:
    "An AI-based system that identifies plant diseases from leaf images, helping farmers detect problems early and reduce crop loss.",
  focus: ["Computer vision", "Deep learning", "Image classification"],
  stack: ["Python", "Deep Learning", "Computer Vision"],
  repo: links.repos.plantDisease,
  icon: FaLeaf,
};

/* ------------------------------------------------------------------ */
/*  Journey                                                            */
/* ------------------------------------------------------------------ */

export type JourneyItem = {
  period: string;
  title: string;
  org?: string;
  description: string;
  icon: IconType;
};

export const journey: JourneyItem[] = [
  {
    period: "Graduated",
    title: "Bachelor’s Degree",
    org: "Riphah International University",
    description:
      "Completed my undergraduate degree and began building end-to-end AI and full-stack projects.",
    icon: LuGraduationCap,
  },
  {
    period: "Now",
    title: "Building AI-powered products",
    org: "Agriculture · Fintech · Education",
    description:
      "Currently building AI-powered solutions across agriculture, fintech and education — from plant disease detection to payments and scholarship platforms.",
    icon: LuRocket,
  },
  {
    period: "Ongoing",
    title: "Deepening my AI expertise",
    description:
      "Advancing through courses in machine learning, deep learning and large language models.",
    icon: LuBookOpen,
  },
];

export const currentlyLearning = [
  "Advanced Machine Learning",
  "Deep Learning",
  "Large Language Models",
  "Retrieval-Augmented Generation (RAG)",
  "AI Agents",
  "Model Deployment",
  "MLOps",
];
