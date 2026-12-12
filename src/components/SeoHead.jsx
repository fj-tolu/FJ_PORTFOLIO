import { useEffect } from 'react';

const SITE_ORIGIN = 'https://favourjacobs.vercel.app';

const setMetaTag = (attr, key, content) => {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

export const SeoHead = ({
  title,
  description,
  path = '/',
  image = '/og-cover.jpg',
}) => {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Favour Jacobs`
      : 'Favour Jacobs | Graphic & Brand Identity Designer';
    const url = `${SITE_ORIGIN}${path}`;
    const imageUrl = image.startsWith('http') ? image : `${SITE_ORIGIN}${image}`;

    document.title = fullTitle;
    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', url);
    setMetaTag('property', 'og:image', imageUrl);
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', imageUrl);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);
  }, [title, description, path, image]);

  return null;
};
