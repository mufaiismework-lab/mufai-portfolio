import { useEffect } from 'react';
import {
  DEFAULT_SOCIAL_ALT,
  DEFAULT_SOCIAL_HEIGHT,
  DEFAULT_SOCIAL_IMAGE,
  DEFAULT_SOCIAL_WIDTH,
  PRODUCTION_ORIGIN,
} from '../data/seo';

interface PageMetaProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '');
}

export function PageMeta({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  imageUrl = DEFAULT_SOCIAL_IMAGE,
  imageAlt = DEFAULT_SOCIAL_ALT,
  imageWidth = DEFAULT_SOCIAL_WIDTH,
  imageHeight = DEFAULT_SOCIAL_HEIGHT,
}: PageMetaProps) {
  useEffect(() => {
    document.title = title;

    const setOrCreateMeta = (attrName: 'property' | 'name', attrValue: string, content: string) => {
      let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const resolvedPath = normalizePath(canonicalPath ?? window.location.pathname);
    const canonicalUrl = `${PRODUCTION_ORIGIN}${resolvedPath}`;

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    setOrCreateMeta('name', 'description', description);
    setOrCreateMeta('property', 'og:type', ogType);
    setOrCreateMeta('property', 'og:title', title);
    setOrCreateMeta('property', 'og:description', description);
    setOrCreateMeta('property', 'og:url', canonicalUrl);
    setOrCreateMeta('property', 'og:image', imageUrl);
    setOrCreateMeta('property', 'og:image:width', String(imageWidth));
    setOrCreateMeta('property', 'og:image:height', String(imageHeight));
    setOrCreateMeta('property', 'og:image:alt', imageAlt);
    setOrCreateMeta('name', 'twitter:title', title);
    setOrCreateMeta('name', 'twitter:description', description);
    setOrCreateMeta('name', 'twitter:image', imageUrl);
    setOrCreateMeta('name', 'twitter:image:alt', imageAlt);
  }, [title, description, canonicalPath, ogType, imageUrl, imageAlt, imageWidth, imageHeight]);

  return null;
}
