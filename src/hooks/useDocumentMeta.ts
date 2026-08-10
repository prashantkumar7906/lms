import { useEffect } from 'react';

interface MetaOptions {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  schemaJson?: object;
}

const DEFAULT_TITLE = 'EduFlow LMS — Complete Learning Ecosystem for Modern Education';
const DEFAULT_DESC = 'EduFlow LMS is a next-generation learning platform with interactive courses, real-time AI grading, 15-minute mentor response SLA, accredited certificates, and enterprise LMS tools.';

export function useDocumentMeta({
  title,
  description = DEFAULT_DESC,
  keywords,
  canonical,
  ogTitle,
  ogDescription,
  ogImage = '/og-image.svg',
  schemaJson,
}: MetaOptions) {
  useEffect(() => {
    // 1. Update Title
    const finalTitle = title ? `${title} | EduFlow LMS` : DEFAULT_TITLE;
    document.title = finalTitle;

    // 2. Helper to set/create meta tag
    const setMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let metaEl = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!metaEl) {
        metaEl = document.createElement('meta');
        metaEl.setAttribute(attr, name);
        document.head.appendChild(metaEl);
      }
      metaEl.content = content;
    };

    // 3. Meta description & keywords
    setMeta('description', description);
    if (keywords) setMeta('keywords', keywords);

    // 4. Open Graph
    setMeta('og:title', ogTitle || finalTitle, true);
    setMeta('og:description', ogDescription || description, true);
    setMeta('og:image', ogImage, true);
    setMeta('og:url', window.location.href, true);

    // 5. Twitter
    setMeta('twitter:title', ogTitle || finalTitle);
    setMeta('twitter:description', ogDescription || description);
    setMeta('twitter:image', ogImage);

    // 6. Canonical
    let linkCanonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.rel = 'canonical';
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.href = canonical || window.location.href;

    // 7. Schema JSON-LD if provided
    let scriptEl: HTMLScriptElement | null = null;
    if (schemaJson) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.id = 'page-schema-json';
      scriptEl.text = JSON.stringify(schemaJson);
      document.head.appendChild(scriptEl);
    }

    return () => {
      if (scriptEl && scriptEl.parentNode) {
        scriptEl.parentNode.removeChild(scriptEl);
      }
    };
  }, [title, description, keywords, canonical, ogTitle, ogDescription, ogImage, schemaJson]);
}
