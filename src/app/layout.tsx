import type {Metadata} from 'next'
import type {ReactNode} from 'react'

import '../index.css'

export const metadata: Metadata = {
  title: 'Ngô Gia Bảo | Web Developer',
  description:
    'Portfolio of Ngô Gia Bảo, a Web Developer Intern focused on modern full-stack web applications.',
}

export default function RootLayout({children}: Readonly<{children: ReactNode}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
