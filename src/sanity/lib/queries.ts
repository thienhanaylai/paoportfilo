import { defineQuery } from "next-sanity"

export const portfolioSettingsQuery =
  defineQuery(`*[_id == "portfolioSettings"][0]{
  name,
  brand,
  role,
  headline,
  bio,
  email,
  github,
  linkedin,
  navigation[]{_key, label, target},
  hero{
    statusLabel,
    greeting,
    secondaryRole,
    badges,
    primaryAction{label, href},
    secondaryAction{label, href},
    codeFileName,
    codeStack
  },
  about{
    heading{label, title, highlightedTitle, description},
    facts[]{_key, label, value}
  },
  skills{
    heading{label, title, highlightedTitle, description},
    groups[]{_key, title, items}
  },
  githubSection{
    heading{label, title, highlightedTitle, description},
    username,
    profileLinkLabel,
    profileDataLabel,
    loadingMessage,
    errorMessage,
    repositoryCountLabel,
    followersLabel,
    starsLabel,
    readmeStatsLabel,
    readmeStatsDescription,
    repositoryFallback,
    readmeFallback,
    featuredRepositories
  },
  projects{
    heading{label, title, highlightedTitle, description},
    projects[]{
      _key,
      number,
      name,
      banner{asset->{url}},
      category,
      description,
      technologies,
      links[]{_key, label, href, icon}
    }
  },
  experience{
    heading{label, title, highlightedTitle, description},
    statusLabel,
    positionTitle,
    highlights
  },
  contact{
    label,
    title,
    highlightedTitle,
    description,
    actionLabel,
    missingEmailLabel,
    missingLinkedinLabel
  },
  footer{tagline, copyright},
  seo{title, description, keywords}
}`)
