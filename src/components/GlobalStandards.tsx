import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const certifications: string[] = [
    'ISO 22000 Certified',
    'HACCP Compliant',
    'BSTI Standards',
    'Global Food Safety Initiative',
    'Premium European Ingredients',
    'Artisanal Heritage Practices',
    'Sustainable Sourcing Protocol',
    'Halal Certified',
    'Quality Assurance Framework',
    'Farm-to-Table Excellence',
    'International Baking Standards',
    'Zero-Compromise Quality',
];

export default function GlobalStandards() {
    const sectionRef = useRef<HTMLElement>(null);
    const doubled = [...certifications, ...certifications];

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.gs-reveal', { opacity: 0, y: 30 }, {
                opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
                scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="standards" style={{
            padding: 'clamp(4rem, 8vw, 7rem) 0',
            background: '#0a0a0a',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Top & bottom accent lines */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
                background: 'linear-gradient(to right, transparent 10%, rgba(197,160,89,0.2) 50%, transparent 90%)',
            }} />
            <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
                background: 'linear-gradient(to right, transparent 10%, rgba(197,160,89,0.2) 50%, transparent 90%)',
            }} />

            {/* Header */}
            <div className="gs-reveal" style={{
                textAlign: 'center',
                marginBottom: 'clamp(2rem, 4vw, 3.5rem)',
                padding: '0 2rem',
            }}>
                <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem',
                }}>
                    <div style={{ width: '30px', height: '1px', background: 'rgba(197,160,89,0.5)' }} />
                    <span style={{
                        fontFamily: 'var(--font-sans)', fontSize: '0.6rem',
                        textTransform: 'uppercase', letterSpacing: '0.35em', color: '#c5a059', fontWeight: 500,
                    }}>Certifications & Standards</span>
                    <div style={{ width: '30px', height: '1px', background: 'rgba(197,160,89,0.5)' }} />
                </div>
                <h2 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                    fontWeight: 600, color: 'white', letterSpacing: '-0.01em',
                }}>
                    Upheld by <span style={{ color: '#c5a059' }}>Global Standards</span>
                </h2>
            </div>

            {/* Marquee Row 1 - forward */}
            <div style={{
                position: 'relative',
                marginBottom: '1rem',
                maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
                WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
            }}>
                <div style={{
                    display: 'flex',
                    animation: 'marqueeForward 40s linear infinite',
                    width: 'max-content',
                }}>
                    {doubled.map((item, i) => (
                        <div key={i} style={{
                            padding: '0.75rem 2.5rem',
                            margin: '0 0.5rem',
                            border: '1px solid rgba(197,160,89,0.1)',
                            background: 'rgba(197,160,89,0.03)',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.8rem',
                            color: 'rgba(255,255,255,0.4)',
                            whiteSpace: 'nowrap',
                            letterSpacing: '0.05em',
                            transition: 'border-color 0.3s, color 0.3s',
                        }}>
                            <span style={{ color: 'rgba(197,160,89,0.4)', marginRight: '0.75rem', fontSize: '0.5rem' }}>◆</span>
                            {item}
                        </div>
                    ))}
                </div>
            </div>

            {/* Marquee Row 2 - reverse */}
            <div style={{
                position: 'relative',
                maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
                WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
            }}>
                <div style={{
                    display: 'flex',
                    animation: 'marqueeReverse 35s linear infinite',
                    width: 'max-content',
                }}>
                    {[...doubled].reverse().map((item, i) => (
                        <div key={i} style={{
                            padding: '0.75rem 2.5rem',
                            margin: '0 0.5rem',
                            border: '1px solid rgba(197,160,89,0.06)',
                            fontFamily: 'var(--font-serif)',
                            fontSize: '0.85rem',
                            fontStyle: 'italic',
                            color: 'rgba(255,255,255,0.25)',
                            whiteSpace: 'nowrap',
                            letterSpacing: '0.02em',
                        }}>
                            {item}
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        @keyframes marqueeForward {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeReverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
        </section>
    );
}
