import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Planos', href: '#planos' },
    { label: 'Portfólio', href: '#portfolio' },
    { label: 'Contato', href: '#contato' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? 'bg-[#0A0A0F]/70 backdrop-blur-2xl border-b border-white/[0.06] shadow-lg shadow-purple-900/5'
                : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <a href="#inicio" className="flex items-center gap-2 group">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#1E40AF] flex items-center justify-center">
                            <span className="text-white font-display font-bold text-sm">BT</span>
                        </div>
                        <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-[#C4B5FD] transition-colors">
                            NEXUS
                        </span>
                    </a>

                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="px-4 py-2 text-sm font-medium text-[#9CA3AF] hover:text-white transition-colors relative group"
                            >
                                {link.label}
                                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-[#7C3AED] to-[#1E40AF] group-hover:w-3/4 transition-all duration-300" />
                            </a>
                        ))}
                    </div>

                    <div className="hidden md:block">
                        <a
                            href="#contato"
                            className="relative px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6B21A8] hover:from-[#8B5CF6] hover:to-[#7C3AED] transition-all duration-300 glow-purple hover:glow-purple-strong"
                        >
                            Fale Conosco
                        </a>
                    </div>

                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden text-white p-2"
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[#0A0A0F]/95 backdrop-blur-2xl border-t border-white/[0.06]"
                    >
                        <div className="px-4 py-6 space-y-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block px-4 py-3 text-[#9CA3AF] hover:text-white hover:bg-white/5 rounded-lg transition-all"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <a
                                href="#contato"
                                onClick={() => setMobileOpen(false)}
                                className="block mt-4 text-center px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6B21A8]"
                            >
                                Fale Conosco
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}