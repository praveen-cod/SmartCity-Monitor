import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, BarChart3, BotMessageSquare, Settings, ChevronRight } from 'lucide-react';

const ITEMS = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, color: '#3b82f6' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, color: '#10b981' },
    { id: 'chatbot', label: 'AI Chat Bot', icon: BotMessageSquare, color: '#8b5cf6' },
];

export default function LeftSidebar({ activePage, onPageChange }) {
    return (
        <aside className="fixed left-0 top-[60px] bottom-0 w-[60px] flex flex-col items-center py-4 gap-2 z-40"
            style={{
                background: 'var(--bg-sidebar)',
                borderRight: '1px solid var(--border-color)',
            }}>

            {/* Nav items */}
            <div className="flex flex-col gap-1.5 flex-1">
                {ITEMS.map(({ id, label, icon: Icon, color }) => {
                    const isActive = activePage === id;
                    return (
                        <div key={id} className="relative group">
                            <button
                                onClick={() => onPageChange(id)}
                                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 relative overflow-hidden"
                                style={{
                                    background: isActive ? `${color}15` : 'transparent',
                                    border: isActive ? `1px solid ${color}30` : '1px solid transparent',
                                }}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activePageBg"
                                        className="absolute inset-0 rounded-xl"
                                        style={{ background: `${color}10` }}
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <Icon size={17} color={isActive ? color : 'var(--text-secondary)'} style={{ position: 'relative' }} />
                                {isActive && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r"
                                        style={{ background: color, left: '-1px' }} />
                                )}
                            </button>

                            {/* Tooltip */}
                            <div className="absolute left-12 top-1/2 -translate-y-1/2 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50"
                                style={{
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border-color)',
                                    color: 'var(--text-primary)',
                                    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                                }}>
                                {label}
                                <div className="absolute right-full top-1/2 -translate-y-1/2 border-y-[4px] border-r-[4px] border-transparent"
                                    style={{ borderRightColor: 'var(--bg-card)' }} />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Bottom settings */}
            <div className="relative group">
                <button className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:bg-black/5"
                    style={{ border: '1px solid transparent' }}>
                    <Settings size={17} color="var(--text-secondary)" />
                </button>
                <div className="absolute left-12 top-1/2 -translate-y-1/2 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50"
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
                    Settings
                    <div className="absolute right-full top-1/2 -translate-y-1/2 border-y-[4px] border-r-[4px] border-transparent"
                        style={{ borderRightColor: 'var(--bg-card)' }} />
                </div>
            </div>
        </aside>
    );
}
