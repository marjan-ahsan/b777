export default function Footer() {
    return (
        <footer id="contact" style={{
            padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem) clamp(1.5rem, 3vw, 2.5rem)',
            background: '#0a0a0a',
            position: 'relative',
        }}>
            {/* Top accent */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
                background: 'linear-gradient(to right, transparent, rgba(197,160,89,0.2), transparent)',
            }} />

            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                {/* Main grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '2.5fr 1fr 1fr 1fr',
                    gap: 'clamp(2rem, 5vw, 5rem)',
                    marginBottom: 'clamp(3rem, 5vw, 4rem)',
                }}>
                    {/* Brand column */}
                    <div>
                        <div style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.5rem', fontWeight: 700,
                            color: '#c5a059', letterSpacing: '0.05em',
                            marginBottom: '1.25rem',
                        }}>UPPERCRUST</div>
                        <p style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.85rem', lineHeight: 1.8,
                            color: 'rgba(255,255,255,0.3)',
                            maxWidth: '340px',
                        }}>
                            Uppercrust Dhaka Business Group — Defining the art of confectionery.
                            A legacy of taste, a future of scale across Bangladesh and beyond.
                        </p>
                        <div style={{
                            width: '40px', height: '1px',
                            background: 'rgba(197,160,89,0.25)',
                            margin: '1.5rem 0',
                        }} />
                        <p style={{
                            fontSize: '0.75rem', color: 'rgba(255,255,255,0.2)',
                            fontFamily: 'var(--font-sans)',
                        }}>
                            Dhaka, Bangladesh
                        </p>
                    </div>

                    {/* Ventures */}
                    <div>
                        <div style={{
                            fontSize: '0.65rem', textTransform: 'uppercase',
                            letterSpacing: '0.2em', color: '#c5a059',
                            marginBottom: '1.5rem', fontWeight: 500,
                        }}>Ventures</div>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                            {['Retail Stores', 'Wholesale', 'Corporate Catering', 'Logistics', 'Brand Licensing'].map((item) => (
                                <li key={item}>
                                    <a href="#" style={{
                                        color: 'rgba(255,255,255,0.3)', textDecoration: 'none',
                                        fontSize: '0.82rem', transition: 'color 0.3s',
                                        fontFamily: 'var(--font-sans)',
                                    }}
                                        onMouseEnter={(e) => { e.currentTarget.style.color = '#c5a059'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.3)'; }}
                                    >{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <div style={{
                            fontSize: '0.65rem', textTransform: 'uppercase',
                            letterSpacing: '0.2em', color: '#c5a059',
                            marginBottom: '1.5rem', fontWeight: 500,
                        }}>Company</div>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                            {['About Us', 'Leadership', 'Careers', 'Press', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a href="#" style={{
                                        color: 'rgba(255,255,255,0.3)', textDecoration: 'none',
                                        fontSize: '0.82rem', transition: 'color 0.3s',
                                        fontFamily: 'var(--font-sans)',
                                    }}
                                        onMouseEnter={(e) => { e.currentTarget.style.color = '#c5a059'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.3)'; }}
                                    >{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <div style={{
                            fontSize: '0.65rem', textTransform: 'uppercase',
                            letterSpacing: '0.2em', color: '#c5a059',
                            marginBottom: '1.5rem', fontWeight: 500,
                        }}>Connect</div>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                            {['LinkedIn', 'Instagram', 'Facebook', 'Email Us'].map((item) => (
                                <li key={item}>
                                    <a href="#" style={{
                                        color: 'rgba(255,255,255,0.3)', textDecoration: 'none',
                                        fontSize: '0.82rem', transition: 'color 0.3s',
                                        fontFamily: 'var(--font-sans)',
                                    }}
                                        onMouseEnter={(e) => { e.currentTarget.style.color = '#c5a059'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.3)'; }}
                                    >{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                    paddingTop: '1.5rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem',
                }}>
                    <p style={{
                        fontSize: '0.7rem', color: 'rgba(255,255,255,0.18)',
                        fontFamily: 'var(--font-sans)',
                    }}>
                        © 2026 Uppercrust Dhaka Business Group. All rights reserved.
                    </p>
                    <div style={{
                        display: 'flex', gap: '2rem',
                    }}>
                        {['Privacy Policy', 'Terms of Service'].map((item) => (
                            <a key={item} href="#" style={{
                                fontSize: '0.7rem', color: 'rgba(255,255,255,0.18)',
                                textDecoration: 'none', transition: 'color 0.3s',
                                fontFamily: 'var(--font-sans)',
                            }}
                                onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.18)'; }}
                            >{item}</a>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          #contact > div > div:first-child {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          #contact > div > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </footer>
    );
}
