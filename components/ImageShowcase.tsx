import React, { useState, useCallback, useEffect, useRef } from 'react';

// Data for the carousel slides
const slides = [
  {
    image: 'https://i.pinimg.com/1200x/52/ea/e0/52eae01c5017d20af40a7d8a4242de18.jpg',
    title: 'AROMETH - Brand Identity',
  },
  {
    image: 'https://i.pinimg.com/originals/3c/e1/8f/3ce18fc6d67c415833eb9f6f724b3185.jpg',
    title: 'TechFlow - SAAS Platform',
  },
  {
    image: 'https://i.pinimg.com/1200x/3c/e3/80/3ce3801a85816ae17a63a1faf3c4f56d.jpg',
    title: 'Ember - E-commerce',
  },
  {
    image: 'https://i.pinimg.com/1200x/38/13/d4/3813d4f7db3bff39a6484534ed746850.jpg',
    title: 'Momentum - Mobile App',
  },
  {
    image: 'https://i.pinimg.com/1200x/97/2f/31/972f31f9b9a189563617143b977ec09c.jpg',
    title: 'Innovate Co - Startup Hub',
  }
];

const ImageShowcase: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const intervalRef = useRef<number | null>(null);

    const goToPrev = useCallback(() => {
        setActiveIndex((prevIndex) =>
            prevIndex === 0 ? slides.length - 1 : prevIndex - 1
        );
    }, []);

    const goToNext = useCallback(() => {
        setActiveIndex((prevIndex) =>
            prevIndex === slides.length - 1 ? 0 : prevIndex + 1
        );
    }, []);

    const stopAutoplay = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, []);

    const startAutoplay = useCallback(() => {
        stopAutoplay();
        intervalRef.current = window.setInterval(() => {
            goToNext();
        }, 4000);
    }, [goToNext, stopAutoplay]);

    useEffect(() => {
        startAutoplay();
        return () => stopAutoplay();
    }, [startAutoplay, stopAutoplay]);

    const handleUserInteraction = (action: () => void) => {
        stopAutoplay();
        action();
    };

    return (
        <div
            className="relative w-[90vw] max-w-2xl h-56 sm:h-72 md:h-96 [perspective:1200px] group"
            onMouseEnter={stopAutoplay}
            onMouseLeave={startAutoplay}
        >
            <div className="relative w-full h-full [transform-style:preserve-3d]">
                {slides.map((slide, index) => {
                    const offset = index - activeIndex;
                    
                    let effectiveOffset = offset;
                    const half = Math.floor(slides.length / 2);
                    if (Math.abs(offset) > half) {
                        effectiveOffset = offset > 0 ? offset - slides.length : offset + slides.length;
                    }

                    const isCenter = effectiveOffset === 0;
                    const isVisible = Math.abs(effectiveOffset) <= 2;
                    
                    const rotateY = effectiveOffset * -30;
                    const translateX = effectiveOffset * 70;
                    const scale = 1 - (Math.abs(effectiveOffset) * 0.25);
                    const zIndex = slides.length - Math.abs(effectiveOffset);
                    const opacity = !isVisible ? 0 : isCenter ? 1 : 0.4;

                    return (
                        <div
                            key={slide.title}
                            className="absolute w-full h-full transition-all duration-700 ease-out"
                            style={{
                                transform: `translateX(${translateX}%) rotateY(${rotateY}deg) scale(${scale})`,
                                opacity: opacity,
                                zIndex: zIndex,
                                pointerEvents: isVisible ? 'auto' : 'none',
                            }}
                        >
                            <img
                                src={slide.image}
                                alt={slide.title}
                                className="w-full h-full object-cover rounded-2xl shadow-2xl border-2 border-white/10"
                            />
                        </div>
                    );
                })}
            </div>
            
            {/* Navigation Buttons */}
            <button
                onClick={() => handleUserInteraction(goToPrev)}
                aria-label="Previous slide"
                className="absolute left-0 sm:-left-12 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center rounded-full bg-black/30 border border-white/10 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/20 active:scale-90"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            <button
                onClick={() => handleUserInteraction(goToNext)}
                aria-label="Next slide"
                className="absolute right-0 sm:-right-12 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center rounded-full bg-black/30 border border-white/10 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/20 active:scale-90"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>
        </div>
    );
};

export default ImageShowcase;