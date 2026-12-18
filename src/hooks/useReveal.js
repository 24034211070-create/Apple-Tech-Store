import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Collects refs via addRevealRef(el) and fades/slides each one in
 * as it enters the viewport. Re-runs whenever `deps` changes so it
 * works cleanly across route changes (each page gets a fresh pass).
 */
export function useReveal(deps = []) {
    const revealRefs = useRef([]);
    revealRefs.current = [];

    const addRevealRef = (element) => {
        if (element && !revealRefs.current.includes(element)) {
            revealRefs.current.push(element);
        }
    };

    useEffect(() => {
        const triggers = [];

        revealRefs.current.forEach((item, i) => {
            const tween = gsap.fromTo(
                item,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.85,
                    ease: 'power3.out',
                    delay: (i % 3) * 0.06,
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse',
                    },
                },
            );
            if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
        });

        // Recalculate positions after layout settles (images, fonts, etc.)
        const refresh = setTimeout(() => ScrollTrigger.refresh(), 60);

        return () => {
            clearTimeout(refresh);
            triggers.forEach((t) => t.kill());
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);

    return addRevealRef;
}
