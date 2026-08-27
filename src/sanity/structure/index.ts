import {CogIcon} from '@sanity/icons/Cog'
import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Portfolio content')
    .items([
      S.listItem()
        .title('Portfolio settings')
        .icon(CogIcon)
        .child(
          S.document()
            .title('Portfolio settings')
            .schemaType('portfolioSettings')
            .documentId('portfolioSettings'),
        ),
    ])
