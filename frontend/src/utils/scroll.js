/**
 * Smoothly scrolls the viewport to an in-page `#section` target while
 * compensating for the fixed top navigation bar and respecting reduced motion.
 */
export function scrollToSection(href, { delay = 0, fallbackOffset = 76 } = {}) {
  if (typeof window === 'undefined' || !href || !href.startsWith('#')) {
    return false;
  }

  const targetId = href.slice(1);
  const target = targetId === 'top' ? document.body : document.getElementById(targetId);
  if (!target) {
    return false;
  }

  const prefersReduced =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const behavior = prefersReduced ? 'auto' : 'smooth';

  const performScroll = () => {
    if (targetId === 'home' || targetId === 'top') {
      window.scrollTo({ top: 0, behavior });
      if (document.body.scrollTop > 0 && window.scrollY === 0) {
        document.body.scrollTo({ top: 0, behavior });
      }
    } else {
      const navBar = document.querySelector('header nav');
      const navHeight = navBar ? navBar.getBoundingClientRect().height : fallbackOffset;
      const rect = target.getBoundingClientRect();
      const currentY =
        window.scrollY ??
        window.pageYOffset ??
        document.documentElement.scrollTop ??
        document.body.scrollTop ??
        0;
      const top = Math.max(0, Math.round(rect.top + currentY - navHeight - 6));

      window.scrollTo({ top, behavior });
      if (document.body.scrollTop > 0 && window.scrollY === 0) {
        document.body.scrollTo({ top, behavior });
      }
    }

    try {
      if (window.location.hash !== href) {
        window.history.replaceState(null, '', href);
      }
    } catch {
      // Ignore history restrictions in sandboxed environments
    }
  };

  if (delay > 0) {
    window.setTimeout(() => {
      window.requestAnimationFrame(performScroll);
    }, delay);
  } else {
    window.requestAnimationFrame(performScroll);
  }

  return true;
}

/**
 * Shared click handler for in-page `#section` links.
 */
export function handleSectionLink(event, href, options) {
  if (!href || !href.startsWith('#')) return false;
  event.preventDefault();
  return scrollToSection(href, options);
}
