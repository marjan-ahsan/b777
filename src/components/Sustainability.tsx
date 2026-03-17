import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface VisionItem {
    title: string;
    subtitle: string;
    description: string;
    metric: string;
    metricLabel: string;
}

const items: VisionItem[] = [
    {
        title: 'Sustainable Operations',
        subtitle: 'Environmental Stewardship',
        description:
            'We are committed to minimizing our environmental footprint through energy-efficient production, responsible sourcing of premium ingredients, and sustainable packaging initiatives deployed across all operational divisions.',
        metric: '40%',
        metricLabel: 'Reduction in waste since 2019',
    },
    {
        title: 'Community Investment',
        subtitle: 'Social Responsibility',
        description:
            'Uppercrust Dhaka invests deeply in local communities through artisan skill development programs, fair wage frameworks, and world-class training infrastructure — empowering over 1,000 craftspeople with career growth.',
        metric: '1,000+',
        metricLabel: 'Artisans empowered annually',
    },
    {
        title: 'Corporate Governance',
        subtitle: 'Ethical Leadership',
        description:
            'Transparent leadership, rigorous ethical standards, and unwavering accountability define our governance framework. We operate by international benchmarks of corporate conduct across every division and partnership.',
        metric: '100%',
        metricLabel: 'Compliance with international standards',
    },
];

export default function Sustainability() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.sus-header-reveal', { opacity: 0, y: 40 }, {
                opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out',
                scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
            });

            const rows = gsap.utils.toArray<HTMLElement>('.sus-row');
            rows.forEach((row, i) => {
                const direction = i % 2 === 0 ? -60 : 60;
                gsap.fromTo(row,
                    { opacity: 0, x: direction, filter: 'blur(6px)' },
                    {
                        opacity: 1, x: 0, filter: 'blur(0px)',
                        duration: 1.2, ease: 'power3.out',
                        scrollTrigger: { trigger: row, start: 'top 75%', toggleActions: 'play none none reverse' },
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="vision" style={{
            padding: 'clamp(6rem, 12vw, 12rem) clamp(1.5rem, 5vw, 4rem)',
            background: '#111111',
            position: 'relative',
        }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: 'clamp(4rem, 8vw, 7rem)' }}>
                    <div className="sus-header-reveal" style={{
                        display: 'inline-flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem',
                    }}>
                        <div style={{ width: '40px', height: '1px', background: 'rgba(197,160,89,0.4)' }} />
                        <span style={{
                            fontFamily: 'var(--font-sans)', fontSize: '0.65rem',
                            textTransform: 'uppercase', letterSpacing: '0.35em', color: '#c5a059', fontWeight: 500,
                        }}>Vision & Governance</span>
                        <div style={{ width: '40px', height: '1px', background: 'rgba(197,160,89,0.4)' }} />
                    </div>
                    <h2 className="sus-header-reveal" style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                        fontWeight: 600, color: 'white', letterSpacing: '-0.02em',
                        marginBottom: '1rem',
                    }}>
                        Leading an Industry,<br />
                        <span style={{ color: '#c5a059' }}>Not Just a Brand</span>
                    </h2>
                    <p className="sus-header-reveal" style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: 'clamp(0.85rem, 1vw, 1rem)',
                        color: 'rgba(255,255,255,0.35)',
                        maxWidth: '550px', margin: '0 auto', lineHeight: 1.8,
                    }}>
                        Our commitment extends beyond commerce — we champion sustainability,
                        community development, and ethical governance at every level.
                    </p>
                </div>

                {/* Rows */}
                {items.map((item, i) => (
                    <div
                        key={i}
                        className="sus-row"
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: 'clamp(3rem, 6vw, 6rem)',
                            alignItems: 'center',
                            marginBottom: i < items.length - 1 ? 'clamp(4rem, 8vw, 7rem)' : '0',
                            direction: i % 2 !== 0 ? 'rtl' : 'ltr',
                        }}
                    >
                        {/* Text */}
                        <div style={{ direction: 'ltr' }}>
                            <div style={{
                                fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.3em',
                                color: '#c5a059', marginBottom: '0.75rem', fontWeight: 500,
                            }}>{item.subtitle}</div>
                            <h3 style={{
                                fontFamily: 'var(--font-serif)',
                                fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                                fontWeight: 600, color: 'white', marginBottom: '1.5rem',
                                letterSpacing: '-0.01em', lineHeight: 1.2,
                            }}>{item.title}</h3>
                            <div style={{
                                width: '40px', height: '1px', background: 'rgba(197,160,89,0.3)',
                                marginBottom: '1.5rem',
                            }} />
                            <p style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: 'clamp(0.85rem, 1vw, 0.95rem)',
                                lineHeight: 1.9, color: 'rgba(255,255,255,0.4)',
                            }}>{item.description}</p>
                        </div>

                        {/* Visual metric card */}
                        <div style={{
                            direction: 'ltr',
                            height: 'clamp(280px, 30vw, 380px)',
                            background: 'linear-gradient(145deg, rgba(26,26,26,0.8), rgba(13,13,13,0.9))',
                            border: '1px solid rgba(197,160,89,0.1)',
                            display: 'flex', flexDirection: 'column',
                            alignItems: 'center', justifyContent: 'center',
                            position: 'relative', overflow: 'hidden',
                        }}>
                            {/* Subtle corner accents */}
                            <div style={{
                                position: 'absolute', top: '16px', left: '16px',
                                width: '30px', height: '30px',
                                borderTop: '1px solid rgba(197,160,89,0.2)',
                                borderLeft: '1px solid rgba(197,160,89,0.2)',
                            }} />
                            <div style={{
                                position: 'absolute', bottom: '16px', right: '16px',
                                width: '30px', height: '30px',
                                borderBottom: '1px solid rgba(197,160,89,0.2)',
                                borderRight: '1px solid rgba(197,160,89,0.2)',
                            }} />

                            <div style={{
                                fontFamily: 'var(--font-serif)',
                                fontSize: 'clamp(3rem, 6vw, 5rem)',
                                fontWeight: 700, color: '#c5a059', lineHeight: 1,
                                letterSpacing: '-0.03em',
                            }}>{item.metric}</div>
                            <div style={{
                                width: '30px', height: '1px',
                                background: 'rgba(197,160,89,0.3)',
                                margin: '1rem 0',
                            }} />
                            <div style={{
                                fontSize: '0.7rem', textTransform: 'uppercase',
                                letterSpacing: '0.15em', color: 'rgba(255,255,255,0.3)',
                                textAlign: 'center', maxWidth: '200px', lineHeight: 1.6,
                            }}>{item.metricLabel}</div>
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
        @media (max-width: 768px) {
          .sus-row {
            grid-template-columns: 1fr !important;
            direction: ltr !important;
          }
        }
      `}</style>
        </section>
    );
}
