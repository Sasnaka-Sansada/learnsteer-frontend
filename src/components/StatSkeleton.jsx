import React from 'react';

export default function StatSkeleton({ className = 'h-3.5 w-6' }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block animate-pulse rounded-md align-middle ${className}`}
      style={{ backgroundColor: 'color-mix(in srgb, currentColor 20%, transparent)' }}
    />
  );
}
