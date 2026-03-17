import { useState, useCallback, useEffect } from 'react';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Conglomerate from './components/Conglomerate';
import BentoGrid from './components/BentoGrid';
import Ventures from './components/Ventures';
import GlobalStandards from './components/GlobalStandards';
import Sustainability from './components/Sustainability';
import Footer from './components/Footer';

export default function App() {
    const [loaded, setLoaded] = useState(false);

    const handlePreloaderComplete = useCallback(() => {
        setLoaded(true);
    }, []);

    // Initialize Lenis smooth scroll
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <>
            <Preloader onComplete={handlePreloaderComplete} />
            <CustomCursor />
            {loaded && (
                <>
                    <Navbar />
                    <main>
                        <Hero />
                        <Conglomerate />
                        <BentoGrid />
                        <Ventures />
                        <GlobalStandards />
                        <Sustainability />
                        <Footer />
                    </main>
                </>
            )}
        </>
    );
}
