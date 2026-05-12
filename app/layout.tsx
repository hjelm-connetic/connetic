import type { Metadata } from 'next'
import { Roboto, Poppins, Roboto_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const roboto = Roboto({ 
  subsets: ["latin"],
  weight: ['400', '500', '700', '900'],
  variable: '--font-roboto'
})

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins'
})

const robotoMono = Roboto_Mono({ 
  subsets: ["latin"],
  weight: ['400', '500', '700'],
  variable: '--font-roboto-mono'
})

export const metadata: Metadata = {
  title: 'Connetic Ventures | The Original AI Venture Fund',
  description: 'The original AI venture fund. Powered by Wendal, our AI analyst built over 7 years. Data-driven decisions. 48-hour responses. Funding opportunity for founders everywhere.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${roboto.variable} ${poppins.variable} ${robotoMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
