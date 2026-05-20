import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Roka Ramen — Crafted Ramen. Serious Flavor.',
  description: 'Housemade ramen noodles, slow-crafted 8-hour broth, and 24-hour tare. Modern Japanese ramen craft house in Yogyakarta. Halal certified.',
  keywords: 'Roka Ramen, Ramen Jogja, Japanese Ramen Jogja, Best Ramen Jogja, Housemade Ramen Jogja, Ramen Kotagede, Japanese Food Jogja',
  metadataBase: new URL('https://roka.id'),
  openGraph: {
    title: 'Roka Ramen — Crafted Ramen. Serious Flavor.',
    description: 'Modern Japanese ramen craft house in Yogyakarta. Halal certified. Housemade noodles, slow-crafted broth.',
    url: 'https://roka.id',
    siteName: 'Roka Ramen',
    type: 'restaurant',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Roka Ramen — Crafted Ramen. Serious Flavor.',
    description: 'Modern Japanese ramen craft house in Yogyakarta.',
  },
  icons: {
    icon: '/images/logo.jpg',
    apple: '/images/logo.jpg',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Roka Ramen',
  description: 'Modern Japanese ramen craft house in Yogyakarta. Halal certified.',
  url: 'https://roka.id',
  telephone: '+6285173038044',
  priceRange: 'Rp 25.000–50.000',
  servesCuisine: 'Japanese',
  hasMenu: 'https://roka.id/#menu',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Sidokabul No.8, Sorosutan',
    addressLocality: 'Kec. Umbulharjo, Kota Yogyakarta',
    addressRegion: 'Daerah Istimewa Yogyakarta',
    postalCode: '55182',
    addressCountry: 'ID',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -7.8278,
    longitude: 110.3965,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens: '10:00',
      closes: '21:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Friday', 'Saturday', 'Sunday'],
      opens: '10:00',
      closes: '22:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '11076',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
