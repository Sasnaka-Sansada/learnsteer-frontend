import React from 'react';
import { SOCIAL_LINKS } from './siteLinks';

// 40x40 hit area around the 16px glyph; the list's negative margins cancel the
// extra 12px each side so the row keeps its position and height.
const ICON_LINK_CLASSES =
  'inline-flex items-center justify-center w-10 h-10 hover:text-sky-2 hover:scale-115 hover:-translate-y-0.5 transition-all duration-300 ease-out cursor-pointer';

/** Row of Sasnaka Sansada social profile icons (open in a new tab). */
export default function SocialLinks() {
  return (
    <ul className="flex items-center -mx-3 -my-3 text-brand-slate pt-1">
      {SOCIAL_LINKS.map(({ label, href, iconPath }) => (
        <li key={label} className="flex">
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={ICON_LINK_CLASSES}>
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d={iconPath} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
