import React from 'react';
import { cn } from '@/lib/utils';

interface AptiaLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function AptiaLogo({ className, size = 'md', showText = true }: AptiaLogoProps) {
  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  return (
    <div className={cn("flex flex-col items-center justify-center bg-[#1a2b3c] p-3 rounded-xl transition-all", className)}>
      <div className={cn("relative", iconSizes[size])}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="aptia-gradient-lines" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="50%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          {/* Stylized triangular A formed by diagonal line segments */}
          <g stroke="url(#aptia-gradient-lines)" strokeWidth="8" strokeLinecap="round">
            {/* Left side of the A */}
            <line x1="50" y1="10" x2="20" y2="85" />
            {/* Right side of the A */}
            <line x1="50" y1="10" x2="80" y2="85" />
            {/* Horizontal cross-bars */}
            <line x1="38" y1="45" x2="62" y2="45" />
            <line x1="32" y1="62" x2="68" y2="62" />
            {/* Top accent */}
            <line x1="45" y1="25" x2="55" y2="25" />
          </g>
        </svg>
      </div>
      {showText && (
        <span className={cn("mt-2 font-bold tracking-tight text-white font-body", textSizes[size])}>
          Aptia
        </span>
      )}
    </div>
  );
}
