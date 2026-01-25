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

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&family=Merriweather:wght@300;400;700&family=Montserrat:wght@400;500;600;700&family=Roboto:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-lato text-gtn-neutral-dark">
        <PageLoader />
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatBot />
      </body>
    </html>
  )
}
