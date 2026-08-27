import type { PortfolioSettingsQueryResult } from "./sanity.types"

export type NavigationTarget = "home" | "about" | "skills" | "projects" | "experience" | "contact"

export type SectionHeading = {
  label: string
  title: string
  highlightedTitle: string
  description: string
}

export type PortfolioAction = {
  label: string
  href: string
}

export type PortfolioProject = {
  _key: string
  number: string
  name: string
  bannerUrl?: string
  category: string
  description: string
  technologies: string[]
  className: "pizza" | "movie"
  links: Array<{
    _key: string
    label: string
    href: string
    icon: "external" | "github"
  }>
}

export type PortfolioSettings = {
  name: string
  brand: string
  role: string
  headline: string
  bio: string
  email: string
  github: string
  linkedin: string
  navigation: Array<{
    _key: string
    label: string
    target: NavigationTarget
  }>
  hero: {
    statusLabel: string
    greeting: string
    secondaryRole: string
    badges: string[]
    primaryAction: PortfolioAction
    secondaryAction: PortfolioAction
    codeFileName: string
    codeStack: string[]
  }
  about: {
    heading: SectionHeading
    facts: Array<{ _key: string; label: string; value: string }>
  }
  skills: {
    heading: SectionHeading
    groups: Array<{ _key: string; title: string; items: string[] }>
  }
  githubSection: {
    heading: SectionHeading
    username: string
    profileLinkLabel: string
    profileDataLabel: string
    loadingMessage: string
    errorMessage: string
    repositoryCountLabel: string
    followersLabel: string
    starsLabel: string
    readmeStatsLabel: string
    readmeStatsDescription: string
    repositoryFallback: string
    readmeFallback: string
    featuredRepositories: string[]
  }
  projects: {
    heading: SectionHeading
    items: PortfolioProject[]
  }
  experience: {
    heading: SectionHeading
    statusLabel: string
    positionTitle: string
    highlights: string[]
  }
  contact: {
    label: string
    title: string
    highlightedTitle: string
    description: string
    actionLabel: string
    missingEmailLabel: string
    missingLinkedinLabel: string
  }
  footer: {
    tagline: string
    copyright: string
  }
  seo: {
    title: string
    description: string
    keywords: string[]
  }
}

export const defaultSettings: PortfolioSettings = {
  name: "Ngô Gia Bảo",
  brand: "NgôGiaBảo",
  role: "Web Developer Intern",
  headline:
    "I'm a Web Developer Intern passionate about building clean, modern and user-friendly web applications.",
  bio: "I'm Ngô Gia Bảo, a Web Developer Intern focused on Full-stack Web Development. I enjoy building modern web applications, learning new technologies and improving my development skills through real-world projects.",
  email: "",
  github: "https://github.com/thienhanaylai",
  linkedin: "",
  navigation: [
    { _key: "home", label: "Home", target: "home" },
    { _key: "about", label: "About", target: "about" },
    { _key: "skills", label: "Skills", target: "skills" },
    { _key: "projects", label: "Projects", target: "projects" },
    { _key: "experience", label: "Experience", target: "experience" },
    { _key: "contact", label: "Contact", target: "contact" },
  ],
  hero: {
    statusLabel: "WEB DEVELOPER INTERN",
    greeting: "Hello, I'm",
    secondaryRole: "MERN Stack Developer",
    badges: ["React.js", "Node.js", "Express.js", "MongoDB"],
    primaryAction: { label: "View Projects", href: "#projects" },
    secondaryAction: { label: "Contact Me", href: "#contact" },
    codeFileName: "developer.js",
    codeStack: ["MongoDB", "Express.js", "React.js", "Node.js"],
  },
  about: {
    heading: {
      label: "01 / ABOUT",
      title: "About",
      highlightedTitle: "Me.",
      description:
        "I'm Ngô Gia Bảo, a Web Developer Intern focused on Full-stack Web Development. I enjoy building modern web applications, learning new technologies and improving my development skills through real-world projects.",
    },
    facts: [
      { _key: "name", label: "Name", value: "Ngô Gia Bảo" },
      { _key: "role", label: "Role", value: "Web Developer Intern" },
      { _key: "focus", label: "Focus", value: "Full-stack Development" },
      { _key: "stack", label: "Main Stack", value: "MERN Stack" },
    ],
  },
  skills: {
    heading: {
      label: "02 / SKILLS",
      title: "Tech",
      highlightedTitle: "Stack.",
      description:
        "Core technologies I use to build interfaces, services and full-stack web experiences.",
    },
    groups: [
      {
        _key: "frontend",
        title: "Frontend",
        items: [
          "HTML",
          "CSS",
          "JavaScript",
          "React.js",
          "Next.js",
          "Tailwind CSS",
        ],
      },
      {
        _key: "backend",
        title: "Backend",
        items: ["Node.js", "Express.js", "REST API"],
      },
      { _key: "database", title: "Database", items: ["MongoDB", "Mongoose"] },
      {
        _key: "tools",
        title: "Tools",
        items: ["Git", "GitHub", "Postman", "VS Code"],
      },
    ],
  },
  githubSection: {
    heading: {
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
  projects: {
    heading: {
      label: "03 / PROJECTS",
      title: "Selected",
      highlightedTitle: "Work.",
      description:
        "Two real projects where I explored full-stack workflows and thoughtful user experiences.",
    },
    items: [
      {
        _key: "paopizza",
        number: "01",
        name: "PaoPizza",
        category: "Pizza ordering platform",
        description:
          "A full-stack pizza ordering platform that allows users to browse store-specific menus, customize products, manage their cart and place online orders.",
        technologies: ["React / Next.js", "Node.js", "Express.js", "MongoDB"],
        className: "pizza",
        links: [
          {
            _key: "demo",
            label: "Live Demo",
            href: "https://pizza.pao.io.vn",
            icon: "external",
          },
          {
            _key: "frontend",
            label: "Frontend",
            href: "https://github.com/thienhanaylai/fe-paopizza",
            icon: "github",
          },
          {
            _key: "backend",
            label: "Backend",
            href: "https://github.com/thienhanaylai/be-paopizza",
            icon: "github",
          },
        ],
      },
      {
        _key: "paophim",
        number: "02",
        name: "PaoPhim",
        category: "Movie discovery app",
        description:
          "A modern movie browsing application focused on discovering movies through a clean, responsive and smooth user interface.",
        technologies: ["React", "Responsive UI", "Movie discovery"],
        className: "movie",
        links: [
          {
            _key: "demo",
            label: "Live Demo",
            href: "https://paophim.app",
            icon: "external",
          },
          {
            _key: "github",
            label: "GitHub",
            href: "https://github.com/thienhanaylai/PaoPhim",
            icon: "github",
          },
        ],
      },
    ],
  },
  experience: {
    heading: {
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
  contact: {
    label: "05 / CONTACT",
    title: "Let's Work",
    highlightedTitle: "Together.",
    description:
      "I'm currently looking for Web Developer Internship opportunities where I can contribute to real-world projects and continue improving as a Full-stack Developer.",
    actionLabel: "Contact Me",
    missingEmailLabel: "Add your email in Sanity Studio",
    missingLinkedinLabel: "LinkedIn — add your profile link",
  },
  footer: {
    tagline: "Web Developer Intern · MERN Stack Developer",
    copyright: "© 2026 Ngô Gia Bảo",
  },
  seo: {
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
}

const mergeHeading = (
  value: {
    label?: string | null
    title?: string | null
    highlightedTitle?: string | null
    description?: string | null
  } | null | undefined,
  fallback: SectionHeading,
): SectionHeading => ({
  label: value?.label ?? fallback.label,
  title: value?.title ?? fallback.title,
  highlightedTitle: value?.highlightedTitle ?? fallback.highlightedTitle,
  description: value?.description ?? fallback.description,
})

export function withDefaults(
  document: PortfolioSettingsQueryResult,
): PortfolioSettings {
  if (!document) return defaultSettings

  return {
    name: document.name ?? defaultSettings.name,
    brand: document.brand ?? defaultSettings.brand,
    role: document.role ?? defaultSettings.role,
    headline: document.headline ?? defaultSettings.headline,
    bio: document.bio ?? defaultSettings.bio,
    email: document.email ?? defaultSettings.email,
    github: document.github ?? defaultSettings.github,
    linkedin: document.linkedin ?? defaultSettings.linkedin,
    navigation:
      document.navigation?.map((item) => ({
        _key: item._key,
        label: item.label,
        target: item.target,
      })) ?? defaultSettings.navigation,
    hero: {
      statusLabel:
        document.hero?.statusLabel ?? defaultSettings.hero.statusLabel,
      greeting: document.hero?.greeting ?? defaultSettings.hero.greeting,
      secondaryRole:
        document.hero?.secondaryRole ?? defaultSettings.hero.secondaryRole,
      badges: document.hero?.badges ?? defaultSettings.hero.badges,
      primaryAction: {
        label:
          document.hero?.primaryAction?.label ??
          defaultSettings.hero.primaryAction.label,
        href:
          document.hero?.primaryAction?.href ??
          defaultSettings.hero.primaryAction.href,
      },
      secondaryAction: {
        label:
          document.hero?.secondaryAction?.label ??
          defaultSettings.hero.secondaryAction.label,
        href:
          document.hero?.secondaryAction?.href ??
          defaultSettings.hero.secondaryAction.href,
      },
      codeFileName:
        document.hero?.codeFileName ?? defaultSettings.hero.codeFileName,
      codeStack: document.hero?.codeStack ?? defaultSettings.hero.codeStack,
    },
    about: {
      heading: mergeHeading(document.about?.heading, {
        ...defaultSettings.about.heading,
        description: document.bio ?? defaultSettings.bio,
      }),
      facts:
        document.about?.facts?.map((fact) => ({
          _key: fact._key,
          label: fact.label ?? "",
          value: fact.value ?? "",
        })) ?? defaultSettings.about.facts,
    },
    skills: {
      heading: mergeHeading(
        document.skills?.heading,
        defaultSettings.skills.heading,
      ),
      groups:
        document.skills?.groups?.map((group) => ({
          _key: group._key,
          title: group.title ?? "",
          items: group.items ?? [],
        })) ?? defaultSettings.skills.groups,
    },
    githubSection: {
      heading: mergeHeading(
        document.githubSection?.heading,
        defaultSettings.githubSection.heading,
      ),
      username:
        document.githubSection?.username ??
        defaultSettings.githubSection.username,
      profileLinkLabel:
        document.githubSection?.profileLinkLabel ??
        defaultSettings.githubSection.profileLinkLabel,
      profileDataLabel:
        document.githubSection?.profileDataLabel ??
        defaultSettings.githubSection.profileDataLabel,
      loadingMessage:
        document.githubSection?.loadingMessage ??
        defaultSettings.githubSection.loadingMessage,
      errorMessage:
        document.githubSection?.errorMessage ??
        defaultSettings.githubSection.errorMessage,
      repositoryCountLabel:
        document.githubSection?.repositoryCountLabel ??
        defaultSettings.githubSection.repositoryCountLabel,
      followersLabel:
        document.githubSection?.followersLabel ??
        defaultSettings.githubSection.followersLabel,
      starsLabel:
        document.githubSection?.starsLabel ??
        defaultSettings.githubSection.starsLabel,
      readmeStatsLabel:
        document.githubSection?.readmeStatsLabel ??
        defaultSettings.githubSection.readmeStatsLabel,
      readmeStatsDescription:
        document.githubSection?.readmeStatsDescription ??
        defaultSettings.githubSection.readmeStatsDescription,
      repositoryFallback:
        document.githubSection?.repositoryFallback ??
        defaultSettings.githubSection.repositoryFallback,
      readmeFallback:
        document.githubSection?.readmeFallback ??
        defaultSettings.githubSection.readmeFallback,
      featuredRepositories:
        document.githubSection?.featuredRepositories ??
        defaultSettings.githubSection.featuredRepositories,
    },
    projects: {
      heading: mergeHeading(
        document.projects?.heading,
        defaultSettings.projects.heading,
      ),
      items:
        document.projects?.projects?.map((project, projectIndex) => ({
          _key: project._key,
          number: project.number ?? String(projectIndex + 1).padStart(2, "0"),
          name: project.name ?? "",
          bannerUrl: project.banner?.asset?.url ?? undefined,
          category: project.category ?? "",
          description: project.description ?? "",
          technologies: project.technologies ?? [],
          className: projectIndex % 2 === 0 ? "pizza" : "movie",
          links:
            project.links?.map((link) => ({
              _key: link._key,
              label: link.label ?? "",
              href: link.href ?? "#",
              icon: link.icon ?? "external",
            })) ?? [],
        })) ?? defaultSettings.projects.items,
    },
    experience: {
      heading: mergeHeading(
        document.experience?.heading,
        defaultSettings.experience.heading,
      ),
      statusLabel:
        document.experience?.statusLabel ??
        defaultSettings.experience.statusLabel,
      positionTitle:
        document.experience?.positionTitle ??
        defaultSettings.experience.positionTitle,
      highlights:
        document.experience?.highlights ??
        defaultSettings.experience.highlights,
    },
    contact: {
      label: document.contact?.label ?? defaultSettings.contact.label,
      title: document.contact?.title ?? defaultSettings.contact.title,
      highlightedTitle:
        document.contact?.highlightedTitle ??
        defaultSettings.contact.highlightedTitle,
      description:
        document.contact?.description ?? defaultSettings.contact.description,
      actionLabel:
        document.contact?.actionLabel ?? defaultSettings.contact.actionLabel,
      missingEmailLabel:
        document.contact?.missingEmailLabel ??
        defaultSettings.contact.missingEmailLabel,
      missingLinkedinLabel:
        document.contact?.missingLinkedinLabel ??
        defaultSettings.contact.missingLinkedinLabel,
    },
    footer: {
      tagline: document.footer?.tagline ?? defaultSettings.footer.tagline,
      copyright: document.footer?.copyright ?? defaultSettings.footer.copyright,
    },
    seo: {
      title: document.seo?.title ?? defaultSettings.seo.title,
      description: document.seo?.description ?? defaultSettings.seo.description,
      keywords: document.seo?.keywords ?? defaultSettings.seo.keywords,
    },
  }
}
