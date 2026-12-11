import React from 'react';
import BrandLogo from './BrandLogo';
import SocialLinks from './SocialLinks';
import FooterLinkColumn from './FooterLinkColumn';
import FooterContact from './FooterContact';
import { FOOTER_LEGAL_LINKS, FOOTER_QUICK_LINKS, SASNAKA_SITE_URL } from './siteLinks';

const FOOTER_CLASSES =
  'ls-public font-body pt-12 sm:pt-14 pb-8 sm:pb-10 px-4 sm:px-6 md:px-8 border-t border-[#E2E8F0] bg-[#F8FAFC] text-brand-slate';

const COPYRIGHT = '© 2026 Sasnaka Sansada. All rights reserved.';

function FooterBrands() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
      <BrandLogo variant="footer" />
      <div className="hidden sm:block h-9 w-[1.5px] bg-slate-300 flex-none" aria-hidden="true" />
      <div className="block sm:hidden w-28 border-t border-slate-200" aria-hidden="true" />
      <a
        href={SASNAKA_SITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center hover:opacity-85 transition-opacity duration-300 ease-out flex-none"
        aria-label="Visit Sasnaka Sansada Foundation"
      >
        <img
          src="/sasnaka-logo.png"
          alt="Sasnaka Sansada Foundation"
          loading="lazy"
          decoding="async"
          className="h-[60px] max-h-[80px] w-auto object-contain"
        />
      </a>
    </div>
  );
}

/** Site-wide public footer; same layout and content as the landing page footer. */
export default function SiteFooter() {
  return (
    <footer className={FOOTER_CLASSES}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <FooterBrands />
            <SocialLinks />
          </div>
          <FooterLinkColumn title="Quick Links" links={FOOTER_QUICK_LINKS} className="lg:col-span-2" />
          <FooterLinkColumn title="Legal" links={FOOTER_LEGAL_LINKS} className="lg:col-span-2" />
          <FooterContact className="lg:col-span-3" />
        </div>
        <div className="my-6 sm:my-8 border-t border-[#E2E8F0]" />
        <p className="text-center text-[11px] sm:text-xs text-brand-slate font-normal">{COPYRIGHT}</p>
      </div>
    </footer>
  );
}
