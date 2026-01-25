import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ChatBot from '@/components/ChatBot'
import PageLoader from '@/components/PageLoader'

export const metadata = {
  title: 'GTN Trading PLC - Solutions Beyond Boundaries',
  description: 'A dynamic multi-sector company specializing in Import/Export, Advertising, and Event Organizing.',
  applicationName: 'GTN Trading PLC',
  keywords: [
    'GTN Trading PLC',
    'Import Export',
    'Advertising Agency',
    'Event Organizing',
    'Ethiopia',
    'Addis Ababa',
  ],
  authors: [{ name: 'GTN Trading PLC' }],
  creator: 'GTN Trading PLC',
  publisher: 'GTN Trading PLC',
  category: 'Business',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'GTN Trading PLC - Solutions Beyond Boundaries',
    description:
      'A dynamic multi-sector company specializing in Import/Export, Advertising, and Event Organizing.',
    siteName: 'GTN Trading PLC',
    images: [
      {
        url: '/gtn-hero.png',
        width: 1200,
        height: 630,
        alt: 'GTN Trading PLC',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GTN Trading PLC - Solutions Beyond Boundaries',
    description:
      'A dynamic multi-sector company specializing in Import/Export, Advertising, and Event Organizing.',
    images: ['/gtn-hero.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}


export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f766e',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'GTN Trading PLC',
  url: 'https://gtntrading.com',
  logo: 'https://gtntrading.com/gtn-logo.png',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+251-982-658-786',
    contactType: 'customer service',
    areaServed: 'ET',
    availableLanguage: ['en', 'am'],
  },
  sameAs: [
    'https://www.facebook.com/gtntrading',
    'https://www.linkedin.com/company/gtntrading',
  ],
}


import { Lato, Merriweather, Montserrat, Roboto } from 'next/font/google'

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-lato',
  display: 'swap',
})

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-merriweather',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${lato.variable} ${merriweather.variable} ${montserrat.variable} ${roboto.variable}`}>
      <body className="font-lato text-gtn-neutral-dark">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PageLoader />
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatBot />
      </body>
    </html>
  )
}
