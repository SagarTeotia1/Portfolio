import { useEffect } from 'react';
import { awards, projects } from '../data/caseStudies';

const cdnImages = [
  ...awards.flatMap((a) => a.images ?? []),
  ...projects.flatMap((p) => p.images ?? []).filter((s) => s.startsWith('http')),
];

export default function PreloadImages() {
  useEffect(() => {
    const load = () => {
      cdnImages.forEach((src) => {
        const img = new window.Image();
        img.src = src;
      });
    };
    // Fire during browser idle time so it doesn't block first paint
    if ('requestIdleCallback' in window) {
      requestIdleCallback(load, { timeout: 1500 });
    } else {
      setTimeout(load, 800);
    }
  }, []);

  return null;
}
