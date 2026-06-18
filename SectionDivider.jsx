import React from 'react';

export default function SectionDivider() {
    return (
        <div className="relative h-px w-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#7C3AED]/40 to-transparent" />
            <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C4B5FD]/60 to-transparent"
                style={{
                    animation: 'borderGlow 3s ease infinite',
                    backgroundSize: '200% 100%',
                }}
            />
        </div>
    );
}