import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Bot, Video, TrendingUp, FolderOpen, Activity, Calculator, X, ShoppingCart } from 'lucide-react';
import TiltCard from './TiltCard';

const services = [
    { id: 'site_basico', name: 'Site Básico (1 página)', price: 597, icon: Monitor, cat: 'sites' },
    { id: 'site_moderno', name: 'Site Moderno (6 páginas + animações)', price: 1197, icon: Monitor, cat: 'sites' },
    { id: 'site_futuristico', name: 'Site Futurístico (3D)', price: 1997, icon: Monitor, cat: 'sites' },
    { id: 'edicao_video', name: 'Edição de Vídeos (4 vídeos/mês)', price: 497, recurring: true, icon: Video, cat: 'video' },
    { id: 'monitoramento', name: 'Monitoramento de Contas', price: 297, recurring: true, icon: Activity, cat: 'gestao' },
    { id: 'chatbot', name: 'Chatbot com IA', price: 997, icon: Bot, cat: 'automacao' },
    { id: 'marketing', name: 'Marketing Digital', price: 897, recurring: true, icon: TrendingUp, cat: 'marketing' },
    { id: 'portfolio', name: 'Portfólio/Cardápio Digital', price: 697, icon: FolderOpen, cat: 'sites' },
];

const plans = [
    {
        name: 'Prata',
        services: ['site_basico', 'edicao_video'],
        discount: 0,
        color: 'from-[#9CA3AF] to-[#6B7280]',
    },
    {
        name: 'Ouro',
        services: ['site_moderno', 'marketing', 'edicao_video', 'monitoramento'],
        discount: 15,
        color: 'from-[#7C3AED] to-[#6B21A8]',
        popular: true,
    },
    {
        name: 'Diamante',
        services: ['site_futuristico', 'marketing', 'edicao_video', 'monitoramento', 'chatbot'],
        discount: 20,
        color: 'from-[#1E40AF] to-[#1E3A5F]',
    },
];

export default function CalculatorSection() {
    const [selected, setSelected] = useState([]);
    const [open, setOpen] = useState(false);
    const [showPackages, setShowPackages] = useState(false);

    const toggle = (id) => {
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
        );
    };

    const subtotal = selected.reduce((sum, id) => {
        const s = services.find((svc) => svc.id === id);
        return sum + (s ? s.price : 0);
    }, 0);

    const recurring = selected.reduce((sum, id) => {
        const s = services.find((svc) => svc.id === id);
        return sum + (s && s.recurring ? s.price : 0);
    }, 0);

    const oneTime = subtotal - recurring;

    const applyPlan = (planName) => {
        const plan = plans.find((p) => p.name === planName);
        if (plan) setSelected(plan.services);
        setShowPackages(false);
    };

    return (
        <>
            {/* Floating CTA button */}
            <motion.button
                onClick={() => setOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="fixed bottom-6 left-6 z-40 flex items-center gap-3 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6B21A8] text-white text-sm font-semibold shadow-[0_0_30px_rgba(124,58,237,0.4)] hover:shadow-[0_0_50px_rgba(124,58,237,0.6)] transition-shadow"
            >
                <Calculator className="w-5 h-5" />
                <span className="hidden sm:inline">Simular Orçamento</span>
            </motion.button>

            {/* Modal */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
                        onClick={() => setOpen(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ duration: 0.3 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-strong rounded-3xl p-6 sm:p-8 border-[#7C3AED]/20"
                        >
                            {/* Close */}
                            <button
                                onClick={() => setOpen(false)}
                                className="absolute top-4 right-4 w-8 h-8 rounded-full glass flex items-center justify-center text-[#9CA3AF] hover:text-white hover:border-[#7C3AED]/40 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>

                            <div className="text-center mb-8">
                                <div className="w-14 h-14 rounded-2xl bg-[#7C3AED]/10 flex items-center justify-center mx-auto mb-4">
                                    <Calculator className="w-7 h-7 text-[#C4B5FD]" />
                                </div>
                                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
                                    Simulador de <span className="text-gradient-animated">Orçamento</span>
                                </h2>
                                <p className="text-sm text-[#9CA3AF]">Selecione os serviços e veja a estimativa</p>
                            </div>

                            {/* Quick packages */}
                            <div className="mb-6">
                                <button
                                    onClick={() => setShowPackages(!showPackages)}
                                    className="flex items-center gap-2 text-sm text-[#C4B5FD] hover:text-white transition-colors mb-3"
                                >
                                    <ShoppingCart className="w-4 h-4" />
                                    {showPackages ? 'Ocultar pacotes prontos' : 'Ver pacotes prontos'}
                                </button>

                                <AnimatePresence>
                                    {showPackages && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="grid grid-cols-3 gap-3 mb-4">
                                                {plans.map((plan) => (
                                                    <button
                                                        key={plan.name}
                                                        onClick={() => applyPlan(plan.name)}
                                                        className={`relative p-3 rounded-xl glass text-center hover:border-[#7C3AED]/40 transition-all duration-300 ${plan.popular ? 'border-[#7C3AED]/30' : ''
                                                            }`}
                                                    >
                                                        {plan.popular && (
                                                            <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#7C3AED] text-[9px] font-bold text-white">
                                                                POPULAR
                                                            </span>
                                                        )}
                                                        <span className={`text-sm font-display font-bold bg-clip-text text-transparent bg-gradient-to-r ${plan.color}`}>
                                                            Plano {plan.name}
                                                        </span>
                                                        <p className="text-[10px] text-[#9CA3AF] mt-1">
                                                            {plan.discount > 0 ? `${plan.discount}% de desconto` : 'Pacote base'}
                                                        </p>
                                                    </button>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Services grid */}
                            <div className="grid sm:grid-cols-2 gap-3 mb-8">
                                {services.map((svc) => {
                                    const isSelected = selected.includes(svc.id);
                                    return (
                                        <button
                                            key={svc.id}
                                            onClick={() => toggle(svc.id)}
                                            className={`flex items-start gap-3 p-4 rounded-xl text-left transition-all duration-300 ${isSelected
                                                    ? 'glass-strong border-[#7C3AED]/40 bg-[#7C3AED]/10 shadow-[0_0_15px_rgba(124,58,237,0.15)]'
                                                    : 'glass border-transparent hover:border-white/10'
                                                }`}
                                        >
                                            <div
                                                className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${isSelected ? 'bg-[#7C3AED]/20' : 'bg-white/5'
                                                    }`}
                                            >
                                                <svc.icon
                                                    className={`w-4 h-4 ${isSelected ? 'text-[#C4B5FD]' : 'text-[#9CA3AF]'}`}
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className={`text-sm font-medium truncate ${isSelected ? 'text-white' : 'text-[#E5E7EB]'}`}>
                                                    {svc.name}
                                                </p>
                                                <p className={`text-xs mt-0.5 ${isSelected ? 'text-[#C4B5FD]' : 'text-[#9CA3AF]'}`}>
                                                    {svc.recurring ? 'R$' : 'R$'} {svc.price}
                                                    {svc.recurring ? '/mês' : ' (único)'}
                                                </p>
                                            </div>
                                            <div
                                                className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-1 flex items-center justify-center transition-all ${isSelected
                                                        ? 'border-[#7C3AED] bg-[#7C3AED]'
                                                        : 'border-white/20'
                                                    }`}
                                            >
                                                {isSelected && (
                                                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                                        <path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                )}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Summary */}
                            {selected.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="glass-strong rounded-2xl p-5 border-[#7C3AED]/20"
                                >
                                    <h4 className="text-sm font-display font-bold text-white mb-4">Resumo do Orçamento</h4>
                                    <div className="space-y-2 mb-4">
                                        {selected.map((id) => {
                                            const svc = services.find((s) => s.id === id);
                                            return (
                                                <div key={id} className="flex justify-between text-sm">
                                                    <span className="text-[#9CA3AF] truncate mr-2">{svc?.name}</span>
                                                    <span className="text-white font-medium whitespace-nowrap">
                                                        R$ {svc?.price}{svc?.recurring ? '/mês' : ''}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <div className="border-t border-white/10 pt-3 space-y-1">
                                        {oneTime > 0 && (
                                            <div className="flex justify-between text-sm">
                                                <span className="text-[#9CA3AF]">Pagamento único</span>
                                                <span className="text-white font-medium">R$ {oneTime}</span>
                                            </div>
                                        )}
                                        {recurring > 0 && (
                                            <div className="flex justify-between text-sm">
                                                <span className="text-[#9CA3AF]">Mensalidade</span>
                                                <span className="text-white font-medium">R$ {recurring}/mês</span>
                                            </div>
                                        )}
                                        <div className="flex justify-between text-base pt-2">
                                            <span className="text-white font-display font-bold">Total estimado</span>
                                            <span className="text-[#C4B5FD] font-display font-bold">
                                                {oneTime > 0 && recurring > 0
                                                    ? `R$ ${oneTime} + R$ ${recurring}/mês`
                                                    : recurring > 0
                                                        ? `R$ ${recurring}/mês`
                                                        : `R$ ${subtotal}`}
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {/* CTA */}
                            {selected.length > 0 && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 text-center">
                                    <p className="text-xs text-[#9CA3AF] mb-3">Gostou? Fale com a gente para fechar o projeto.</p>
                                    <a
                                        href="#contato"
                                        onClick={() => setOpen(false)}
                                        className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6B21A8] hover:from-[#8B5CF6] hover:to-[#7C3AED] transition-all duration-300 glow-purple hover:glow-purple-strong"
                                    >
                                        Solicitar Orçamento
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </a>
                                </motion.div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}