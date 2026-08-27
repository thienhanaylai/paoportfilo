import type { Metadata } from "next"
import { cache } from "react"

import PortfolioPage from "@/App"
import { defaultSettings, withDefaults } from "@/portfolio-settings"
import { sanityFetch } from "@/sanity/lib/live"
import { portfolioSettingsQuery } from "@/sanity/lib/queries"

const getPortfolioSettings = cache(async () => {
  try {
    const { data } = await sanityFetch({
      query: portfolioSettingsQuery,
      stega: false,
    })

    return withDefaults(data)
  } catch {
    return defaultSettings
  }
})

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getPortfolioSettings()

  return {
    title: settings.seo.title,
    description: settings.seo.description,
    keywords: settings.seo.keywords,
  }
}

export default async function HomePage() {
  const settings = await getPortfolioSettings()

  return <PortfolioPage settings={settings} />
}
