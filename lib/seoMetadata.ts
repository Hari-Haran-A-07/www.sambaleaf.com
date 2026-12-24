import { SITE_CONFIG } from './siteConfig';

export interface SeoConfig {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage: string;
  locale: string;
}

export const DEFAULT_SEO: SeoConfig = {
  title: `${SITE_CONFIG.brandName} | Authentic Dindigul-Style Seeraga Samba Biryani in Karur`,
  description: 'Hand-crafted Dindigul Seeraga Samba Chicken and Mutton Biryani in Karur, Tamil Nadu. Sealed in woodfire copper handis, 100% Halal certified.',
  canonicalUrl: SITE_CONFIG.siteUrl,
  ogImage: `${SITE_CONFIG.siteUrl}/images/chicken-biryani.jpg`,
  locale: 'en_IN'
};

export function buildPageMetadata({
  title,
  description,
  path = '',
  ogImage = DEFAULT_SEO.ogImage
}: {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
} = {}) {
  const pageTitle = title ? `${title} | SAMBALEAF Karur` : DEFAULT_SEO.title;
  const pageDescription = description || DEFAULT_SEO.description;
  const url = `${DEFAULT_SEO.canonicalUrl}${path.startsWith('/') ? path : `/${path}`}`;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url,
      siteName: 'SAMBALEAF Karur',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: 'SAMBALEAF Traditional Dindigul Woodfire Dum Biryani'
        }
      ],
      locale: DEFAULT_SEO.locale,
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [ogImage],
      creator: '@sambaleaf'
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1
      }
    }
  };
}

export function generateStructuredRestaurantJson() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: SITE_CONFIG.brandName,
    image: [
      `${SITE_CONFIG.siteUrl}/images/chicken-biryani.jpg`,
      `${SITE_CONFIG.siteUrl}/images/mutton-biryani.jpg`
    ],
    '@id': `${SITE_CONFIG.siteUrl}/#restaurant`,
    url: SITE_CONFIG.siteUrl,
    telephone: SITE_CONFIG.contact.hotlineTel,
    priceRange: '₹₹',
    menu: `${SITE_CONFIG.siteUrl}/#menu`,
    servesCuisine: ['Dindigul Biryani', 'South Indian', 'Tamil Traditional'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      postalCode: SITE_CONFIG.address.postalCode,
      addressRegion: SITE_CONFIG.address.state,
      addressCountry: SITE_CONFIG.address.country
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: SITE_CONFIG.hours.lunch.opens,
        closes: SITE_CONFIG.hours.lunch.closes
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: SITE_CONFIG.hours.dinner.opens,
        closes: SITE_CONFIG.hours.dinner.closes
      }
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '1280',
      bestRating: '5',
      worstRating: '1'
    }
  };
}
