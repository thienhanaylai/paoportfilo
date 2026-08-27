'use client'

import {visionTool} from '@sanity/vision'
import {defineConfig, type Template} from 'sanity'
import {structureTool} from 'sanity/structure'

import {dashboardTool} from './src/sanity/plugins/dashboard-tool'
import {schemaTypes} from './src/sanity/schemaTypes'
import {structure} from './src/sanity/structure'

export default defineConfig({
  name: 'default',
  title: 'PaoPortfilo',
  basePath: '/studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'y6465qto',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  plugins: [structureTool({structure}), dashboardTool(), visionTool()],
    templates: (templates: Template[]) =>
    templates.filter((template) => template.schemaType !== 'portfolioSettings'),
  schema: {
    types: schemaTypes,
  },
})

