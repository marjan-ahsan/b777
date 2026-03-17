import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface CardData {
    icon: string;
    number: number;
    suffix: string;
    label: string;
    span?: string; // grid span class
}

const cards: CardData[] = [
    { icon: '🏛️', number: 20, suffix: '+', label: 'Years of Excellence', span: 'col2' },
    { icon: '🏪', number: 50, suffix: '+', label: 'Strategic Outlets' },
    { icon: '👨‍🍳', number: 1000, suffix: '+', label: 'Dedicated Artisans' },
    { icon: '😊', number: 1, suffix: 'M+', label: 'Smiles Delivered', span: 'col2' },
    { icon: '🌍', number: 15, suffix: '+', label: 'Global Partners' },
    { icon: '🏆', number: 30, suffix: '+', label: 'Industry Awards' },
];

function AnimatedCounter({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) {
    const [value, setValue] = useState(0);
    useEffect(() => {
        if (!inView) return;
        const counter = { value: 0 };
        const tween = gsap.to(counter, {
            value: target, duration: 2.5, ease: 'power2.out',
            onUpdate: () => setValue(Math.floor(counter.value)),
        });
        return () => { tween.kill(); };
    }, [target, inView]);
    return <>{value.toLocaleString()}{suffix}</>;
}

export default function BentoGrid() {
    const sectionRef = useRef<HTMLElement>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: 'top 65%',
                onEnter: () => setInView(true),
            });

            gsap.fromTo('.bento-item', { opacity: 0, y: 50, scale: 0.95 }, {
                opacity: 1, y: 0, scale: 1,
                duration: 0.9, stagger: 0.1, ease: 'power3.out',
                scrollTrigger: { trigger: sectionRef.current, start: 'top 55%', toggleActions: 'play none none reverse' },
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
        card.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
    }, []);

    return (
        <section ref={sectionRef} id="impact" style={{
            padding: 'clamp(6rem, 10vw, 10rem) clamp(1.5rem, 5vw, 4rem)',
            background: '#0d0d0d',
            position: 'relative',
        }}>
            {/* Top accent line */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
                background: 'linear-gradient(to right, transparent, #c5a059, transparent)',
            }} />

            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 5rem)' }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem',
                    }}>
                        <div style={{ width: '40px', height: '1px', background: 'rgba(197,160,89,0.4)' }} />
                        <span style={{
                            fontFamily: 'var(--font-sans)', fontSize: '0.65rem',
                            textTransform: 'uppercase', letterSpacing: '0.35em', color: '#c5a059',
                        }}>Our Impact</span>
                        <div style={{ width: '40px', height: '1px', background: 'rgba(197,160,89,0.4)' }} />
                    </div>
                    <h2 style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                        fontWeight: 600, color: 'white', letterSpacing: '-0.02em',
                    }}>
                        Numbers That Define <span style={{ color: '#c5a059' }}>Our Legacy</span>
                    </h2>
                </div>

                {/* Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '1.25rem',
                }}>
                    {cards.map((card, i) => (
                        <div
                            key={i}
                            className="bento-item"
                            onMouseMove={handleMouseMove}
                            style={{
                                gridColumn: card.span === 'col2' ? 'span 2' : 'span 1',
                                position: 'relative',
                                background: 'rgba(26,26,26,0.6)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(197,160,89,0.08)',
                                padding: card.span === 'col2' ? '2.5rem 3rem' : '2.5rem 2rem',
                                display: 'flex',
                                flexDirection: card.span === 'col2' ? 'row' : 'column',
                                alignItems: card.span === 'col2' ? 'center' : 'flex-start',
                                gap: card.span === 'col2' ? '2rem' : '1.25rem',
                                overflow: 'hidden',
                                transition: 'border-color 0.5s, transform 0.4s, box-shadow 0.5s',
                                cursor: 'default',
                            }}
                            onMouseEnter={(e) => {
                                const el = e.currentTarget;
                                el.style.borderColor = 'rgba(197,160,89,0.3)';
                                el.style.transform = 'translateY(-3px)';
                                el.style.boxShadow = '0 20px 60px rgba(197,160,89,0.06)';
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget;
                                el.style.borderColor = 'rgba(197,160,89,0.08)';
                                el.style.transform = 'translateY(0)';
                                el.style.boxShadow = 'none';
                            }}
                        >
                            {/* Hover glow */}
                            <div style={{
                                position: 'absolute', inset: 0, pointerEvents: 'none',
                                background: 'radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(197,160,89,0.08) 0%, transparent 60%)',
                                opacity: 0, transition: 'opacity 0.4s',
                            }}
                                className="bento-glow"
                            />

                            <div style={{
                                fontSize: '1.75rem', lineHeight: 1,
                                filter: 'grayscale(0.3) brightness(0.8)',
                            }}>{card.icon}</div>

                            <div style={{ position: 'relative', zIndex: 1 }}>
                                <div style={{
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: card.span === 'col2' ? 'clamp(2.5rem, 4vw, 3.5rem)' : 'clamp(2rem, 3vw, 2.75rem)',
                                    fontWeight: 700,
                                    color: '#c5a059',
                                    lineHeight: 1,
                                    marginBottom: '0.4rem',
                                    letterSpacing: '-0.02em',
                                }}>
                                    <AnimatedCounter target={card.number} suffix={card.suffix} inView={inView} />
                                </div>
                                <div style={{
                                    fontSize: '0.7rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.15em',
                                    color: 'rgba(255,255,255,0.35)',
                                    fontWeight: 500,
                                }}>{card.label}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Inline hover glow activation */}
            <style>{`
        .bento-item:hover .bento-glow { opacity: 1 !important; }
        @media (max-width: 768px) {
          #impact > div > div:last-child {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          #impact > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
          #impact > div > div:last-child > div {
            grid-column: span 1 !important;
            flex-direction: column !important;
          }
        }
      `}</style>
        </section>
    );
}
