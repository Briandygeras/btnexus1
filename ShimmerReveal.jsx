import React, { useEffect, useRef, useState } from 'react';

export default function ShimmerReveal({ children, className = '' }) {
    const [revealed, setRevealed] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !revealed) {
                    setRevealed(true);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.15 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [revealed]);

    return (
        <div ref={ref} className={`relative overflow-hidden ${className}`}>
            {children}
            {/* Shimmer sweep overlay */}
            <div
                className={`absolute inset-0 pointer-events-none transition-all duration-800 ${revealed ? 'translate-x-full opacity-0' : 'translate-x-0 opacity-100'
                    }`}
                style={{
                    transitionDuration: '0.8s',
                    transitionTimingFunction: 'cubic-bezier(0.65, 0, 0.35, 1)',
                }}
            >
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(105deg, transparent 40%, rgba(196,181,253,0.08) 45%, rgba(124,58,237,0.15) 50%, rgba(196,181,253,0.08) 55%, transparent 60%)',
                        width: '200%',
                        height: '100%',
                    }}
                />
            </div>
        </div>
    );
}