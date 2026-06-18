import React, { useRef, useEffect } from 'react';

export default function FloatingSphere() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationId;
        let time = 0;
        let mouseX = 0.5;
        let mouseY = 0.5;

        const size = 300;
        canvas.width = size;
        canvas.height = size;

        const handleMouse = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouseX = (e.clientX - rect.left) / rect.width;
            mouseY = (e.clientY - rect.top) / rect.height;
        };
        window.addEventListener('mousemove', handleMouse);

        const animate = () => {
            time += 0.008;
            ctx.clearRect(0, 0, size, size);

            const cx = size / 2;
            const cy = size / 2;
            const r = size * 0.35;

            // Outer glow
            const glow = ctx.createRadialGradient(cx, cy, r * 0.8, cx, cy, r * 1.8);
            glow.addColorStop(0, 'rgba(124, 58, 237, 0.15)');
            glow.addColorStop(0.5, 'rgba(30, 64, 175, 0.05)');
            glow.addColorStop(1, 'transparent');
            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, size, size);

            // Sphere body
            const grad = ctx.createRadialGradient(
                cx - r * 0.3 + mouseX * r * 0.3,
                cy - r * 0.3 + mouseY * r * 0.3,
                r * 0.1,
                cx,
                cy,
                r
            );
            grad.addColorStop(0, '#C4B5FD');
            grad.addColorStop(0.3, '#7C3AED');
            grad.addColorStop(0.6, '#6B21A8');
            grad.addColorStop(0.85, '#1E3A5F');
            grad.addColorStop(1, '#0A0A2E');

            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fillStyle = grad;
            ctx.fill();

            // Grid lines on sphere
            ctx.strokeStyle = 'rgba(196, 181, 253, 0.15)';
            ctx.lineWidth = 0.5;
            for (let i = 0; i < 8; i++) {
                const angle = (i / 8) * Math.PI + time;
                ctx.beginPath();
                ctx.ellipse(
                    cx, cy,
                    r * Math.abs(Math.cos(angle)),
                    r,
                    0, 0, Math.PI * 2
                );
                ctx.stroke();
            }
            for (let i = 1; i < 6; i++) {
                const yOff = (i / 6 - 0.5) * 2 * r;
                const ringR = Math.sqrt(r * r - yOff * yOff);
                if (ringR > 0) {
                    ctx.beginPath();
                    ctx.ellipse(cx, cy + yOff, ringR, ringR * 0.3, 0, 0, Math.PI * 2);
                    ctx.stroke();
                }
            }

            // Specular highlight
            const spec = ctx.createRadialGradient(
                cx - r * 0.25, cy - r * 0.25, 0,
                cx - r * 0.25, cy - r * 0.25, r * 0.5
            );
            spec.addColorStop(0, 'rgba(255, 255, 255, 0.25)');
            spec.addColorStop(1, 'transparent');
            ctx.fillStyle = spec;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fill();

            animationId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('mousemove', handleMouse);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="w-[250px] h-[250px] md:w-[350px] md:h-[350px]"
            style={{ animation: 'float 6s ease-in-out infinite' }}
        />
    );
}