import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Conglomerate() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Decorative line draw
            gsap.fromTo('.cong-line-draw', { scaleX: 0 }, {
                scaleX: 1,
                duration: 1.5,
                ease: 'power3.inOut',
                scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
            });

            // Text blocks stagger
            gsap.fromTo('.cong-reveal', { opacity: 0, y: 50, filter: 'blur(8px)' }, {
                opacity: 1, y: 0, filter: 'blur(0px)',
                duration: 1, stagger: 0.15, ease: 'power3.out',
                scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none reverse' },
            });

            // Image mask reveal
            gsap.fromTo('.cong-image-mask', { clipPath: 'inset(0 100% 0 0)' }, {
                clipPath: 'inset(0 0% 0 0)',
                duration: 1.6, ease: 'power4.inOut',
                scrollTrigger: { trigger: '.cong-image-mask', start: 'top 65%', toggleActions: 'play none none reverse' },
            });

            // Stats counter animation
            gsap.fromTo('.cong-stat-block', { opacity: 0, y: 30 }, {
                opacity: 1, y: 0,
                duration: 0.8, stagger: 0.2, ease: 'power3.out',
                scrollTrigger: { trigger: '.cong-stats', start: 'top 80%' },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="conglomerate" style={{
            padding: 'clamp(6rem, 12vw, 14rem) clamp(1.5rem, 5vw, 4rem)',
            position: 'relative',
            overflow: 'hidden',
            background: '#111111',
        }}>
            {/* Decorative corner accents */}
            <div style={{
                position: 'absolute', top: '3rem', left: '3rem',
                width: '60px', height: '60px',
                borderTop: '1px solid rgba(197,160,89,0.3)',
                borderLeft: '1px solid rgba(197,160,89,0.3)',
            }} />
            <div style={{
                position: 'absolute', bottom: '3rem', right: '3rem',
                width: '60px', height: '60px',
                borderBottom: '1px solid rgba(197,160,89,0.3)',
                borderRight: '1px solid rgba(197,160,89,0.3)',
            }} />

            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                {/* Section label */}
                <div className="cong-reveal" style={{
                    display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1rem',
                }}>
                    <div className="cong-line-draw" style={{
                        width: '60px', height: '1px', background: '#c5a059',
                        transformOrigin: 'left center',
                    }} />
                    <span style={{
                        fontFamily: 'var(--font-sans)', fontSize: '0.65rem',
                        textTransform: 'uppercase', letterSpacing: '0.35em',
                        color: '#c5a059', fontWeight: 500,
                    }}>
                        Est. 2003 · The Conglomerate
                    </span>
                </div>

                {/* Main grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 'clamp(3rem, 6vw, 8rem)',
                    alignItems: 'center',
                }}>
                    {/* Text side */}
                    <div>
                        <h2 className="cong-reveal" style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
                            fontWeight: 600,
                            lineHeight: 1.1,
                            color: 'white',
                            marginBottom: '2.5rem',
                            letterSpacing: '-0.02em',
                        }}>
                            Beyond a Patisserie.
                            <br />
                            <span style={{ color: '#c5a059' }}>A Corporate Empire.</span>
                        </h2>

                        <div style={{
                            width: '100%', height: '1px', marginBottom: '2.5rem',
                            background: 'linear-gradient(to right, rgba(197,160,89,0.4), transparent)',
                        }} />

                        <p className="cong-reveal" style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: 'clamp(0.9rem, 1.1vw, 1.05rem)',
                            lineHeight: 1.9,
                            color: 'rgba(255,255,255,0.5)',
                            marginBottom: '1.5rem',
                            maxWidth: '520px',
                        }}>
                            From a single storefront to a sprawling business empire, Uppercrust Dhaka
                            has redefined the culinary and lifestyle landscape of Bangladesh. We operate
                            across retail, wholesale, logistics, and corporate catering — unifying
                            artisanal excellence with industrial-scale precision.
                        </p>

                        <p className="cong-reveal" style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: 'clamp(0.85rem, 1vw, 0.95rem)',
                            lineHeight: 1.9,
                            color: 'rgba(255,255,255,0.35)',
                            marginBottom: '3rem',
                            maxWidth: '520px',
                        }}>
                            Our vertically integrated model ensures every product — from raw ingredient
                            sourcing to the final touch — upholds the uncompromising standards
                            that define our legacy.
                        </p>

                        {/* Stats row */}
                        <div className="cong-stats" style={{
                            display: 'flex', gap: 'clamp(2rem, 4vw, 4rem)',
                            paddingTop: '2rem',
                            borderTop: '1px solid rgba(255,255,255,0.06)',
                        }}>
                            {[
                                { num: '20+', label: 'Years of\nExcellence' },
                                { num: '50+', label: 'Strategic\nOutlets' },
                                { num: '1K+', label: 'Dedicated\nArtisans' },
                            ].map((s, i) => (
                                <div key={i} className="cong-stat-block" style={{ minWidth: '100px' }}>
                                    <div style={{
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                                        fontWeight: 700,
                                        color: '#c5a059',
                                        lineHeight: 1,
                                        marginBottom: '0.5rem',
                                    }}>{s.num}</div>
                                    <div style={{
                                        fontSize: '0.7rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.12em',
                                        color: 'rgba(255,255,255,0.3)',
                                        whiteSpace: 'pre-line',
                                        lineHeight: 1.5,
                                    }}>{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Image side */}
                    <div className="cong-image-mask" style={{
                        position: 'relative',
                        height: 'clamp(400px, 50vw, 620px)',
                        overflow: 'hidden',
                    }}>
                        <div style={{
                            width: '100%', height: '100%',
                            background: `
                linear-gradient(145deg, rgba(30,27,20,0.85) 0%, rgba(20,18,16,0.5) 40%, rgba(197,160,89,0.15) 100%),
                url('https://images.unsplash.com/photo-1555507036-ab1f40ce88f4?q=80&w=2626&auto=format&fit=crop') center/cover no-repeat
              `,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                        }}>
                            {/* Elegant decorative frame */}
                            <div style={{
                                position: 'absolute', inset: '20px',
                                border: '1px solid rgba(197,160,89,0.12)',
                            }} />
                            <div style={{
                                position: 'absolute', inset: '30px',
                                border: '1px solid rgba(197,160,89,0.06)',
                            }} />

                            {/* Central emblem */}
                            <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                                <div style={{
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: 'clamp(5rem, 10vw, 8rem)',
                                    color: 'rgba(197,160,89,0.1)',
                                    fontWeight: 700,
                                    lineHeight: 1,
                                }}>U</div>
                                <div style={{
                                    width: '40px', height: '1px',
                                    background: 'rgba(197,160,89,0.3)',
                                    margin: '1rem auto',
                                }} />
                                <div style={{
                                    fontSize: '0.6rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.4em',
                                    color: 'rgba(197,160,89,0.25)',
                                }}>Since 2003</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          #conglomerate > div > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </section>
    );
}
