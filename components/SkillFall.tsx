
import React, { useState, useLayoutEffect, useRef, useEffect } from 'react';

const skills = [
  'UI/UX Designing', 'Brand Identity Design', 'Wireframing & Prototyping', 
  'Website Development', 'Usability Testing', 'Graphic Design', 'SEO Optimization', 'Figma',
  'Adobe Illustrator', 'Adobe Photoshop', 'Brand Strategy', 'Consulting',
  'Interaction Design', 'Motion Graphics', 'Design Systems', 'E-commerce Solutions', 'Content Strategy', 'Frontend Dev'
];

interface Position {
  transform: string;
}

interface SkillFallProps {
  heroRef: React.RefObject<HTMLDivElement>;
}

const SkillFall: React.FC<SkillFallProps> = ({ heroRef }) => {
  const [finalPositions, setFinalPositions] = useState<Position[]>([]);
  const [startAnimation, setStartAnimation] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const calculatePositions = () => {
        if (!containerRef.current || !heroRef.current) return;

        const heroRect = heroRef.current.getBoundingClientRect();
        
        const newPositions: Position[] = Array(skills.length);
        
        const leftSkills: number[] = [];
        const rightSkills: number[] = [];

        skills.forEach((_, i) => {
            if (i % 2 === 0) leftSkills.push(i);
            else rightSkills.push(i);
        });
        
        leftSkills.sort(() => 0.5 - Math.random());
        rightSkills.sort(() => 0.5 - Math.random());

        const buttonWidth = 150; 
        const horizontalPadding = 20; // Reduced padding to bring clusters closer

        // --- LEFT cluster parameters ---
        const leftVerticalSpacing = 35; // Tighter
        const leftHorizontalRandomness = 80; // Less horizontal spread
        const leftVerticalRandomness = 25; // More vertical jitter

        // --- Position LEFT cluster ---
        const leftClusterHeight = leftSkills.length * leftVerticalSpacing;
        const leftBaseY = heroRect.top + (heroRect.height / 2) - (leftClusterHeight / 2);
        
        leftSkills.forEach((skillIndex, i) => {
            const x = heroRect.left - buttonWidth - horizontalPadding - (Math.random() * leftHorizontalRandomness);
            const y = leftBaseY + i * leftVerticalSpacing + (Math.random() * leftVerticalRandomness - leftVerticalRandomness / 2);
            const rotation = Math.random() * 35 - 17.5; // More tilt

            newPositions[skillIndex] = {
                transform: `translate(${x}px, ${y}px) rotate(${rotation}deg)`
            };
        });

        // --- RIGHT cluster parameters (even more congested) ---
        const rightVerticalSpacing = 30;      // Even tighter vertical spacing
        const rightHorizontalRandomness = 60; // Even less horizontal spread
        const rightVerticalRandomness = 20;   // More vertical jitter
        
        // --- Position RIGHT cluster ---
        const rightClusterHeight = rightSkills.length * rightVerticalSpacing;
        const rightBaseY = heroRect.top + (heroRect.height / 2) - (rightClusterHeight / 2);
        
        rightSkills.forEach((skillIndex, i) => {
            const x = heroRect.right + horizontalPadding + (Math.random() * rightHorizontalRandomness);
            const y = rightBaseY + i * rightVerticalSpacing + (Math.random() * rightVerticalRandomness - rightVerticalRandomness / 2);
            const rotation = Math.random() * 30 - 15; // More tilt

            newPositions[skillIndex] = {
                transform: `translate(${x}px, ${y}px) rotate(${rotation}deg)`
            };
        });
        
        setFinalPositions(newPositions);
    }
    
    // Using a timeout to ensure the hero component has rendered and its dimensions are stable
    const timer = setTimeout(calculatePositions, 100);

    window.addEventListener('resize', calculatePositions);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', calculatePositions);
    };
  }, [heroRef]);

  useEffect(() => {
    if (finalPositions.length > 0) {
        const timer = setTimeout(() => {
            setStartAnimation(true);
        }, 100);
        return () => clearTimeout(timer);
    }
  }, [finalPositions]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-[5]" aria-hidden="true">
      {skills.map((skill, index) => {
        // Start closer to the top to make the "hang" effect visible
        const initialTransform = `translate(${Math.random() * 80 + 10}vw, -80px) rotate(${Math.random() * 90 - 45}deg)`;
        const finalTransform = finalPositions[index]?.transform || initialTransform;

        const duration = 7 + Math.random() * 5; // 7s to 12s
        const delay = Math.random() * 6;      // 0s to 6s for more random start times
        const floatDelay = Math.random() * 5; // Stagger the float animation start time

        return (
          <div
            key={skill}
            className="absolute"
            style={{
              opacity: startAnimation ? 1 : 0,
              transform: startAnimation ? finalTransform : initialTransform,
              transitionProperty: 'transform, opacity',
              transitionDuration: `${duration}s, 1.5s`,
              transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1), ease-out',
              transitionDelay: `${delay}s, ${delay}s`,
            }}
          >
            <div
              className="text-white text-xs sm:text-sm font-medium uppercase tracking-tight px-4 py-2 sm:px-5 sm:py-2.5 rounded-full cursor-pointer pointer-events-auto transition-all duration-300 ease-out hover:scale-105 hover:-translate-y-1 hover:shadow-2xl hover:border-white/20 animate-float-sway"
              style={{
                animationDelay: `${floatDelay}s`,
                background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.06) 100%)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: '0 4px 15px rgba(0,0,0,0.25)',
              }}
            >
              {skill}
            </div>
          </div>
        )
      })}
    </div>
  );
};

export default SkillFall;
