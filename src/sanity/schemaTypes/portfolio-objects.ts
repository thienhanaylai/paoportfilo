import { CaseIcon } from "@sanity/icons/Case"
import { CodeIcon } from "@sanity/icons/Code"
import { DocumentTextIcon } from "@sanity/icons/DocumentText"
import { EnvelopeIcon } from "@sanity/icons/Envelope"
import { GithubIcon } from "@sanity/icons/Github"
import { LinkIcon } from "@sanity/icons/Link"
import { MenuIcon } from "@sanity/icons/Menu"
import { ProjectsIcon } from "@sanity/icons/Projects"
import { TagIcon } from "@sanity/icons/Tag"
import { UserIcon } from "@sanity/icons/User"
import { defineArrayMember, defineField, defineType } from "sanity"

const sectionHeadingFields = [
  defineField({ name: "label", title: "Section label", type: "string" }),
  defineField({ name: "title", title: "Title", type: "string" }),
  defineField({
    name: "highlightedTitle",
    title: "Highlighted title",
    type: "string",
  }),
  defineField({
    name: "description",
    title: "Description",
    type: "text",
    rows: 3,
    validation: (rule) =>
      rule.max(320).warning("Keep section introductions concise."),
  }),
]

export const sectionHeading = defineType({
  name: "sectionHeading",
  title: "Section heading",
  type: "object",
  icon: DocumentTextIcon,
  fields: sectionHeadingFields,
  preview: {
    select: { title: "title", subtitle: "label" },
  },
})

export const navigationItem = defineType({
  name: "navigationItem",
  title: "Navigation item",
  type: "object",
  icon: MenuIcon,
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "target",
      title: "Target section",
      type: "string",
      options: {
        list: [
          { title: "Home", value: "home" },
          { title: "About", value: "about" },
          { title: "Skills", value: "skills" },
          { title: "Projects", value: "projects" },
          { title: "Experience", value: "experience" },
          { title: "Contact", value: "contact" },
        ],
        layout: "dropdown",
      },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "target" },
  },
})

export const portfolioAction = defineType({
  name: "portfolioAction",
  title: "Action link",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({ name: "label", title: "Label", type: "string" }),
    defineField({
      name: "href",
      title: "Link or section anchor",
      type: "string",
      description: "Examples: #projects, /resume.pdf or https://example.com",
      validation: (rule) =>
        rule.custom((value) => {
          if (!value) return true
          return /^(#|\/|https?:\/\/|mailto:)/.test(value)
            ? true
            : "Use a section anchor, relative path, HTTP(S) URL or mailto link."
        }),
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "href" },
  },
})

export const portfolioFact = defineType({
  name: "portfolioFact",
  title: "About fact",
  type: "object",
  icon: UserIcon,
  fields: [
    defineField({ name: "label", title: "Label", type: "string" }),
    defineField({ name: "value", title: "Value", type: "string" }),
  ],
  preview: {
    select: { title: "label", subtitle: "value" },
  },
})

export const skillGroup = defineType({
  name: "skillGroup",
  title: "Skill group",
  type: "object",
  icon: TagIcon,
  fields: [
    defineField({ name: "title", title: "Group title", type: "string" }),
    defineField({
      name: "items",
      title: "Skills",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.unique(),
    }),
  ],
  preview: {
    select: { title: "title", items: "items" },
    prepare: ({ title, items }) => ({
      title,
      subtitle: Array.isArray(items) ? `${items.length} skills` : undefined,
    }),
  },
})

export const projectLink = defineType({
  name: "projectLink",
  title: "Project link",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({ name: "label", title: "Label", type: "string" }),
    defineField({
      name: "href",
      title: "URL",
      type: "url",
      validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      options: {
        list: [
          { title: "External link", value: "external" },
          { title: "GitHub", value: "github" },
        ],
        layout: "radio",
      },
      initialValue: "external",
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "href" },
  },
})

export const portfolioProject = defineType({
  name: "portfolioProject",
  title: "Project",
  type: "object",
  icon: ProjectsIcon,
  fields: [
    defineField({ name: "number", title: "Display number", type: "string" }),
    defineField({ name: "name", title: "Project name", type: "string" }),
    defineField({ name: "category", title: "Category", type: "string" }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      validation: (rule) =>
        rule.max(400).warning("Long text may overflow the project card."),
    }),
    defineField({
      name: "banner",
      title: "Banner image",
      type: "image",
      options: { hotspot: true },
      description: "Project banner/screenshot image displayed on the card.",
    }),
    defineField({
      name: "technologies",
      title: "Technologies",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "links",
      title: "Links",
      type: "array",
      of: [defineArrayMember({ type: "projectLink" })],
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "category" },
  },
})

export const heroSection = defineType({
  name: "heroSection",
  title: "Hero section",
  type: "object",
  icon: CodeIcon,
  fields: [
    defineField({ name: "statusLabel", title: "Status label", type: "string" }),
    defineField({ name: "greeting", title: "Greeting", type: "string" }),
    defineField({
      name: "secondaryRole",
      title: "Secondary role",
      type: "string",
    }),
    defineField({
      name: "badges",
      title: "Technology badges",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "primaryAction",
      title: "Primary action",
      type: "portfolioAction",
    }),
    defineField({
      name: "secondaryAction",
      title: "Secondary action",
      type: "portfolioAction",
    }),
    defineField({
      name: "codeFileName",
      title: "Code card filename",
      type: "string",
    }),
    defineField({
      name: "codeStack",
      title: "Code card stack",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.unique(),
    }),
  ],
})

export const aboutSection = defineType({
  name: "aboutSection",
  title: "About section",
  type: "object",
  icon: UserIcon,
  fields: [
    defineField({ name: "heading", title: "Heading", type: "sectionHeading" }),
    defineField({
      name: "facts",
      title: "Facts",
      type: "array",
      of: [defineArrayMember({ type: "portfolioFact" })],
    }),
  ],
})

export const skillsSection = defineType({
  name: "skillsSection",
  title: "Skills section",
  type: "object",
  icon: TagIcon,
  fields: [
    defineField({ name: "heading", title: "Heading", type: "sectionHeading" }),
    defineField({
      name: "groups",
      title: "Skill groups",
      type: "array",
      of: [defineArrayMember({ type: "skillGroup" })],
    }),
  ],
})

export const githubSection = defineType({
  name: "githubSection",
  title: "GitHub section",
  type: "object",
  icon: GithubIcon,
  fields: [
    defineField({ name: "heading", title: "Heading", type: "sectionHeading" }),
    defineField({ name: "username", title: "GitHub username", type: "string" }),
    defineField({
      name: "profileLinkLabel",
      title: "Profile link label",
      type: "string",
    }),
    defineField({
      name: "profileDataLabel",
      title: "Profile data label",
      type: "string",
    }),
    defineField({
      name: "loadingMessage",
      title: "Loading message",
      type: "string",
    }),
    defineField({
      name: "errorMessage",
      title: "Error message",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "repositoryCountLabel",
      title: "Repository count label",
      type: "string",
    }),
    defineField({
      name: "followersLabel",
      title: "Followers label",
      type: "string",
    }),
    defineField({ name: "starsLabel", title: "Stars label", type: "string" }),
    defineField({
      name: "readmeStatsLabel",
      title: "README stats label",
      type: "string",
    }),
    defineField({
      name: "readmeStatsDescription",
      title: "README stats description",
      type: "string",
    }),
    defineField({
      name: "repositoryFallback",
      title: "Repository description fallback",
      type: "string",
    }),
    defineField({
      name: "readmeFallback",
      title: "README fallback",
      type: "string",
    }),
    defineField({
      name: "featuredRepositories",
      title: "Featured repository names",
      type: "array",
      description: "Use exact GitHub repository names.",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.unique(),
    }),
  ],
})

export const projectsSection = defineType({
  name: "projectsSection",
  title: "Projects section",
  type: "object",
  icon: ProjectsIcon,
  fields: [
    defineField({ name: "heading", title: "Heading", type: "sectionHeading" }),
    defineField({
      name: "projects",
      title: "Projects",
      type: "array",
      of: [defineArrayMember({ type: "portfolioProject" })],
    }),
  ],
})

export const experienceSection = defineType({
  name: "experienceSection",
  title: "Experience section",
  type: "object",
  icon: CaseIcon,
  fields: [
    defineField({ name: "heading", title: "Heading", type: "sectionHeading" }),
    defineField({ name: "statusLabel", title: "Status label", type: "string" }),
    defineField({
      name: "positionTitle",
      title: "Position title",
      type: "string",
    }),
    defineField({
      name: "highlights",
      title: "Highlights",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.unique(),
    }),
  ],
})

export const contactSection = defineType({
  name: "contactSection",
  title: "Contact section",
  type: "object",
  icon: EnvelopeIcon,
  fields: [
    defineField({ name: "label", title: "Section label", type: "string" }),
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({
      name: "highlightedTitle",
      title: "Highlighted title",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "actionLabel",
      title: "Contact button label",
      type: "string",
    }),
    defineField({
      name: "missingEmailLabel",
      title: "Missing email message",
      type: "string",
    }),
    defineField({
      name: "missingLinkedinLabel",
      title: "Missing LinkedIn message",
      type: "string",
    }),
  ],
})

export const footerSection = defineType({
  name: "footerSection",
  title: "Footer",
  type: "object",
  icon: DocumentTextIcon,
  fields: [
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({ name: "copyright", title: "Copyright", type: "string" }),
  ],
})

export const seoSettings = defineType({
  name: "seoSettings",
  title: "SEO settings",
  type: "object",
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: "title",
      title: "Page title",
      type: "string",
      validation: (rule) =>
        rule
          .max(60)
          .warning("Search engines may truncate titles over 60 characters."),
    }),
    defineField({
      name: "description",
      title: "Meta description",
      type: "text",
      rows: 3,
      validation: (rule) =>
        rule
          .max(160)
          .warning(
            "Search engines may truncate descriptions over 160 characters.",
          ),
    }),
    defineField({
      name: "keywords",
      title: "Keywords",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
      validation: (rule) => rule.unique(),
    }),
  ],
})

export const portfolioObjectTypes = [
  sectionHeading,
  navigationItem,
  portfolioAction,
  portfolioFact,
  skillGroup,
  projectLink,
  portfolioProject,
  heroSection,
  aboutSection,
  skillsSection,
  githubSection,
  projectsSection,
  experienceSection,
  contactSection,
  footerSection,
  seoSettings,
]
