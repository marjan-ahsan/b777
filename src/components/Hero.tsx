import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import HeroScene from './HeroScene';

export default function Hero() {
    const contentRef = useRef<HTMLDivElement>(null);
    const eyebrowRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLAnchorElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({ delay: 3.5 });

        tl.to(eyebrowRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
        })
            .to(titleRef.current, {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out',
            }, '-=0.4')
            .to(subtitleRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out',
            }, '-=0.5')
            .to(ctaRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power3.out',
            }, '-=0.3')
            .to(scrollRef.current, {
                opacity: 1,
                duration: 1,
                ease: 'power2.out',
            }, '-=0.2');

        return () => { tl.kill(); };
    }, []);

    return (
        <section className="hero" id="hero">
            <HeroScene />
            <div ref={contentRef} className="hero-content">
                <div
                    ref={eyebrowRef}
                    className="hero-eyebrow"
                    style={{ transform: 'translateY(20px)' }}
                >
                    Uppercrust Dhaka Business Group
                </div>
                <h1
                    ref={titleRef}
                    className="hero-title"
                    style={{ transform: 'translateY(40px)' }}
                >
                    THE ARCHITECTS<br />
                    OF <span>TASTE</span>
                </h1>
                <p
                    ref={subtitleRef}
                    className="hero-subtitle"
                    style={{ transform: 'translateY(20px)' }}
                >
                    A legacy of taste, a future of scale. Defining the art of confectionery
                    across Bangladesh and beyond.
                </p>
                <a
                    ref={ctaRef}
                    href="#ventures"
                    className="hero-cta hover-target"
                    style={{ transform: 'translateY(20px)' }}
                >
                    View Ventures
                    <span>→</span>
                </a>
            </div>
            <div ref={scrollRef} className="hero-scroll-indicator">
                <div className="hero-scroll-line" />
                <span className="hero-scroll-text">Scroll</span>
            </div>
        </section>
    );
}
