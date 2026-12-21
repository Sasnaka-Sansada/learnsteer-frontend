import React from 'react';
import SiteLink from './SiteLink';
import { FOOTER_HEADING_CLASSES, FOOTER_TARGET_CLASSES } from './footerStyles';

const LINK_CLASSES = `${FOOTER_TARGET_CLASSES} hover:text-sky-deep hover:underline transition-colors duration-200`;

/**
 * A titled list of footer links.
 * @param {{ title: string, links: import('./siteLinks').SiteLinkItem[], className?: string }} props
 */
export default function FooterLinkColumn({ title, links, className = '' }) {
  return (
    <div className={`space-y-3 ${className}`}>
      <h2 className={FOOTER_HEADING_CLASSES}>{title}</h2>
      <ul className="-my-1.5 text-xs sm:text-sm">
        {links.map((link) => (
          <li key={link.label}>
            <SiteLink link={link} className={LINK_CLASSES} />
          </li>
        ))}
      </ul>
    </div>
  );
}
