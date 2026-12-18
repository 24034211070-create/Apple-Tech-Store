// import { useEffect, useRef } from 'react';
// import { useLocation } from 'react-router-dom';
// import { gsap } from 'gsap';

// /**
//  * React Router swaps route content synchronously, so we can't "hold"
//  * the old page during an exit animation without a library like
//  * framer-motion. Instead: scroll to top, run a fast top progress bar
//  * for perceived speed, and play an enter animation on the new content
//  * keyed off location.pathname.
//  */
// function PageTransition({ children }) {
//     const location = useLocation();
//     const containerRef = useRef(null);
//     const barRef = useRef(null);

//     useEffect(() => {
//         window.scrollTo(0, 0);

//         gsap.killTweensOf(barRef.current);
//         gsap.fromTo(
//             barRef.current,
//             { scaleX: 0, opacity: 1 },
//             {
//                 scaleX: 1,
//                 duration: 0.4,
//                 ease: 'power2.out',
//                 onComplete: () => {
//                     gsap.to(barRef.current, { opacity: 0, duration: 0.25, delay: 0.05 });
//                 },
//             },
//         );

//         gsap.killTweensOf(containerRef.current);
//         gsap.fromTo(
//             containerRef.current,
//             { opacity: 0, y: 18 },
//             { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
//         );
//     }, [location.pathname]);

//     return (
//         <>
//             <div className="route-progress" ref={barRef}></div>
//             <div ref={containerRef} key={location.pathname}>
//                 {children}
//             </div>
//         </>
//     );
// }

// export default PageTransition;

import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";

function PageTransition({ children }) {
    const location = useLocation();
    const containerRef = useRef(null);
    const barRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);

        // Progress bar animation
        if (barRef.current) {
            gsap.killTweensOf(barRef.current);

            gsap.fromTo(
                barRef.current,
                { scaleX: 0, opacity: 1 },
                {
                    scaleX: 1,
                    duration: 0.4,
                    ease: "power2.out",
                    onComplete: () => {
                        if (barRef.current) {
                            gsap.to(barRef.current, {
                                opacity: 0,
                                duration: 0.25,
                                delay: 0.05,
                            });
                        }
                    },
                }
            );
        }

        // Page animation
        if (containerRef.current) {
            gsap.killTweensOf(containerRef.current);

            gsap.fromTo(
                containerRef.current,
                { opacity: 0, y: 18 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.55,
                    ease: "power3.out",
                }
            );
        }
    }, [location.pathname]);

    return (
        <>
            <div className="route-progress" ref={barRef} />
            <div ref={containerRef}>
                {children}
            </div>
        </>
    );
}

export default PageTransition;