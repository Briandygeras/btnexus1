import React, { useState, useEffect, useRef } from 'react';

export default function TypewriterText({ text, className = '', delay = 0 }) {
    const [displayText, setDisplayText] = useState('');
    const [done, setDone] = useState(false);
    const [showCursor, setShowCursor] = useState(false);
    const indexRef = useRef(0);
    const hasRun = useRef(false);

    useEffect(() => {
        if (hasRun.current) return;
        hasRun.current = true;

        const startTimer = setTimeout(() => {
            setShowCursor(true);
            const interval = setInterval(() => {
                indexRef.current += 1;
                if (indexRef.current > text.length) {
                    clearInterval(interval);
                    setDisplayText(text);
                    setDone(true);
                    setShowCursor(false);
                } else {
                    setDisplayText(text.slice(0, indexRef.current));
                }
            }, 80);

            return () => clearInterval(interval);
        }, delay);

        return () => clearTimeout(startTimer);
    }, [text, delay]);

    return (
        <span className={className}>
            {displayText}
            {showCursor && (
                <span
                    className="inline-block w-[3px] h-[1em] bg-[#7C3AED] align-middle ml-1 rounded-sm"
                    style={{ animation: 'blink 0.7s step-end infinite' }}
                />
            )}
            <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
        </span>
    );
}