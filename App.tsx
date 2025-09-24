import React, { useRef, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CTAButton from './components/CTAButton';
import ImageFlow from './components/ImageFlow';
import SkillFall from './components/SkillFall';
import { Squares } from './components/Squares';
import MicrophoneCursor from './components/MicrophoneCursor';
import ContactForm from './components/ContactForm';
import WorkPage from './components/WorkPage';

const NoiseOverlay: React.FC = () => (
    <div 
      className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none z-[60]" 
      style={{
        backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800"><filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noise)"/></svg>')`
      }}
    />
);

const App: React.FC = () => {
    const heroRef = useRef<HTMLDivElement>(null);
    const [isContactOpen, setIsContactOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState<'home' | 'work'>('home');

    const handleOpenContact = () => setIsContactOpen(true);
    const handleCloseContact = () => setIsContactOpen(false);
    const handleShowWork = () => setCurrentPage('work');
    const handleShowHome = () => setCurrentPage('home');

    return (
        <>
            <MicrophoneCursor />
            <NoiseOverlay />

            {currentPage === 'home' && (
                <div className="animate-fade-slide-in" style={{ animationDuration: '0.5s' }}>
                    <div className="fixed inset-0 -z-10">
                        <Squares direction="diagonal" speed={0.3} />
                    </div>
                    <main 
                        className="relative flex flex-col items-center justify-center min-h-screen bg-transparent overflow-hidden font-sans text-white"
                    >
                        <Header onContactClick={handleOpenContact} />
                        <SkillFall heroRef={heroRef} />
                        
                        <div className="flex flex-col items-center justify-between w-full h-full min-h-screen px-4 z-10 pt-24 pb-12">
                            <Hero ref={heroRef} />
                            
                            <div 
                                className="relative w-full flex items-center justify-center my-8 md:my-16"
                            >
                                <ImageFlow />
                            </div>

                            <CTAButton onClick={handleShowWork} />
                        </div>
                    </main>
                </div>
            )}
            
            {currentPage === 'work' && <WorkPage onBack={handleShowHome} />}

            <ContactForm isOpen={isContactOpen} onClose={handleCloseContact} />
        </>
    );
};

export default App;
