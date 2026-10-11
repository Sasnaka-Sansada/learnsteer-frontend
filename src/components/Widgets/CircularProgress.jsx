import React from 'react';

export default function CircularProgress({ 
  progress = 0, 
  size = 120, 
  strokeWidth = 12, 
  color = '#3b82f6', 
  bgColor = '#e5e7eb' 
}) {
  // Keep progress between 0 and 100
  const clampedProgress = Math.max(0, Math.min(100, progress));
  
  // Calculate sizing based on radius
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  // Calculate how much stroke to hide
  const strokeDashoffset = circumference - (clampedProgress / 100) * circumference;

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* Track Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={bgColor}
          strokeWidth={strokeWidth}
        />
        {/* Progress Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round" // This makes the bar edges rounded
          style={{ transition: 'stroke-dashoffset 0.4s ease-in-out' }}
        />
      </svg>
      
      {/* Center Text Indicator */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',flexDirection: 'column',
        fontWeight: 'bolder', fontSize: `${size * 0.18}px`, color: '#1f2937'
      }}>
        {clampedProgress}%
        <span
        style={{
          fontSize: `${size * 0.07}px`,fontWeight:'normal'
        }}
        >
          OVERALL
        </span>
      </div>
    </div>
  );
}
