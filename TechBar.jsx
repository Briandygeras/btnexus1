import React, { useRef, useEffect } from 'react';

const row1Techs = [
    { name: 'WhatsApp', color: '#25D366', icon: 'W' },
    { name: 'Instagram', color: '#E4405F', icon: 'I' },
    { name: 'Claude IA', color: '#D97706', icon: 'C' },
    { name: 'ChatGPT', color: '#74AA9C', icon: 'G' },
    { name: 'Gemini', color: '#4285F4', icon: 'G' },
    { name: 'Canva', color: '#00C4CC', icon: 'C' },
    { name: 'CapCut', color: '#000000', icon: 'C', border: true },
];

const row2Techs = [
    { name: 'Enter Pro', color: '#7C3AED', icon: 'EP' },
    { name: 'Base44', color: '#6B21A8', icon: 'B4' },
    { name: 'Lovable', color: '#EC4899', icon: 'LV' },
    { name: 'Emergent', color: '#1E40AF', icon: 'EM' },
    { name: 'GitHub', color: '#FFFFFF', icon: 'GH' },
    { name: 'Vercel', color: '#FFFFFF', icon: 'V' },
    { name: 'Anti Gravity', color: '#7C3AED', icon: 'AG' },
];

function TechItem({ tech }) {
    return (
        <div className="inline-flex flex-col items-center gap-2 mx-7 flex-shrink-0 group cursor-pointer">
            <div
                className="w-11 h-11 rounded-xl glass flex items-center justify-center group-hover:border-[#7C3AED]/50 group-hover:bg-[#7C3AED]/15 transition-all duration-300 relative overflow-hidden"
                style={tech.border ? { border: '1px solid rgba(255,255,255,0.15)' } : {}}
            >
                <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
                    style={{
                        background: `radial-gradient(circle at center, ${tech.color}22 0%, transparent 70%)`,
                    }}
                />
                <span
                    className="relative z-10 text-xs font-display font-bold transition-all duration-300 group-hover:scale-110"
                    style={{
                        color: tech.color,
                        textShadow: `0 0 8px ${tech.color}44`,
                    }}
                >
                    {tech.icon}
                </span>
            </div>
            <span className="text-[10px] text-[#9CA3AF] group-hover:text-white transition-colors duration-300 tracking-wide">
                {tech.name}
            </span>
        </div>
    );
}

export default function TechBar() {
    const track1Ref = useRef(null);
    const track2Ref = useRef(null);
    const anim1Ref = useRef(null);
    const anim2Ref = useRef(null);
    const pos1Ref = useRef(0);
    const pos2Ref = useRef(0);
    const paused1Ref = useRef(false);
    const paused2Ref = useRef(false);

    useEffect(() => {
        const track1 = track1Ref.current;
        const track2 = track2Ref.current;
        if (!track1 || !track2) return;

        let lastTime = 0;

        const animate = (timestamp) => {
            if (!lastTime) lastTime = timestamp;
            const delta = timestamp - lastTime;
            lastTime = timestamp;

            const speedFactor = delta / 16;

            if (!paused1Ref.current) {
                pos1Ref.current -= 0.45 * speedFactor;
                const w1 = track1.scrollWidth / 2;
                if (Math.abs(pos1Ref.current) >= w1) pos1Ref.current = 0;
                track1.style.transform = `translateX(${pos1Ref.current}px)`;
            }

            if (!paused2Ref.current) {
                pos2Ref.current += 0.45 * speedFactor;
                const w2 = track2.scrollWidth / 2;
                if (pos2Ref.current >= w2) pos2Ref.current = 0;
                track2.style.transform = `translateX(${pos2Ref.current}px)`;
            }

            anim1Ref.current = requestAnimationFrame(animate);
        };

        anim1Ref.current = requestAnimationFrame(animate);

        return () => {
            if (anim1Ref.current) cancelAnimationFrame(anim1Ref.current);
        };
    }, []);

    return (
        <div className="relative py-10 border-y border-[#7C3AED]/10 overflow-hidden bg-[#0A0A0F]">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7C3AED]/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1E40AF]/30 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-7">
                <div className="flex items-center gap-4">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#7C3AED]/20" />
                    <span className="text-[10px] font-semibold text-[#9CA3AF] tracking-[0.2em] uppercase whitespace-nowrap">
                        Tecnologias que utilizamos
                    </span>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#7C3AED]/20" />
                </div>
            </div>

            {/* Row 1 - scrolls LEFT */}
            <div
                className="relative overflow-hidden mb-4"
                onMouseEnter={() => (paused1Ref.current = true)}
                onMouseLeave={() => (paused1Ref.current = false)}
            >
                <div className="absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-[#0A0A0F] to-transparent pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-[#0A0A0F] to-transparent pointer-events-none" />
                <div ref={track1Ref} className="flex px-8" style={{ whiteSpace: 'nowrap', willChange: 'transform' }}>
                    {[...row1Techs, ...row1Techs].map((tech, i) => (
                        <TechItem key={`r1-${tech.name}-${i}`} tech={tech} />
                    ))}
                </div>
            </div>

            {/* Row 2 - scrolls RIGHT */}
            <div
                className="relative overflow-hidden"
                onMouseEnter={() => (paused2Ref.current = true)}
                onMouseLeave={() => (paused2Ref.current = false)}
            >
                <div className="absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-[#0A0A0F] to-transparent pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-[#0A0A0F] to-transparent pointer-events-none" />
                <div ref={track2Ref} className="flex px-8" style={{ whiteSpace: 'nowrap', willChange: 'transform' }}>
                    {[...row2Techs, ...row2Techs].map((tech, i) => (
                        <TechItem key={`r2-${tech.name}-${i}`} tech={tech} />
                    ))}
                </div>
            </div>
        </div>
    );
}