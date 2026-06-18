import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function UrgencyBanner() {
    const [visible, setVisible] = useState(!sessionStorage.getItem('btnexus_banner_closed'));

    const handleClose = () => {
        setVisible(false);
        sessionStorage.setItem('btnexus_banner_closed', '1');
    };

    if (!visible) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 36, opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="relative w-full overflow-hidden"
                style={{
                    background: 'linear-gradient(90deg, #6B21A8, #7C3AED, #1E40AF, #6B21A8)',
                    backgroundSize: '300% 100%',
                    animation: 'aurora 8s ease infinite',
                }}
            >
                <div className="absolute inset-0 flex items-center">
                    <div
                        className="flex items-center gap-8 whitespace-nowrap"
                        style={{
                            animation: 'scrollText 20s linear infinite',
                        }}
                    >
                        <span className="text-[13px] text-white/90 font-medium tracking-wide mx-4">
                            🔥 Vagas limitadas para novos clientes — Garanta a sua agora! Entre em contato pelo WhatsApp
                        </span>
                        <span className="text-[13px] text-white/60 mx-4">•</span>
                        <span className="text-[13px] text-white/90 font-medium tracking-wide mx-4">
                            🚀 Sites, Chatbots, Vídeos e Marketing Digital de alto nível
                        </span>
                        <span className="text-[13px] text-white/60 mx-4">•</span>
                        <span className="text-[13px] text-white/90 font-medium tracking-wide mx-4">
                            🔥 Vagas limitadas para novos clientes — Garanta a sua agora! Entre em contato pelo WhatsApp
                        </span>
                        <span className="text-[13px] text-white/60 mx-4">•</span>
                        <span className="text-[13px] text-white/90 font-medium tracking-wide mx-4">
                            🚀 Sites, Chatbots, Vídeos e Marketing Digital de alto nível
                        </span>
                    </div>
                </div>

                <button
                    onClick={handleClose}
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M1 1l8 8M9 1l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </button>

                <style>{`
          @keyframes scrollText {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
            </motion.div>
        </AnimatePresence>
    );
}