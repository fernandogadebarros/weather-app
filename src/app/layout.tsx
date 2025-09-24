import type { Metadata } from 'next'
import localFont from 'next/font/local'
import '@/styles/global.css'
import { Header } from '@/components/layout/header'

const bricolageGrotesque = localFont({
  src: [
    {
      path: '../fonts/BricolageGrotesque-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-bricolage-grotesque',
})

const dmSans = localFont({
  src: [
    {
      path: '../fonts/DMSans-Light.ttf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../fonts/DMSans-Medium.ttf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../fonts/DMSans-SemiBold.ttf',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../fonts/DMSans-SemiBoldItalic.ttf',
      weight: '600',
      style: 'italic',
    },
    {
      path: '../fonts/DMSans-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  title: 'Weather App',
  description: 'Weather App',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${bricolageGrotesque.variable} ${dmSans.variable} bg-neutral-900 antialiased`}
      >
        <Header />
        {children}
      </body>
    </html>
  )
}
