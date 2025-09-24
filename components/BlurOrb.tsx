import React, { useState, useEffect } from 'react';

const BlurOrb: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Invert mouse movement for a subtle parallax effect
      const x = (e.clientX / window.innerWidth - 0.5) * -100;
      const y = (e.clientY / window.innerHeight - 0.5) * -100;
      setPosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      className="absolute top-1/2 left-1/3 w-96 h-96 bg-orange-600/30 rounded-full filter blur-[120px] transition-transform duration-1000 ease-out pointer-events-none -z-0"
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
      aria-hidden="true"
    />
  );
};

export default BlurOrb;
