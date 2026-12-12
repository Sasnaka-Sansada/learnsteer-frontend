import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getToken, isTokenValid } from '../../utils/auth';

// Same pill as the landing header's Sign In button. Kept at 42px tall on purpose:
// it matches the landing pill and the locked 98/68px header geometry.
const PILL_CLASSES = [
  'inline-flex items-center gap-2 whitespace-nowrap',
  'bg-brand-ink text-white font-semibold text-sm px-5 py-[11px] rounded-pill',
  'shadow-pill-sm transition',
  'hover:-translate-y-0.5 hover:bg-[#1d3350] hover:shadow-pill-sm-hover',
].join(' ');

const SIGN_IN = { label: 'Sign In', to: '/login' };
// shortLabel: shown at <=420px, where the full label would collide with the wordmark.
const CREATE_ACCOUNT = { label: 'Create account', shortLabel: 'Sign up', to: '/register' };
const DASHBOARD = { label: 'Dashboard', to: '/dashboard' };

// Storage can throw (blocked cookies/site data, malformed values); treat any
// failure as signed out instead of crashing the header.
function isSignedIn() {
  try {
    return isTokenValid(getToken());
  } catch {
    return false;
  }
}

function pickAction(pathname, signedIn) {
  if (signedIn) return DASHBOARD;
  return pathname === '/login' ? CREATE_ACCOUNT : SIGN_IN;
}

/** The single primary action on the right of the public header. */
export default function HeaderAction() {
  const { pathname } = useLocation();
  const [signedIn] = useState(isSignedIn); // read once per mount
  const { label, shortLabel, to } = pickAction(pathname, signedIn);

  return (
    <Link to={to} className={PILL_CLASSES}>
      {shortLabel ? (
        <>
          <span className="max-[420px]:hidden">{label}</span>
          <span className="hidden max-[420px]:inline">{shortLabel}</span>
        </>
      ) : (
        label
      )}
    </Link>
  );
}
