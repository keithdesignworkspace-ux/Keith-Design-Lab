
import React, { forwardRef } from 'react';

const Hero = forwardRef<HTMLDivElement>((props, ref) => {
  return (
    <div ref={ref} className="text-center text-white z-10 relative mt-16">
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tighter leading-none">
        <span 
          className="block opacity-0 animate-fade-slide-in text-orange-700" 
          style={{ 
            animationDelay: '0.8s',
          }}
        >
          USER-FOCUSED.
        </span>
        <span 
          className="block opacity-0 animate-fade-slide-in text-orange-700" 
          style={{ 
            animationDelay: '1.0s',
          }}
        >
          CREATIVITY-DRIVEN.
        </span>
      </h1>
      <p 
        className="mt-4 text-xs md:text-base font-light tracking-tight text-gray-300 max-w-2xl mx-auto opacity-0 animate-fade-slide-in"
        style={{ animationDelay: '1.2s' }}
      >
        FOR ME, DESIGN ISN'T JUST ABOUT HOW IT LOOKS — IT'S ABOUT HOW IT WORKS FOR YOU.
      </p>
    </div>
  );
});

Hero.displayName = 'Hero';

export default Hero;