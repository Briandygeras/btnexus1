import React, { useEffect, useRef, useState } from 'react';

export default function LoadingScreen({ onComplete }) {
    const canvasRef = useRef(null);
    const [progress, setProgress] = useState(0);
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        // Show only once per session
        if (sessionStorage.getItem('btnexus_loaded')) {
            onComplete();
            return;
        }

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animId;
        let startTime = Date.now();
        const duration = 3000;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        // Particles that will form the logo
        const logoText = 'BT NEXUS';
        const particles = [];
        const particleCount = 120;

        // Pre-render text to get pixel data
        const tempCanvas = document.createElement('canvas');
        const tempCtx = tempCanvas.getContext('2d');
        tempCanvas.width = 500;
        tempCanvas.height = 120;
        tempCtx.font = 'bold 64px "Space Grotesk", sans-serif';
        tempCtx.fillStyle = 'white';
        tempCtx.textAlign = 'center';
        tempCtx.textBaseline = 'middle';
        tempCtx.fillText(logoText, 250, 60);
        const imageData = tempCtx.getImageData(0, 0, 500, 120);
        const pixelPositions = [];

        for (let y = 0; y < 120; y += 3) {
            for (let x = 0; x < 500; x += 3) {
                const i = (y * 500 + x) * 4;
                if (imageData.data[i + 3] > 100) {
                    pixelPositions.push({
                        targetX: x - 250,
                        targetY: y - 60,
                    });
                }
            }
        }

        // Select random positions for particles
        const selected = [];
        const step = Math.max(1, Math.floor(pixelPositions.length / particleCount));
        for (let i = 0; i < pixelPositions.length; i += step) {
            if (selected.length < particleCount) {
                selected.push(pixelPositions[i]);
            }
        }

        selected.forEach((pos) => {
            const angle = Math.random() * Math.PI * 2;
            const dist = 300 + Math.random() * 400;
            particles.push({
                x: Math.cos(angle) * dist,
                y: Math.sin(angle) * dist,
                targetX: pos.targetX,
                targetY: pos.targetY,
                size: 2 + Math.random() * 2,
                color: Math.random() > 0.3 ? '#7C3AED' : '#C4B5FD',
                delay: Math.random() * 1.2,
            });
        });

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const rawProgress = Math.min(elapsed / duration, 1);
            // Ease out
            const eased = 1 - Math.pow(1 - rawProgress, 3);
            setProgress(Math.floor(eased * 100));

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const cx = canvas.width / 2;
            const cy = canvas.height / 2;

            // Background ambient glow
            const bgGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 300);
            bgGlow.addColorStop(0, 'rgba(124,58,237,0.08)');
            bgGlow.addColorStop(1, 'transparent');
            ctx.fillStyle = bgGlow;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            particles.forEach((p) => {
                const progress = Math.max(0, Math.min(1, ((elapsed / 1000) - p.delay) / 1.5));
                p.x += (p.targetX - p.x) * 0.06;
                p.y += (p.targetY - p.y) * 0.06;

                const alpha = progress * (0.4 + Math.random() * 0.6);

                ctx.beginPath();
                ctx.arc(cx + p.x, cy + p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = alpha;
                ctx.fill();

                // Glow
                ctx.beginPath();
                ctx.arc(cx + p.x, cy + p.y, p.size * 2.5, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = alpha * 0.25;
                ctx.fill();
            });

            ctx.globalAlpha = 1;

            if (elapsed >= duration + 500) {
                // Explode outward
                particles.forEach((p) => {
                    p.x += (p.x / Math.abs(p.x || 1)) * 8;
                    p.y += (p.y / Math.abs(p.y || 1)) * 8;
                });
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                particles.forEach((p) => {
                    ctx.beginPath();
                    ctx.arc(cx + p.x, cy + p.y, p.size, 0, Math.PI * 2);
                    ctx.fillStyle = p.color;
                    ctx.globalAlpha = 0.3;
                    ctx.fill();
                });
                ctx.globalAlpha = 1;

                if (elapsed >= duration + 1200) {
                    setFadeOut(true);
                    setTimeout(() => {
                        sessionStorage.setItem('btnexus_loaded', '1');
                        onComplete();
                    }, 600);
                    cancelAnimationFrame(animId);
                    return;
                }
            }

            animId = requestAnimationFrame(animate);
        };

        animId = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resize);
        };
    }, [onComplete]);

    return (
        <div
            className={`fixed inset-0 z-[100000] bg-[#0A0A0F] flex flex-col items-center justify-center transition-opacity duration-600 ${fadeOut ? 'opacity-0' : 'opacity-100'
                }`}
        >
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

            <div className="relative z-10 flex flex-col items-center gap-8">
                {/* Progress bar */}
                <div className="w-64 h-[2px] bg-white/5 rounded-full overflow-hidden mt-6">
                    <div
                        className="h-full rounded-full transition-all duration-100 ease-out"
                        style={{
                            width: `${progress}%`,
                            background: 'linear-gradient(90deg, #7C3AED, #C4B5FD, #1E40AF)',
                            boxShadow: '0 0 10px rgba(124,58,237,0.6)',
                        }}
                    />
                </div>

                <p className="text-xs text-[#9CA3AF] tracking-widest uppercase">
                    Carregando experiência...
                </p>
            </div>
        </div>
    );
}