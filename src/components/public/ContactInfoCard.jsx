import React from 'react';
import { INFO_CARD, INFO_CARD_FOOTER, INFO_CARD_ICON, INFO_CARD_LABEL } from './publicStyles';

/**
 * One contact channel: icon, small label, the value (children) and an
 * optional footer (a note or a single action) pinned to the card bottom,
 * so cards in a row line up even when their content differs.
 */
export default function ContactInfoCard({ icon, title, footer, className = '', children }) {
  const Icon = icon;
  return (
    <div className={`${INFO_CARD} ${className}`}>
      <div className={INFO_CARD_ICON}>
        <Icon size={18} aria-hidden="true" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <h2 className={INFO_CARD_LABEL}>{title}</h2>
        {children}
        {footer && <div className={INFO_CARD_FOOTER}>{footer}</div>}
      </div>
    </div>
  );
}
