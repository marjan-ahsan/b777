import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
    onComplete?: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
    const [count, setCount] = useState(0);
    const preloaderRef = useRef<HTMLDivElement>(null);
    const leftRef = useRef<HTMLDivElement>(null);
    const rightRef = useRef<HTMLDivElement>(null);
    const counterRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline();

        const counter = { value: 0 };
        tl.to(counter, {
            value: 100,
            duration: 2.5,
            ease: 'power2.inOut',
            onUpdate: () => setCount(Math.floor(counter.value)),
        });

        tl.to([counterRef.current, textRef.current], {
            opacity: 0,
            duration: 0.4,
            ease: 'power2.in',
        });

        tl.to(leftRef.current, {
            xPercent: -100,
            duration: 1,
            ease: 'power4.inOut',
        }, '-=0.1');

        tl.to(rightRef.current, {
            xPercent: 100,
            duration: 1,
            ease: 'power4.inOut',
        }, '<');

        tl.to(preloaderRef.current, {
            autoAlpha: 0,
            duration: 0.01,
            onComplete: () => onComplete?.(),
        });

        return () => { tl.kill(); };
    }, [onComplete]);

    return (
        <div ref={preloaderRef} className="preloader">
            <div ref={leftRef} className="preloader-left" />
            <div ref={rightRef} className="preloader-right" />
            <div ref={counterRef} className="preloader-counter">
                {String(count).padStart(3, '0')}
            </div>
            <div ref={textRef} className="preloader-text">
                Uppercrust Dhaka Business Group
            </div>
        </div>
    );
}
