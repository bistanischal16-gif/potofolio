import { useEffect } from 'react';
import { useSiteData } from '@/context/SiteDataContext';

interface SeoHeadProps {
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({ title, description, image, type = 'website', noIndex = false }: SeoHeadProps) {
  const { settings } = useSiteData();

  useEffect(() => {
    const fullTitle = title
      ? `${title} — ${settings.siteTitle}`
      : `${settings.siteTitle} — ${settings.siteTagline}`;
    const metaDesc = description || settings.defaultSeoDescription;

    document.title = fullTitle;
    upsertMeta('name', 'description', metaDesc);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', metaDesc);
    upsertMeta('property', 'og:type', type);
    if (image) {
      upsertMeta('property', 'og:image', image);
    }
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
  }, [title, description, image, type, noIndex, settings.siteTitle, settings.siteTagline, settings.defaultSeoDescription]);

  return null;
}
