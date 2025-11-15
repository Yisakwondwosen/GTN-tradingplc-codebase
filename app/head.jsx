export default function Head() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'GTN Trading PLC',
    url: siteUrl,
    logo: `${siteUrl}/gtn-hero.png`,
    telephone: '+251929296548',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Addis Ababa',
      addressCountry: 'ET',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 9.010793,
      longitude: 38.761252,
    },
  }

  return (
    <>
      <meta name="geo.region" content="ET-AA" />
      <meta name="geo.placename" content="Addis Ababa" />
      <meta name="geo.position" content="9.010793;38.761252" />
      <meta name="ICBM" content="9.010793, 38.761252" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
    </>
  )
}
