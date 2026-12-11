import React from 'react';
import { CONTACT_DETAILS } from './siteLinks';
import { FOOTER_HEADING_CLASSES, FOOTER_TARGET_CLASSES } from './footerStyles';

const { phoneLabel, phoneHref, email, addressLines } = CONTACT_DETAILS;

/**
 * Footer "Contact Us" column: phone, email and postal address.
 * @param {{ className?: string }} props
 */
export default function FooterContact({ className = '' }) {
  return (
    <div className={`space-y-3 ${className}`}>
      <h2 className={FOOTER_HEADING_CLASSES}>Contact Us</h2>
      <address className="not-italic text-xs sm:text-sm leading-relaxed">
        <div className="-mt-1.5">
          <a href={phoneHref} className={`${FOOTER_TARGET_CLASSES} hover:text-sky-deep transition-colors duration-200 font-medium text-brand-navy`}>
            {phoneLabel}
          </a>
        </div>
        <div>
          <a
            href={`mailto:${email}`}
            className={`${FOOTER_TARGET_CLASSES} hover:text-sky-deep transition-colors duration-200 font-medium text-sky-2 hover:underline`}
          >
            {email}
          </a>
        </div>
        <div className="text-brand-slate pt-1">
          {addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </div>
      </address>
    </div>
  );
}
