import { useEffect } from 'react';

const SITE_URL = 'https://www.qubittech.in';
const DEFAULT_IMAGE = `${SITE_URL}/images/qubit-logo.png`;

function upsertMeta(selector, attrName, attrValue, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Updates document title, meta description, robots, canonical URL,
 * Open Graph, and Twitter Card tags for the active route.
 */
export default function usePageSEO({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  robots = 'index, follow'
}) {
  useEffect(() => {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;
    const resolvedImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

    if (title) {
      document.title = title;
      upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
      upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    }

    if (description) {
      upsertMeta('meta[name="description"]', 'name', 'description', description);
      upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
      upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    }

    upsertMeta('meta[name="robots"]', 'name', 'robots', robots);
    upsertLink('canonical', canonicalUrl);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', resolvedImage);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage);
  }, [title, description, path, image, robots]);
}

