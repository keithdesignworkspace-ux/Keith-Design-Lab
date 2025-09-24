import React from 'react';

const Logo: React.FC = () => {
  return (
    <svg 
      width="36" 
      height="36" 
      viewBox="0 0 100 100" 
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Keith Design Lab Logo"
      className="flex-shrink-0 transition-all duration-300 ease-in-out group-hover:[filter:drop-shadow(0_0_4px_rgba(255,255,255,0.7))]"
    >
        {/* Vertical stem */}
        <rect 
          x="25" y="10" width="12" height="80" rx="2"
          className="fill-white opacity-0 animate-fade-slide-in transition-transform duration-300 ease-in-out"
          style={{ animationDelay: '0.2s' }}
        />
        
        {/* Upper arm (parallelogram) */}
        <path 
          d="M50 10 L90 10 L78 40 L38 40Z"
          className="fill-white opacity-0 animate-fade-slide-in transition-transform duration-300 ease-in-out origin-center group-hover:translate-x-1 group-hover:-translate-y-1"
          style={{ animationDelay: '0.4s' }}
        />

        {/* Lower arm (parallelogram) */}
        <path 
          d="M38 60 L78 60 L90 90 L50 90Z"
          className="fill-white opacity-0 animate-fade-slide-in transition-transform duration-300 ease-in-out origin-center group-hover:translate-x-1 group-hover:translate-y-1"
          style={{ animationDelay: '0.3s' }}
        />
    </svg>
  );
};

export default Logo;