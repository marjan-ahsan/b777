import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Venture {
    number: string;
    title: string;
    description: string;
    image: string; // Changed from gradient to image
}

const ventures: Venture[] = [
    {
        number: '01',
        title: 'Retail Excellence',
        description:
            'Over 50 premium outlets across Dhaka delivering artisanal confections to discerning patrons. Each storefront is a curated brand experience.',
        image: 'url("https://lh5.googleusercontent.com/p/AF1QipOF8HkL-4J1pXb9K9Yw8Z7Zz-N-tUq06Y1wN1c=w1024")',
    },
    {
        number: '02',
        title: 'Wholesale Operations',
        description:
            'Industrial-scale production facilities supplying premium baked goods to five-star hotels, restaurants, and institutions nationwide.',
        image: 'url("https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1500&auto=format&fit=crop")',
    },
    {
        number: '03',
        title: 'Corporate Catering',
        description:
            'Bespoke catering solutions for elite corporate events, high-profile government functions, and exclusive private occasions.',
        image: 'url("https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=1500&auto=format&fit=crop")',
    },
    {
        number: '04',
        title: 'Supply Chain & Logistics',
        description:
            'Vertically integrated cold-chain logistics ensuring zero-compromise freshness from production lines to every outlet and partner.',
        image: 'url("https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?q=80&w=1500&auto=format&fit=crop")',
    },
    {
        number: '05',
        title: 'Brand Licensing',
        description:
            'Strategic brand partnerships and licensing agreements bringing global confectionery innovation to the South Asian market.',
        image: 'url("https://images.unsplash.com/photo-1512484395-5fed1e8550dd?q=80&w=1500&auto=format&fit=crop")',
    },
];

export default function Ventures() {
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const track = trackRef.current;
            if (!track) return;

            // Header reveal
            gsap.fromTo('.vent-header-item', { opacity: 0, y: 30 }, {
                opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
                scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
            });

            const totalWidth = track.scrollWidth - window.innerWidth;

            gsap.to(track, {
                x: -totalWidth,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: () => `+=${totalWidth}`,
                    scrub: 1.2,
                    pin: true,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="ventures" style={{
            padding: 'clamp(5rem, 8vw, 8rem) 0 0',
            overflow: 'hidden',
            position: 'relative',
            background: '#1a1a1a',
        }}>
            {/* Header */}
            <div style={{
                textAlign: 'center',
                marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
                padding: '0 2rem',
            }}>
                <div className="vent-header-item" style={{
                    display: 'inline-flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem',
                }}>
                    <div style={{ width: '40px', height: '1px', background: 'rgba(197,160,89,0.4)' }} />
                    <span style={{
                        fontFamily: 'var(--font-sans)', fontSize: '0.65rem',
                        textTransform: 'uppercase', letterSpacing: '0.35em', color: '#c5a059', fontWeight: 500,
                    }}>Portfolio of Ventures</span>
                    <div style={{ width: '40px', height: '1px', background: 'rgba(197,160,89,0.4)' }} />
                </div>
                <h2 className="vent-header-item" style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                    fontWeight: 600, color: 'white', letterSpacing: '-0.02em',
                }}>
                    Our Business <span style={{ color: '#c5a059' }}>Wings</span>
                </h2>
                <p className="vent-header-item" style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'clamp(0.85rem, 1vw, 0.95rem)',
                    color: 'rgba(255,255,255,0.3)',
                    marginTop: '0.75rem',
                    letterSpacing: '0.02em',
                }}>
                    Scroll to explore our diversified operations →
                </p>
            </div>

            {/* Horizontal track */}
            <div ref={trackRef} style={{
                display: 'flex',
                gap: '1.5rem',
                padding: '0 clamp(1.5rem, 5vw, 4rem)',
                width: 'max-content',
            }}>
                {ventures.map((v, i) => (
                    <div
                        key={i}
                        className="hover-target"
                        style={{
                            width: 'clamp(320px, 30vw, 450px)',
                            height: 'clamp(420px, 40vw, 560px)',
                            position: 'relative',
                            overflow: 'hidden',
                            flexShrink: 0,
                            // Changed to image properties
                            border: '1px solid rgba(197,160,89,0.1)',
                            backgroundImage: v.image,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            transition: 'border-color 0.5s',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'rgba(197,160,89,0.35)'; // Keep standard hover
                            const bg = e.currentTarget.querySelector('.vent-card-bg') as HTMLElement;
                            if (bg) { bg.style.transform = 'scale(1.06)'; bg.style.opacity = '0.5'; }
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'rgba(197,160,89,0.1)';
                            const bg = e.currentTarget.querySelector('.vent-card-bg') as HTMLElement;
                            if (bg) { bg.style.transform = 'scale(1)'; bg.style.opacity = '0.3'; }
                        }}
                    >
                        {/* BG layer */}
                        <div className="vent-card-bg" style={{
                            position: 'absolute', inset: 0,
                            backgroundImage: v.image,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1), opacity 0.8s',
                            opacity: 0.3,
                        }} />

                        {/* Gradient overlay */}
                        <div style={{
                            position: 'absolute', inset: 0,
                            background: 'linear-gradient(to top, rgba(13,13,13,0.95) 0%, rgba(13,13,13,0.4) 40%, transparent 100%)',
                        }} />

                        {/* Corner accent */}
                        <div style={{
                            position: 'absolute', top: '1.5rem', left: '1.5rem',
                            width: '25px', height: '25px',
                            borderTop: '1px solid rgba(197,160,89,0.25)',
                            borderLeft: '1px solid rgba(197,160,89,0.25)',
                        }} />

                        {/* Content */}
                        <div style={{
                            position: 'absolute', bottom: 0, left: 0, right: 0,
                            padding: 'clamp(2rem, 3vw, 2.5rem)',
                        }}>
                            <div style={{
                                fontFamily: 'var(--font-serif)',
                                fontSize: 'clamp(3rem, 5vw, 4.5rem)',
                                fontWeight: 700,
                                color: 'rgba(197,160,89,0.12)',
                                lineHeight: 1,
                                marginBottom: '0.75rem',
                            }}>{v.number}</div>
                            <h3 style={{
                                fontFamily: 'var(--font-serif)',
                                fontSize: 'clamp(1.3rem, 2vw, 1.75rem)',
                                fontWeight: 600, color: 'white',
                                marginBottom: '0.75rem', letterSpacing: '-0.01em',
                            }}>{v.title}</h3>
                            <div style={{
                                width: '30px', height: '1px',
                                background: 'rgba(197,160,89,0.4)',
                                marginBottom: '1rem',
                            }} />
                            <p style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: 'clamp(0.8rem, 0.9vw, 0.88rem)',
                                lineHeight: 1.7, color: 'rgba(255,255,255,0.4)',
                                marginBottom: '1.5rem',
                            }}>{v.description}</p>
                            <a href="#" style={{
                                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.7rem', textTransform: 'uppercase',
                                letterSpacing: '0.2em', color: '#c5a059',
                                textDecoration: 'none', transition: 'gap 0.3s',
                            }}
                                onMouseEnter={(e) => { e.currentTarget.style.gap = '1rem'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.gap = '0.5rem'; }}
                            >
                                Explore <span>→</span>
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
