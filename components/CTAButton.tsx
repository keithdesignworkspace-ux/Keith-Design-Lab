
import React from 'react';

interface CTAButtonProps {
  onClick: () => void;
}

const CTAButton: React.FC<CTAButtonProps> = ({ onClick }) => {
  return (
    <button 
      onClick={onClick}
      className="relative z-10 group px-8 py-3 sm:px-10 sm:py-4 rounded-full text-white font-medium tracking-tight text-xs sm:text-sm transition-all duration-300
                       bg-gradient-to-b from-gray-800/50 to-black/50
                       border border-white/10
                       shadow-[inset_0_1px_0_rgba(255,255,255,0.1),_0_2px_4px_rgba(0,0,0,0.5)]
                       hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),_0_4px_8px_rgba(0,0,0,0.6)]
                       hover:from-gray-700/50 hover:to-black/50
                       active:scale-95 backdrop-blur-sm">
      <span className="transition-transform duration-300 group-hover:translate-x-1">
        Explore My Creative Perspective →
      </span>
    </button>
  );
};

export default CTAButton;
