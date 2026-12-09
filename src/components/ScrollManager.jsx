import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// On every navigation: scroll to the requested section (set by CtaLink via
// router state), otherwise back to the top of the new page.
export default function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    const target = location.state && location.state.scrollTo;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = reduce ? 'auto' : 'smooth';

    if (target) {
      // wait a tick so the new page has rendered
      const id = window.setTimeout(() => {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior, block: 'start' });
      }, 0);
      return () => window.clearTimeout(id);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [location]);

  return null;
}
