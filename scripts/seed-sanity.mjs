/**
 * Seed script – pushes default portfolio data into Sanity so that the Studio
 * document is pre-populated and you don't have to type everything by hand.
 *
 * Usage:  npm run seed
 *         (or)  node scripts/seed-sanity.mjs
 *
 * The script reads project ID, dataset and token from .env.local via
 * a tiny manual parser (no extra dependency).
 */

import { createClient } from "@sanity/client";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

/* ── Read .env.local ───────────────────────────────────────────────── */
const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(__dirname, "..", ".env.local");
const envVars = {};
try {
  readFileSync(envPath, "utf-8")
    .split("\n")
    .forEach((line) => {
      const match = line.match(/^([^#=]+)=(.*)$/);
      if (match) envVars[match[1].trim()] = match[2].trim();
    });
} catch {
  console.error("⚠  Could not read .env.local – make sure it exists.");
  process.exit(1);
}

const projectId =
  envVars.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset =
  envVars.NEXT_PUBLIC_SANITY_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token =
  envVars.NEXT_PUBLIC_SANITY_TOKEN || process.env.NEXT_PUBLIC_SANITY_TOKEN;

if (!projectId || !token) {
  console.error(
    "⚠  Missing NEXT_PUBLIC_SANITY_PROJECT_ID or NEXT_PUBLIC_SANITY_TOKEN in .env.local"
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2026-08-27",
  useCdn: false,
});

/* ── Document payload ──────────────────────────────────────────────── */

const doc = {
  _id: "portfolioSettings",
  _type: "portfolioSettings",

  /* ─ Identity ─ */
  name: "Ngô Gia Bảo",
  brand: "NgôGiaBảo",
  role: "Web Developer Intern",
  headline:
    "I'm a Web Developer Intern passionate about building clean, modern and user-friendly web applications.",
  bio: "I'm Ngô Gia Bảo, a Web Developer Intern focused on Full-stack Web Development. I enjoy building modern web applications, learning new technologies and improving my development skills through real-world projects.",

  /* ─ Integrations ─ */
  email: "",
  github: "https://github.com/thienhanaylai",
  linkedin: "",

  /* ─ Navigation ─ */
  navigation: [
    { _key: "home", _type: "navigationItem", label: "Home", target: "home" },
    { _key: "about", _type: "navigationItem", label: "About", target: "about" },
    { _key: "skills", _type: "navigationItem", label: "Skills", target: "skills" },
    { _key: "projects", _type: "navigationItem", label: "Projects", target: "projects" },
    { _key: "experience", _type: "navigationItem", label: "Experience", target: "experience" },
    { _key: "contact", _type: "navigationItem", label: "Contact", target: "contact" },
  ],

  /* ─ Hero ─ */
  hero: {
    _type: "heroSection",
    statusLabel: "WEB DEVELOPER INTERN",
    greeting: "Hello, I'm",
    secondaryRole: "MERN Stack Developer",
    badges: ["React.js", "Node.js", "Express.js", "MongoDB"],
    primaryAction: {
      _type: "portfolioAction",
      label: "View Projects",
      href: "#projects",
    },
    secondaryAction: {
      _type: "portfolioAction",
      label: "Contact Me",
      href: "#contact",
    },
    codeFileName: "developer.js",
    codeStack: ["MongoDB", "Express.js", "React.js", "Node.js"],
  },

  /* ─ About ─ */
  about: {
    _type: "aboutSection",
    heading: {
      _type: "sectionHeading",
      label: "01 / ABOUT",
      title: "About",
      highlightedTitle: "Me.",
      description:
        "I'm Ngô Gia Bảo, a Web Developer Intern focused on Full-stack Web Development. I enjoy building modern web applications, learning new technologies and improving my development skills through real-world projects.",
    },
    facts: [
      { _key: "name", _type: "portfolioFact", label: "Name", value: "Ngô Gia Bảo" },
      { _key: "role", _type: "portfolioFact", label: "Role", value: "Web Developer Intern" },
      { _key: "focus", _type: "portfolioFact", label: "Focus", value: "Full-stack Development" },
      { _key: "stack", _type: "portfolioFact", label: "Main Stack", value: "MERN Stack" },
    ],
  },

  /* ─ Skills ─ */
  skills: {
    _type: "skillsSection",
    heading: {
      _type: "sectionHeading",
      label: "02 / SKILLS",
      title: "Tech",
      highlightedTitle: "Stack.",
      description:
        "Core technologies I use to build interfaces, services and full-stack web experiences.",
    },
    groups: [
      {
        _key: "frontend",
        _type: "skillGroup",
        title: "Frontend",
        items: ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "Tailwind CSS"],
      },
      {
        _key: "backend",
        _type: "skillGroup",
        title: "Backend",
        items: ["Node.js", "Express.js", "REST API"],
      },
      {
        _key: "database",
        _type: "skillGroup",
        title: "Database",
        items: ["MongoDB", "Mongoose"],
      },
      {
        _key: "tools",
        _type: "skillGroup",
        title: "Tools",
        items: ["Git", "GitHub", "Postman", "VS Code"],
      },
    ],
  },

  /* ─ GitHub Section ─ */
  githubSection: {
    _type: "githubSection",
    heading: {
      _type: "sectionHeading",
      label: "LIVE / GITHUB DATA",
      title: "GitHub",
      highlightedTitle: "Snapshot.",
      description: "",
    },
    username: "thienhanaylai",
    profileLinkLabel: "View profile",
    profileDataLabel: "Data updated from GitHub REST API",
    loadingMessage: "Loading live data from GitHub…",
    errorMessage: "GitHub data is temporarily unavailable.",
    repositoryCountLabel: "public repos",
    followersLabel: "followers",
    starsLabel: "stars",
    readmeStatsLabel: "README STATS",
    readmeStatsDescription:
      "Automatically generated GitHub contribution overview.",
    repositoryFallback: "Open source project",
    readmeFallback: "README preview unavailable.",
    featuredRepositories: ["fe-paopizza", "PaoPhim"],
  },

  /* ─ Projects ─ */
  projects: {
    _type: "projectsSection",
    heading: {
      _type: "sectionHeading",
      label: "03 / PROJECTS",
      title: "Selected",
      highlightedTitle: "Work.",
      description:
        "Two real projects where I explored full-stack workflows and thoughtful user experiences.",
    },
    projects: [
      {
        _key: "paopizza",
        _type: "portfolioProject",
        number: "01",
        name: "PaoPizza",
        category: "Pizza ordering platform",
        description:
          "A full-stack pizza ordering platform that allows users to browse store-specific menus, customize products, manage their cart and place online orders.",
        technologies: ["React / Next.js", "Node.js", "Express.js", "MongoDB"],
        links: [
          {
            _key: "demo",
            _type: "projectLink",
            label: "Live Demo",
            href: "https://pizza.pao.io.vn",
            icon: "external",
          },
          {
            _key: "frontend",
            _type: "projectLink",
            label: "Frontend",
            href: "https://github.com/thienhanaylai/fe-paopizza",
            icon: "github",
          },
          {
            _key: "backend",
            _type: "projectLink",
            label: "Backend",
            href: "https://github.com/thienhanaylai/be-paopizza",
            icon: "github",
          },
        ],
      },
      {
        _key: "paophim",
        _type: "portfolioProject",
        number: "02",
        name: "PaoPhim",
        category: "Movie discovery app",
        description:
          "A modern movie browsing application focused on discovering movies through a clean, responsive and smooth user interface.",
        technologies: ["React", "Responsive UI", "Movie discovery"],
        links: [
          {
            _key: "demo",
            _type: "projectLink",
            label: "Live Demo",
            href: "https://paophim.app",
            icon: "external",
          },
          {
            _key: "github",
            _type: "projectLink",
            label: "GitHub",
            href: "https://github.com/thienhanaylai/PaoPhim",
            icon: "github",
          },
        ],
      },
    ],
  },

  /* ─ Experience ─ */
  experience: {
    _type: "experienceSection",
    heading: {
      _type: "sectionHeading",
      label: "04 / EXPERIENCE",
      title: "Experience.",
      highlightedTitle: "",
      description:
        "Continuously learning through focused practice and building projects from idea to implementation.",
    },
    statusLabel: "CURRENT",
    positionTitle: "Web Developer Intern",
    highlights: [
      "Building responsive web interfaces.",
      "Developing and integrating REST APIs.",
      "Working with MongoDB databases.",
      "Connecting frontend and backend services.",
      "Using Git and GitHub for version control.",
      "Learning clean code and software development practices.",
    ],
  },

  /* ─ Contact ─ */
  contact: {
    _type: "contactSection",
    label: "05 / CONTACT",
    title: "Let's Work",
    highlightedTitle: "Together.",
    description:
      "I'm currently looking for Web Developer Internship opportunities where I can contribute to real-world projects and continue improving as a Full-stack Developer.",
    actionLabel: "Contact Me",
    missingEmailLabel: "Add your email in Sanity Studio",
    missingLinkedinLabel: "LinkedIn — add your profile link",
  },

  /* ─ Footer ─ */
  footer: {
    _type: "footerSection",
    tagline: "Web Developer Intern · MERN Stack Developer",
    copyright: "© 2026 Ngô Gia Bảo",
  },

  /* ─ SEO ─ */
  seo: {
    _type: "seoSettings",
    title: "Ngô Gia Bảo | Web Developer",
    description:
      "Portfolio of Ngô Gia Bảo, a Web Developer Intern focused on modern full-stack web applications.",
    keywords: [
      "Ngô Gia Bảo",
      "Web Developer",
      "Next.js",
      "React",
      "MERN Stack",
    ],
  },
};

/* ── Push to Sanity ────────────────────────────────────────────────── */

const draftDoc = { ...doc, _id: `drafts.${doc._id}` };

console.log(`\n🚀  Seeding portfolio data into Sanity …`);
console.log(`    Project : ${projectId}`);
console.log(`    Dataset : ${dataset}\n`);

try {
  await client
    .transaction()
    .createOrReplace(doc)       // published
    .createOrReplace(draftDoc)  // draft
    .commit();

  console.log(`✅  Published : ${doc._id}`);
  console.log(`✅  Draft     : ${draftDoc._id}`);
  console.log(`    Name      : ${doc.name}`);
  console.log(`\n🎉  Done! Open /studio to review your data.\n`);
} catch (err) {
  console.error("❌  Failed to seed data:\n", err.message || err);
  process.exit(1);
}

