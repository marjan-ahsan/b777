import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const dotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const dot = dotRef.current;
        if (!cursor || !dot) return;

        const moveCursor = (e: MouseEvent) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.5,
                ease: 'power3.out',
            });
            gsap.to(dot, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
            });
        };

        const handleHoverEnter = () => {
            gsap.to(cursor, {
                scale: 2.5,
                borderColor: '#c5a059',
                backgroundColor: 'rgba(197, 160, 89, 0.1)',
                duration: 0.3,
            });
        };

        const handleHoverLeave = () => {
            gsap.to(cursor, {
                scale: 1,
                borderColor: '#c5a059',
                backgroundColor: 'transparent',
                duration: 0.3,
            });
        };

        window.addEventListener('mousemove', moveCursor);

        const setupHovers = () => {
            const hoverTargets = document.querySelectorAll('a, button, .hover-target');
            hoverTargets.forEach((el) => {
                el.addEventListener('mouseenter', handleHoverEnter);
                el.addEventListener('mouseleave', handleHoverLeave);
            });
            return hoverTargets;
        };

        let targets = setupHovers();

        const observer = new MutationObserver(() => {
            targets.forEach((el) => {
                el.removeEventListener('mouseenter', handleHoverEnter);
                el.removeEventListener('mouseleave', handleHoverLeave);
            });
            targets = setupHovers();
        });
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            targets.forEach((el) => {
                el.removeEventListener('mouseenter', handleHoverEnter);
                el.removeEventListener('mouseleave', handleHoverLeave);
            });
            observer.disconnect();
        };
    }, []);

    return (
        <>
            <div ref={cursorRef} className="custom-cursor" />
            <div ref={dotRef} className="custom-cursor-dot" />
        </>
    );
}
