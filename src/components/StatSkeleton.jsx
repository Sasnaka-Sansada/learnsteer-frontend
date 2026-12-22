import React from 'react';

export default function StatSkeleton({ className = 'h-3.5 w-6' }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block animate-pulse rounded-md bg-current opacity-20 align-middle ${className}`}
    />
  );
}
