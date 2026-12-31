import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon';
  color?: 'black' | 'white';
}

export default function Logo({ className = '', variant = 'full', color = 'black' }: LogoProps) {
  const textColor = color === 'white' ? 'text-white' : 'text-black';
  const iconColor = color === 'white' ? 'white' : 'black';
  
  // Colors for the dots
  const green = "#7CB342";
  const yellow = "#FBC02D";
  const blue = "#039BE5";

  return (
    <div className={`flex items-center gap-3 flex-shrink-0 select-none ${className}`}>
      {/* Logo Mark */}
      <div className="relative w-12 h-12 flex-shrink-0">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Left Shape (Rounded E) */}
          <path 
            d="M 42 20 L 25 20 Q 10 20 10 35 L 10 65 Q 10 80 25 80 L 42 80 M 10 50 L 42 50" 
            stroke={iconColor} 
            strokeWidth="14" 
            strokeLinecap="butt"
            strokeLinejoin="round"
          />
          
          {/* Right Shape (Rounded 3) */}
          <path 
            d="M 58 20 L 75 20 Q 90 20 90 35 L 90 65 Q 90 80 75 80 L 58 80 M 90 50 L 58 50" 
            stroke={iconColor} 
            strokeWidth="14" 
            strokeLinecap="butt"
            strokeLinejoin="round"
          />
          
          {/* Dots */}
          <circle cx="50" cy="20" r="7" fill={green} />
          <circle cx="50" cy="50" r="7" fill={yellow} />
          <circle cx="50" cy="80" r="7" fill={blue} />
        </svg>
      </div>

      {/* Logo Text */}
      {variant === 'full' && (
        <div className={`flex flex-col justify-center ${textColor} whitespace-nowrap`}>
          <span className="font-serif text-xl leading-none tracking-wide font-medium">SMARTLY DIGITAL</span>
          <span className="font-sans text-[10px] leading-tight tracking-[0.3em] uppercase mt-1 ml-0.5">SOLUTIONS</span>
        </div>
      )}
    </div>
  );
}
