import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  jsonLd?: Record<string, unknown>;
}

const BASE_URL = "https://kinnexitgroup.com.au";
const SITE_NAME = "Kinnex IT Group";
const DEFAULT_DESCRIPTION = "Perth's one-stop managed IT partner. Cybersecurity, 3CX phone systems, network infrastructure, cloud solutions, and web development — all from one team with 20 years of hands-on experience.";
const DEFAULT_OG_IMAGE = `${BASE_URL}/images/kinnex-icon.png`;

export default function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  canonical,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
  jsonLd,
}: SEOProps) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Managed IT Services Perth`;
  const fullCanonical = canonical ? `${BASE_URL}${canonical}` : BASE_URL;

  useEffect(() => {
    // Update document title
    document.title = fullTitle;

    // Helper to set or create meta tags
    const setMeta = (attr: string, key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    // Standard meta
    setMeta("name", "description", description);
    setMeta("name", "robots", "index, follow");

    // Open Graph
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:image", ogImage);
    setMeta("property", "og:url", fullCanonical);
    setMeta("property", "og:type", ogType);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:locale", "en_AU");

    // Twitter Card
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", ogImage);

    // Canonical link
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", fullCanonical);

    // JSON-LD structured data
    const existingScript = document.querySelector('script[data-seo-jsonld]');
    if (existingScript) existingScript.remove();

    if (jsonLd) {
      const script = document.createElement("script");
      script.setAttribute("type", "application/ld+json");
      script.setAttribute("data-seo-jsonld", "true");
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      // Cleanup JSON-LD on unmount
      const script = document.querySelector('script[data-seo-jsonld]');
      if (script) script.remove();
    };
  }, [fullTitle, description, ogImage, fullCanonical, ogType, jsonLd]);

  return null;
}

// Pre-built JSON-LD schemas
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://kinnexitgroup.com.au",
  name: "Kinnex IT Group",
  description: DEFAULT_DESCRIPTION,
  url: "https://kinnexitgroup.com.au",
  telephone: "1300 744 908",
  email: "hello@kinnexitgroup.com.au",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Perth",
    addressRegion: "WA",
    addressCountry: "AU",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -31.9505,
    longitude: 115.8605,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:30",
  },
  priceRange: "$$",
  areaServed: {
    "@type": "City",
    name: "Perth",
  },
  sameAs: [],
  image: DEFAULT_OG_IMAGE,
  aggregateRating: undefined,
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Kinnex IT Group",
  url: "https://kinnexitgroup.com.au",
  logo: DEFAULT_OG_IMAGE,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+61-1300-744-908",
    contactType: "customer service",
    areaServed: "AU",
    availableLanguage: "English",
  },
};

export const serviceSchema = (serviceName: string, serviceDescription: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: serviceName,
  description: serviceDescription,
  provider: {
    "@type": "LocalBusiness",
    name: "Kinnex IT Group",
    url: "https://kinnexitgroup.com.au",
  },
  areaServed: {
    "@type": "City",
    name: "Perth",
  },
});
