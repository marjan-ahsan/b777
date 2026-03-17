import { useEffect, useRef, useState } from 'react';

export default function Navbar() {
    const navRef = useRef<HTMLElement>(null);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 80);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav ref={navRef} className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <a href="#" className="navbar-logo">
                UPPERCRUST
            </a>
            <ul className="navbar-links">
                <li><a href="#conglomerate">About</a></li>
                <li><a href="#ventures">Ventures</a></li>
                <li><a href="#impact">Impact</a></li>
                <li><a href="#standards">Standards</a></li>
                <li><a href="#vision">Vision</a></li>
                <li>
                    <a
                        href="#contact"
                        className="hover-target"
                        style={{
                            border: '1px solid rgba(197, 160, 89, 0.5)',
                            padding: '0.5rem 1.25rem',
                        }}
                    >
                        Contact
                    </a>
                </li>
            </ul>
        </nav>
    );
}
