import React, { useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

// The landing page is lazy-loaded, so a section may not exist yet right after
// navigating to "/". Poll briefly for it instead of relying on the URL hash.
const SECTION_WAIT_MS = 3000;

// Returns a cancel function so an unmounting link can stop the poll.
function scrollToSectionWhenReady(sectionId) {
  const deadline = performance.now() + SECTION_WAIT_MS;
  const behavior = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  let frameId = 0;

  const attempt = () => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior, block: 'start' });
      return;
    }
    if (performance.now() < deadline) frameId = requestAnimationFrame(attempt);
  };
  frameId = requestAnimationFrame(attempt);
  return () => cancelAnimationFrame(frameId);
}

/**
 * Renders a SiteLinkItem (see siteLinks.js) as the right element for its kind.
 * @param {{ link: import('./siteLinks').SiteLinkItem, className?: string }} props
 */
export default function SiteLink({ link, className }) {
  const navigate = useNavigate();
  const location = useLocation();
  const cancelPoll = useRef(null);

  // Stop any pending section poll when the link unmounts.
  useEffect(() => () => cancelPoll.current?.(), []);

  if (link.kind === 'external') {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {link.label}
      </a>
    );
  }

  if (link.kind === 'section') {
    const goToSection = (event) => {
      event.preventDefault();
      const target = `#${link.href}`;
      // Already there: just scroll, don't push a duplicate history entry.
      if (location.pathname !== '/' || location.hash !== target) navigate(`/${target}`);
      cancelPoll.current?.();
      cancelPoll.current = scrollToSectionWhenReady(link.href);
    };
    return (
      <a href={`/#${link.href}`} onClick={goToSection} className={className}>
        {link.label}
      </a>
    );
  }

  return (
    <Link to={link.href} className={className}>
      {link.label}
    </Link>
  );
}
