import type {ReactNode} from 'react'

import {SanityLive} from '@/sanity/lib/live'

export default function ContentLayout({children}: Readonly<{children: ReactNode}>) {
  return (
    <>
      {children}
      <SanityLive />
    </>
  )
}
