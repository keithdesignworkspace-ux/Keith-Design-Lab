import React, { useState, useEffect } from 'react';

const GradientBlobs: React.FC = () => {
  const [position, setPosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setPosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div 
      className="absolute inset-0 -z-10
                 bg-gradient-to-b from-orange-900/40 via-black to-blue-900/30
                 bg-[length:400%_400%]"
      style={{
        backgroundPosition: `${position.x}% ${position.y}%`,
        transition: 'background-position 1.5s ease-out',
      }}
    >
    </div>
  );
};

export default GradientBlobs;
