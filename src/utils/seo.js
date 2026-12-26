import { useEffect } from 'react';

// Per-page SEO title + meta description for the demo SPA.
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | Lumina Dental, Uttara` : 'Lumina Dental — Uttara Sector 4, Dhaka | Demo Concept';
    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) meta.setAttribute('content', description);
  }, [title, description]);
}
