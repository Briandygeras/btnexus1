import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
    const cursorRef = useRef(null);
    const ringRef = useRef(null);
    const rippleRef = useRef(null);
    const pos = useRef({ x: -100, y: -100 });
    const ringPos = useRef({ x: -100, y: -100 });

    useEffect(() => {
        const cursor = cursorRef.current;
        const ring = ringRef.current;
        const ripple = rippleRef.current;
        if (!cursor || !ring) return;

        const handleMove = (e) => {
            pos.current = { x: e.clientX, y: e.clientY };
            requestAnimationFrame(() => {
                cursor.style.transform = `translate(${pos.current.x - 12}px, ${pos.current.y - 12}px)`;
            });
        };

        const animate = () => {
            ringPos.current = {
                x: ringPos.current.x + (pos.current.x - ringPos.current.x) * 0.12,
                y: ringPos.current.y + (pos.current.y - ringPos.current.y) * 0.12,
            };
            ring.style.transform = `translate(${ringPos.current.x - 18}px, ${ringPos.current.y - 18}px)`;
            requestAnimationFrame(animate);
        };

        const handleClick = (e) => {
            if (!ripple) return;
            ripple.style.left = `${e.clientX}px`;
            ripple.style.top = `${e.clientY}px`;
            ripple.style.transform = 'translate(-50%, -50%) scale(0)';
            ripple.style.opacity = '0.6';
            requestAnimationFrame(() => {
                ripple.style.transform = 'translate(-50%, -50%) scale(2.5)';
                ripple.style.opacity = '0';
            });
        };

        const addHoverListeners = () => {
            document.querySelectorAll('a, button, [role="button"], input, textarea, select, .cursor-hover').forEach((el) => {
                el.addEventListener('mouseenter', () => ring.classList.add('hover'));
                el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
            });
        };
        addHoverListeners();

        const observer = new MutationObserver(addHoverListeners);
        observer.observe(document.body, { childList: true, subtree: true });

        window.addEventListener('mousemove', handleMove);
        window.addEventListener('click', handleClick);
        document.documentElement.style.cursor = 'none';
        const animFrame = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animFrame);
            observer.disconnect();
            window.removeEventListener('mousemove', handleMove);
            window.removeEventListener('click', handleClick);
            document.documentElement.style.cursor = '';
        };
    }, []);

    return (
        <>
            {/* Tracking ring */}
            <div
                ref={ringRef}
                className="fixed top-0 left-0 pointer-events-none z-[99999]"
                style={{ width: 36, height: 36 }}
            >
                <div className="w-full h-full rounded-full border border-[#7C3AED]/30 transition-all duration-200 ease-out bg-[#7C3AED]/5 backdrop-blur-[2px]" />
                <style>{`
          .hover { border-color: rgba(124,58,237,0.8) !important; width: 60px !important; height: 60px !important; margin-left: -12px !important; margin-top: -12px !important; background: rgba(124,58,237,0.15) !important; box-shadow: 0 0 20px rgba(124,58,237,0.4), 0 0 40px rgba(124,58,237,0.2); }
        `}</style>
            </div>

            {/* Monitor cursor */}
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 pointer-events-none z-[99999] transition-transform duration-[80ms] ease-out"
                style={{ width: 24, height: 24 }}
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="3" width="20" height="14" rx="2" fill="#0A0A0F" stroke="#9CA3AF" strokeWidth="1.2" />
                    <rect x="4" y="5" width="16" height="10" rx="1" fill="#1E1E2E" />
                    <rect x="4" y="5" width="16" height="10" rx="1" fill="url(#screenGrad)" />
                    <line x1="8" y1="19" x2="16" y2="19" stroke="#9CA3AF" strokeWidth="1.2" />
                    <line x1="12" y1="19" x2="12" y2="21" stroke="#9CA3AF" strokeWidth="1.2" />
                    <path d="M6 21h12" stroke="#9CA3AF" strokeWidth="1.2" strokeLinecap="round" />
                    <defs>
                        <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.3" />
                            <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="#1E40AF" stopOpacity="0.3" />
                        </linearGradient>
                    </defs>
                </svg>
                <style>{`
          .hover ~ div svg rect:nth-child(3) { fill: #7C3AED !important; opacity: 0.6 !important; }
        `}</style>
            </div>

            {/* Click ripple */}
            <div
                ref={rippleRef}
                className="fixed pointer-events-none z-[99998] w-10 h-10 rounded-full border border-[#7C3AED]/40"
                style={{ transition: 'transform 0.6s ease-out, opacity 0.6s ease-out', opacity: 0 }}
            />
        </>
    );
}