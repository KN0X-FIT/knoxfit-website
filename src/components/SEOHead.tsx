import { createContext, useContext, useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  structuredData?: object;
  twitterCard?: string;
  twitterSite?: string;
  twitterCreator?: string;
  ogSiteName?: string;
  ogUrl?: string;
  articleAuthor?: string;
  articleSection?: string;
  robots?: string;
  locale?: string;
  alternateLanguages?: { hrefLang: string; href: string }[];
  breadcrumb?: { name: string; url: string }[];
}

export const PrerenderHead = createContext<((head: SEOHeadProps) => void) | null>(null);

export function SEOHead({
  title,
  description: pageDescription,
  keywords = "online fitness coaching, personalized workout plans, diet coaching, home workouts, strength training, body recomposition",
  canonical,
  ogImage = "https://kn0x.fit/hero-image.webp",
  ogType = "website",
  structuredData,
  twitterCard = "summary_large_image",
  twitterSite = "@KN0X_FIT",
  twitterCreator = "@KN0X_FIT",
  ogSiteName = "KN0X-FIT - Expert Fitness Coaching",
  ogUrl,
  articleAuthor,
  articleSection,
  robots = "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  locale = "en_US",
  alternateLanguages = [],
  breadcrumb = []
}: SEOHeadProps) {
  const description = canonical === 'https://kn0x.fit/testimonials/'
    ? 'Explore KN0X-FIT client stories and before-and-after photos. See how clients worked on strength, muscle gain and fat loss.'
    : pageDescription;
  const collect = useContext(PrerenderHead);
  collect?.({ title, description, canonical, keywords, ogImage, ogType, robots, structuredData, breadcrumb });
  useEffect(() => {
    // Update title
    document.title = title;

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }

    // Update meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords);
    }

    // Update robots meta
    const metaRobots = document.querySelector('meta[name="robots"]');
    if (metaRobots) {
      metaRobots.setAttribute('content', robots);
    }

    // Update viewport meta
    const metaViewport = document.querySelector('meta[name="viewport"]');
    if (metaViewport) {
      metaViewport.setAttribute('content', 'width=device-width, initial-scale=1.0, viewport-fit=cover');
    }

    // Update canonical URL
    if (canonical) {
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonical);
    }

    // Add hreflang tags for internationalization
    alternateLanguages.forEach(lang => {
      let link = document.querySelector(`link[hreflang="${lang.hrefLang}"]`);
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'alternate');
        link.setAttribute('hreflang', lang.hrefLang);
        document.head.appendChild(link);
      }
      link.setAttribute('href', lang.href);
    });

    // Update Open Graph tags
    const ogTitleMeta = document.querySelector('meta[property="og:title"]');
    if (ogTitleMeta) {
      ogTitleMeta.setAttribute('content', title);
    }

    const ogDescriptionMeta = document.querySelector('meta[property="og:description"]');
    if (ogDescriptionMeta) {
      ogDescriptionMeta.setAttribute('content', description);
    }

    const ogImageMeta = document.querySelector('meta[property="og:image"]');
    if (ogImageMeta) {
      ogImageMeta.setAttribute('content', ogImage);
    }

    const ogTypeMeta = document.querySelector('meta[property="og:type"]');
    if (ogTypeMeta) {
      ogTypeMeta.setAttribute('content', ogType);
    }

    // Update additional Open Graph tags
    const ogSiteNameMeta = document.querySelector('meta[property="og:site_name"]');
    if (ogSiteNameMeta) {
      ogSiteNameMeta.setAttribute('content', ogSiteName);
    }

    const ogLocaleMeta = document.querySelector('meta[property="og:locale"]');
    if (ogLocaleMeta) {
      ogLocaleMeta.setAttribute('content', locale);
    }

    const pageUrl = ogUrl || canonical;
    if (pageUrl) {
      const ogUrlMeta = document.querySelector('meta[property="og:url"]');
      if (ogUrlMeta) {
        ogUrlMeta.setAttribute('content', pageUrl);
      }
    }

    const ogImageAltMeta = document.querySelector('meta[property="og:image:alt"]');
    if (ogImageAltMeta) {
      ogImageAltMeta.setAttribute('content', title);
    }

    if (pageUrl) {
      document.querySelector('meta[name="twitter:url"]')?.setAttribute('content', pageUrl);
    }

    // Update Twitter meta tags
    const twitterCardMeta = document.querySelector('meta[name="twitter:card"]');
    if (twitterCardMeta) {
      twitterCardMeta.setAttribute('content', twitterCard);
    }

    const twitterSiteMeta = document.querySelector('meta[name="twitter:site"]');
    if (twitterSiteMeta) {
      twitterSiteMeta.setAttribute('content', twitterSite);
    }

    const twitterCreatorMeta = document.querySelector('meta[name="twitter:creator"]');
    if (twitterCreatorMeta) {
      twitterCreatorMeta.setAttribute('content', twitterCreator);
    }

    const twitterTitleMeta = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitleMeta) {
      twitterTitleMeta.setAttribute('content', title);
    }

    const twitterDescriptionMeta = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescriptionMeta) {
      twitterDescriptionMeta.setAttribute('content', description);
    }

    const twitterImageMeta = document.querySelector('meta[name="twitter:image"]');
    if (twitterImageMeta) {
      twitterImageMeta.setAttribute('content', ogImage);
    }

    const twitterImageAltMeta = document.querySelector('meta[name="twitter:image:alt"]');
    if (twitterImageAltMeta) {
      twitterImageAltMeta.setAttribute('content', title);
    }

    // Add article-specific meta tags if provided
    if (articleAuthor) {
      const articleAuthorMeta = document.querySelector('meta[name="author"]');
      if (articleAuthorMeta) {
        articleAuthorMeta.setAttribute('content', articleAuthor);
      }
    }

    if (articleSection) {
      const articleSectionMeta = document.querySelector('meta[property="article:section"]');
      if (articleSectionMeta) {
        articleSectionMeta.setAttribute('content', articleSection);
      }
    }

  }, [title, description, keywords, canonical, ogImage, ogType, structuredData, twitterCard, twitterSite, twitterCreator, ogSiteName, ogUrl, articleAuthor, articleSection, robots, locale, alternateLanguages, breadcrumb]);

  // Emit the same markup during prerender and client navigation. React removes it on unmount.
  const trail = breadcrumb.length ? breadcrumb : canonical && canonical !== "https://kn0x.fit/" ? [
    { name: "Home", url: "https://kn0x.fit/" },
    ...(ogType === "article" ? [{ name: "Blog", url: "https://kn0x.fit/blog/" }] : []),
    { name: title.split(" | ")[0], url: canonical }
  ] : [];
  const breadcrumbs = trail.length > 1 ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, url }, index) => ({
      "@type": "ListItem", position: index + 1, name, item: url
    }))
  } : null;
  return <>
    {structuredData && <script type="application/ld+json" data-seo="structured-data"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />}
    {breadcrumbs && <script type="application/ld+json" data-breadcrumb="structured-data"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }} />}
  </>;
}
