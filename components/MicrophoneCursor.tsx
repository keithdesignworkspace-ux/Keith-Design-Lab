
import React, { useState, useEffect } from 'react';

const MicrophoneCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!visible) {
        setVisible(true);
      }
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);


    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [visible]);

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none transition-opacity duration-300"
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        opacity: visible ? 1 : 0,
        zIndex: 50, // High z-index to be on top of everything
      }}
      aria-hidden="true"
    >
      {/* Centering the icon on the cursor tip */}
      <div className="relative" style={{ transform: 'translate(-50%, -50%)' }}>
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: '#fb923c' }}
        />
      </div>
    </div>
  );
};

export default MicrophoneCursor;