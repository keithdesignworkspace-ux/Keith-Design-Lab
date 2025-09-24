import React from 'react';
import Logo from './Logo';
import SocialLinks from './SocialLinks';

interface HeaderProps {
  onContactClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onContactClick }) => {
  return (
    <header className="absolute top-0 left-0 right-0 p-8 md:p-12 text-white text-xs sm:text-sm z-20">
      <div className="relative flex justify-between items-center max-w-7xl mx-auto">
        <div className="group flex items-center">
          <Logo />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <SocialLinks />
        </div>
        
        <button
          onClick={onContactClick}
          className="flex flex-col font-medium tracking-tight leading-none text-right transition-opacity hover:opacity-80"
        >
          <span>CONTACT</span>
          <span>ME</span>
        </button>
      </div>
    </header>
  );
};

export default Header;