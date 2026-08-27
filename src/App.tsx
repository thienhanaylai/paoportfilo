"use client"

import { useEffect, useState, type ReactNode } from "react"
import ReactBitsBackground from "./components/ReactBitsBackground"
import type {
  PortfolioProject,
  PortfolioSettings,
  SectionHeading,
} from "./portfolio-settings"

type IconName = "github" | "linkedin" | "arrow" | "mail" | "sun" | "moon" | "menu" | "close" | "external"
function Icon({ name, size = 17 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    github: (
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.89c-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.54 1.05 1.54 1.05.9 1.58 2.35 1.12 2.93.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.05 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 7.43c.85 0 1.7.12 2.49.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.92-2.35 4.78-4.58 5.04.36.32.68.93.68 1.87v2.77c0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    ),
    linkedin: (
      <>
        <path d="M6.5 8.5H3.25V21H6.5V8.5ZM4.87 3A1.88 1.88 0 1 0 4.9 6.75 1.88 1.88 0 0 0 4.87 3ZM20.75 13.83c0-3.77-2-5.52-4.68-5.52-2.16 0-3.13 1.19-3.67 2.02V8.5H9.16V21h3.24v-6.19c0-1.63.31-3.2 2.33-3.2 1.99 0 2.02 1.86 2.02 3.3V21H20v-6.17l.75-1Z" />
      </>
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </>
    ),
    moon: (
      <path d="M20.4 15.2A8.5 8.5 0 0 1 8.8 3.6 8.5 8.5 0 1 0 20.4 15.2Z" />
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    external: (
      <>
        <path d="M14 4h6v6" />
        <path d="M20 4 11 13" />
        <path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5" />
      </>
    ),
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={name === "github" || name === "linkedin" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}
function Reveal({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`reveal ${className}`}>{children}</div>
}

function SectionTitle({ heading }: { heading: SectionHeading }) {
  return (
    <>
      <p className="section-tag">{heading.label}</p>
      <div className="section-head">
        <h2>
          {heading.title}
          {heading.highlightedTitle && (
            <>
              {" "}
              <em>{heading.highlightedTitle}</em>
            </>
          )}
        </h2>
        {heading.description && <p>{heading.description}</p>}
      </div>
    </>
  )
}

function Navbar({
  settings,
  dark,
  setDark,
}: {
  settings: PortfolioSettings
  dark: boolean
  setDark: (value: boolean) => void
}) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("home")
  useEffect(() => {
    const onScroll = () => {
      let current = "home"
      document.querySelectorAll("section[id]").forEach((section) => {
        if (window.scrollY >= (section as HTMLElement).offsetTop - 120)
          current = section.id
      })
      setActive(current)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  const go = (target: string) => {
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" })
    setOpen(false)
  }
  return (
    <header className="nav-wrap">
      <nav className="nav shell">
        <button className="brand" onClick={() => go("home")}>
          {settings.brand}
          <span>.</span>
        </button>
        <div className="nav-links">
          {settings.navigation.map((item) => (
            <button
              className={active === item.target ? "active" : ""}
              onClick={() => go(item.target)}
              key={item._key}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="nav-actions">
          <button
            className="icon-button"
            onClick={() => setDark(!dark)}
            aria-label="Toggle mode"
          >
            <Icon name={dark ? "sun" : "moon"} />
          </button>
          <button
            className="icon-button mobile-menu"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </nav>
      {open && (
        <div className="mobile-nav">
          {settings.navigation.map((item) => (
            <button onClick={() => go(item.target)} key={item._key}>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
function Hero({ settings }: { settings: PortfolioSettings }) {
  const nameParts = settings.name.split(" ")
  const first = nameParts.slice(0, -1).join(" ") || settings.name
  const last = nameParts.at(-1) || ""
  return (
    <section id="home" className="hero shell">
      <Reveal>
        <p className="eyebrow">
          <i /> {settings.hero.statusLabel}
        </p>
        <p className="hello">{settings.hero.greeting}</p>
        <h1>
          {first} <em>{last}</em>
        </h1>
        <p className="hero-role">
          {settings.role} <span>/ {settings.hero.secondaryRole}</span>
        </p>
        <p className="hero-text">{settings.headline}</p>
        <div className="badges">
          {settings.hero.badges.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="hero-buttons">
          <a className="button primary" href={settings.hero.primaryAction.href}>
            {settings.hero.primaryAction.label} <Icon name="arrow" />
          </a>
          <a
            className="button secondary"
            href={settings.hero.secondaryAction.href}
          >
            {settings.hero.secondaryAction.label}
          </a>
        </div>
        <div className="socials">
          <a
            href={settings.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Icon name="github" />
          </a>
          <a
            className="placeholder-social"
            href={settings.linkedin || undefined}
            title={
              settings.linkedin
                ? "LinkedIn"
                : "Add LinkedIn URL in Sanity Studio"
            }
            aria-label="LinkedIn"
          >
            <Icon name="linkedin" />
          </a>
        </div>
      </Reveal>
      <Reveal className="code-stage">
        <div className="code-card">
          <div className="window-top">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
            <b>{settings.hero.codeFileName}</b>
          </div>
          <pre>
            <code>
              <span>const</span> developer = {"{"}
              {`\n`} name: <i>&quot;{settings.name}&quot;</i>,{`\n`} role:{" "}
              <i>&quot;{settings.role}&quot;</i>,{`\n`} stack: [{`\n`}{" "}
              <i>
                {settings.hero.codeStack
                  .map((item) => `"${item}"`)
                  .join(",\n ")}
              </i>
              {`\n`} ]{`\n`}
              {"}"};
            </code>
          </pre>
        </div>
      </Reveal>
    </section>
  )
}
function About({ settings }: { settings: PortfolioSettings }) {
  return (
    <section id="about" className="section shell">
      <Reveal>
        <SectionTitle heading={settings.about.heading} />
      </Reveal>
      <Reveal>
        <dl className="facts">
          {settings.about.facts.map((fact) => (
            <div key={fact._key}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
function Skills({ settings }: { settings: PortfolioSettings }) {
  return (
    <section id="skills" className="section shell">
      <Reveal>
        <SectionTitle heading={settings.skills.heading} />
      </Reveal>
      <div className="skills-grid">
        {settings.skills.groups.map((group) => (
          <Reveal key={group._key}>
            <article className="skill-group">
              <h3>{group.title}</h3>
              <div>
                {group.items.map((item) => (
                  <span className="skill" key={item}>
                    <i>{item.charAt(0)}</i>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="project-card">
      <div className={`project-preview ${project.className}`}>
        <span>{project.number}</span>
        {project.bannerUrl ? (
          <img
            className="project-banner"
            src={project.bannerUrl}
            alt={`${project.name} banner`}
            loading="lazy"
          />
        ) : (
          <div className="preview-window">
            <i />
            <i />
            <i />
            <b />
          </div>
        )}
      </div>
      <div className="project-content">
        <p className="project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="badges">
          {project.technologies.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="project-links">
          {project.links.map((link) => (
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              key={link._key}
            >
              {link.label} <Icon name={link.icon} size={14} />
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

type GitHubStats = {
  public_repos: number
  followers: number
  following: number
  avatar_url: string
  updated_at: string
}
type Repository = {
  name: string
  html_url: string
  description: string | null
  stargazers_count: number
  language: string | null
  updated_at: string
}
type GitHubEvent = {
  type: string
  created_at: string
  payload: { commits?: Array<{ sha: string }> }
}
type ContributionDay = { date: string; count: number; level?: number }
function decodeReadme(content: string) {
  try {
    return decodeURIComponent(
      Array.prototype.map
        .call(
          atob(content.replace(/\n/g, "")),
          (char: string) =>
            `%${`00${char.charCodeAt(0).toString(16)}`.slice(-2)}`,
        )
        .join(""),
    )
  } catch {
    return ""
  }
}
function GitHubLive({ settings }: { settings: PortfolioSettings }) {
  const content = settings.githubSection
  const profileUrl = `https://github.com/${content.username}`
  const featuredRepositoryKey = content.featuredRepositories.join(",")
  const [stats, setStats] = useState<GitHubStats | null>(null)
  const [repos, setRepos] = useState<Repository[]>([])
  const [readmes, setReadmes] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
  const [contribDays, setContribDays] = useState<ContributionDay[]>([])
  const [totalCommits, setTotalCommits] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    const get = async () => {
      try {
        const [profile, repositories] = await Promise.all([
          fetch(`https://api.github.com/users/${content.username}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${content.username}/repos?per_page=100&sort=updated`,
            { signal: controller.signal },
          ),
        ])
        if (!profile.ok || !repositories.ok)
          throw new Error("GitHub API unavailable")
        const user = (await profile.json()) as GitHubStats
        const repoList = (await repositories.json()) as Repository[]
        setStats(user)
        setRepos(repoList)
        const entries = await Promise.all(
          content.featuredRepositories.map(async (name) => {
            const res = await fetch(
              `https://api.github.com/repos/${content.username}/${name}/readme`,
              { signal: controller.signal },
            )
            if (!res.ok) return [name, ""] as const
            const data = (await res.json()) as { content: string }
            return [name, decodeReadme(data.content)] as const
          }),
        )
        setReadmes(Object.fromEntries(entries))

        /* Contribution calendar matching the GitHub profile graph (last year) */
        try {
          const res = await fetch(
            `https://github-contributions-api.jogruber.de/v4/${content.username}?y=last`,
            { signal: controller.signal },
          )
          if (!res.ok) throw new Error("Contributions API unavailable")
          const data = (await res.json()) as {
            total: { lastYear: number }
            contributions: ContributionDay[]
          }
          setContribDays(data.contributions)
          setTotalCommits(data.total.lastYear)
        } catch {
          /* Fallback: events API (last ~90 days, up to 300 events) */
          try {
            const eventPages = await Promise.all(
              [1, 2, 3].map((page) =>
                fetch(
                  `https://api.github.com/users/${content.username}/events?per_page=100&page=${page}`,
                  { signal: controller.signal },
                ).then((r) => (r.ok ? r.json() : []))
              ),
            )
            const allEvents = (eventPages as GitHubEvent[][]).flat()
            const dayMap: Record<string, number> = {}
            let commits = 0
            for (const evt of allEvents) {
              if (evt.type === "PushEvent" && evt.payload.commits) {
                const day = evt.created_at.slice(0, 10)
                const count = evt.payload.commits.length
                dayMap[day] = (dayMap[day] || 0) + count
                commits += count
              }
            }
            const days: ContributionDay[] = []
            const today = new Date()
            for (let i = 83; i >= 0; i--) {
              const d = new Date(today)
              d.setDate(d.getDate() - i)
              const key = d.toISOString().slice(0, 10)
              days.push({ date: key, count: dayMap[key] || 0 })
            }
            const maxCount = Math.max(...days.map((d) => d.count), 1)
            for (const d of days) {
              d.level =
                d.count === 0
                  ? 0
                  : d.count <= maxCount * 0.25
                    ? 1
                    : d.count <= maxCount * 0.5
                      ? 2
                      : d.count <= maxCount * 0.75
                        ? 3
                        : 4
            }
            setContribDays(days)
            setTotalCommits(commits)
          } catch { /* contribution data is optional */ }
        }

        setStatus("ready")
      } catch (error) {
        if (!controller.signal.aborted) setStatus("error")
      }
    }
    get()
    return () => controller.abort()
  }, [content.username, featuredRepositoryKey])
  const totalStars = repos.reduce(
    (total, repo) => total + repo.stargazers_count,
    0,
  )
  const featured = content.featuredRepositories
    .map((name) => repos.find((repo) => repo.name === name))
    .filter((repo): repo is Repository => Boolean(repo))
  return (
    <section className="github-live shell" aria-label="GitHub live activity">
      <Reveal>
        <div className="github-heading">
          <div>
            <p className="section-tag">{content.heading.label}</p>
            <h2>
              {content.heading.title}
              {content.heading.highlightedTitle && (
                <>
                  {" "}
                  <em>{content.heading.highlightedTitle}</em>
                </>
              )}
            </h2>
          </div>
          <a href={profileUrl} target="_blank" rel="noreferrer">
            {content.profileLinkLabel} <Icon name="external" size={15} />
          </a>
        </div>
        {status === "loading" && (
          <p className="github-state">{content.loadingMessage}</p>
        )}
        {status === "error" && (
          <p className="github-state">
            {content.errorMessage}{" "}
            <a href={profileUrl} target="_blank" rel="noreferrer">
              {content.profileLinkLabel}.
            </a>
          </p>
        )}
        {status === "ready" && stats && (
          <>
            <div className="github-profile">
              <img
                src={stats.avatar_url}
                alt={`GitHub avatar of ${settings.name}`}
              />
              <div>
                <strong>@{content.username}</strong>
                <span>{content.profileDataLabel}</span>
              </div>
              <div className="github-numbers">
                <b>
                  <i>{stats.public_repos}</i> {content.repositoryCountLabel}
                </b>
                <b>
                  <i>{stats.followers}</i> {content.followersLabel}
                </b>
                <b>
                  <i>{totalStars}</i> {content.starsLabel}
                </b>
              </div>
            </div>
            <div className="readme-stats">
              <div>
                <p className="section-tag">{content.readmeStatsLabel}</p>
                <p>{content.readmeStatsDescription}</p>
              </div>
              <div className="github-stats-card">
                <div className="github-stats-grid">
                  <div className="github-stats-item">
                    <span className="github-stats-value">{stats.public_repos}</span>
                    <span className="github-stats-label">Repos</span>
                  </div>
                  <div className="github-stats-item">
                    <span className="github-stats-value">{totalStars}</span>
                    <span className="github-stats-label">Stars</span>
                  </div>
                  <div className="github-stats-item">
                    <span className="github-stats-value">{stats.followers}</span>
                    <span className="github-stats-label">Followers</span>
                  </div>
                  <div className="github-stats-item">
                    <span className="github-stats-value">{stats.following}</span>
                    <span className="github-stats-label">Following</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="github-graphs">
              {(() => {
                const langMap: Record<string, number> = {}
                for (const repo of repos) {
                  if (repo.language) langMap[repo.language] = (langMap[repo.language] || 0) + 1
                }
                const sorted = Object.entries(langMap).sort(([,a],[,b]) => b - a).slice(0, 5)
                const max = sorted[0]?.[1] ?? 1
                return sorted.length > 0 ? (
                  <div className="github-langs">
                    <p className="github-langs-title">Top Languages</p>
                    {sorted.map(([lang, count]) => (
                      <div className="github-lang-row" key={lang}>
                        <span className="github-lang-name">{lang}</span>
                        <div className="github-lang-bar">
                          <div className="github-lang-fill" style={{width: `${(count / max) * 100}%`}} />
                        </div>
                        <span className="github-lang-count">{count}</span>
                      </div>
                    ))}
                  </div>
                ) : null
              })()}
              <div className="github-contributions">
                <div className="github-contrib-header">
                  <p className="github-langs-title">Contributions</p>
                  <span className="github-contrib-total">
                    {totalCommits}{" "}
                    {contribDays.length > 90 ? "in the last year" : "in the last 12 weeks"}
                  </span>
                </div>
                <div className="github-heatmap">
                  {(() => {
                    const cells: Array<ContributionDay | null> = []
                    if (contribDays.length > 0) {
                      const padStart = new Date(
                        `${contribDays[0].date}T00:00:00Z`,
                      ).getUTCDay()
                      for (let i = 0; i < padStart; i++) cells.push(null)
                      cells.push(...contribDays)
                      while (cells.length % 7 !== 0) cells.push(null)
                    }
                    return cells.map((cell, i) =>
                      cell ? (
                        <div
                          key={cell.date}
                          className={`github-heatmap-cell level-${cell.level ?? 0}`}
                          title={`${cell.date}: ${cell.count} contribution${cell.count !== 1 ? "s" : ""}`}
                        />
                      ) : (
                        <div key={`pad-${i}`} className="github-heatmap-cell empty" />
                      ),
                    )
                  })()}
                </div>
                <div className="github-heatmap-legend">
                  <span>Less</span>
                  <div className="github-heatmap-cell level-0" />
                  <div className="github-heatmap-cell level-1" />
                  <div className="github-heatmap-cell level-2" />
                  <div className="github-heatmap-cell level-3" />
                  <div className="github-heatmap-cell level-4" />
                  <span>More</span>
                </div>
              </div>
            </div>
            <div className="github-repos">
              {featured.map((repo) => (
                <article key={repo.name}>
                  <div>
                    <p>{repo.language || "Repository"}</p>
                    <h3>{repo.name}</h3>
                    <span>
                      {repo.description || content.repositoryFallback}
                    </span>
                  </div>
                  <div className="repo-meta">
                    <span>★ {repo.stargazers_count}</span>
                    <a href={repo.html_url} target="_blank" rel="noreferrer">
                      <Icon name="github" size={15} />
                    </a>
                  </div>
                  <p className="readme">
                    {readmes[repo.name]
                      ? readmes[repo.name]
                          .replace(/[#*_`]/g, "")
                          .replace(/\s+/g, " ")
                          .trim()
                          .slice(0, 150) + "…"
                      : content.readmeFallback}
                  </p>
                </article>
              ))}
            </div>
          </>
        )}
      </Reveal>
    </section>
  )
}

function Projects({ settings }: { settings: PortfolioSettings }) {
  return (
    <section id="projects" className="section shell projects">
      <Reveal>
        <SectionTitle heading={settings.projects.heading} />
      </Reveal>
      <div className="projects-grid">
        {settings.projects.items.map((project) => (
          <Reveal key={project._key}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
function Experience({ settings }: { settings: PortfolioSettings }) {
  return (
    <section id="experience" className="section shell">
      <Reveal>
        <SectionTitle heading={settings.experience.heading} />
      </Reveal>
      <Reveal>
        <article className="experience-card">
          <div>
            <span className="current">{settings.experience.statusLabel}</span>
            <h3>{settings.experience.positionTitle}</h3>
          </div>
          <ul>
            {settings.experience.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </Reveal>
    </section>
  )
}
function Contact({ settings }: { settings: PortfolioSettings }) {
  return (
    <section id="contact" className="section shell contact">
      <Reveal>
        <p className="section-tag">{settings.contact.label}</p>
        <div className="contact-inner">
          <div>
            <h2>
              {settings.contact.title}
              {settings.contact.highlightedTitle && (
                <>
                  {" "}
                  <em>{settings.contact.highlightedTitle}</em>
                </>
              )}
            </h2>
            <p>{settings.contact.description}</p>
          </div>
          <div className="contact-actions">
            <a
              className="button primary"
              href={settings.email ? `mailto:${settings.email}` : "#"}
            >
              {settings.contact.actionLabel} <Icon name="arrow" />
            </a>
            <p>
              <Icon name="mail" />{" "}
              <span>
                {settings.email || settings.contact.missingEmailLabel}
              </span>
            </p>
            <a href={settings.github} target="_blank" rel="noreferrer">
              <Icon name="github" /> {settings.github.replace("https://", "")}
            </a>
            {settings.linkedin ? (
              <a href={settings.linkedin} target="_blank" rel="noreferrer">
                <Icon name="linkedin" />{" "}
                {settings.linkedin.replace("https://", "")}
              </a>
            ) : (
              <p className="placeholder">
                <Icon name="linkedin" /> {settings.contact.missingLinkedinLabel}
              </p>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
function Footer({ settings }: { settings: PortfolioSettings }) {
  return (
    <footer className="footer shell">
      <strong>{settings.name}</strong>
      <p>{settings.footer.tagline}</p>
      <a
        href={settings.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <Icon name="github" />
      </a>
      <small>{settings.footer.copyright}</small>
    </footer>
  )
}
export function PortfolioPage({ settings }: { settings: PortfolioSettings }) {
  const [dark, setDark] = useState(true)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting && entry.target.classList.add("is-visible"),
        ),
      { threshold: 0.1 },
    )
    document
      .querySelectorAll(".reveal")
      .forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])
  return (
    <main className={dark ? "site dark" : "site"}>
      <ReactBitsBackground dark={dark} />
      <Navbar settings={settings} dark={dark} setDark={setDark} />
      <Hero settings={settings} />
      <About settings={settings} />
      <Skills settings={settings} />
      <GitHubLive settings={settings} />
      <Projects settings={settings} />
      <Experience settings={settings} />
      <Contact settings={settings} />
      <Footer settings={settings} />
    </main>
  )
}

export default PortfolioPage
