import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Car, Droplets, Zap, ParkingSquare, Calendar, Search, Sun, Moon,
    Bell, ChevronDown, Activity
} from 'lucide-react';
import { DATASET_LABELS } from '../constants';

const TAB_CONFIG = [
    { id: 'date', label: 'Date', icon: Calendar, color: '#94a3b8' },
    { id: 'traffic', label: 'Traffic', icon: Car, color: '#3b82f6' },
    { id: 'water', label: 'Water', icon: Droplets, color: '#06b6d4' },
    { id: 'power', label: 'Power Consumption', icon: Zap, color: '#f59e0b' },
    { id: 'parking', label: 'Parking', icon: ParkingSquare, color: '#8b5cf6' },
];

export default function TopNavbar({ activeTab, onTabChange, theme, onThemeToggle }) {
    const [time, setTime] = useState(new Date());
    const [searchQuery, setSearchQuery] = useState('');
    const [showNotif, setShowNotif] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (d) =>
        d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const formatDate = (d) =>
        d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

    return (
        <header className="fixed top-0 left-0 right-0 z-50 h-[60px] flex items-center px-4 gap-4"
            style={{
                background: 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid var(--border-color)',
            }}>

            {/* Logo */}
            <div className="flex items-center gap-2.5 min-w-[220px]">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #06b6d4, #3b82f6)' }}>
                    <Activity size={16} color="white" />
                </div>
                <div>
                    <div className="text-xs font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>SmartCity</div>
                    <div className="text-[10px] leading-tight" style={{ color: 'var(--text-secondary)' }}>Resource Monitor</div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="flex items-center gap-1 flex-1 justify-center">
                {TAB_CONFIG.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => onTabChange(tab.id)}
                            style={{ position: 'relative' }}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 rounded-lg"
                                    style={{ background: `${tab.color}18`, border: `1px solid ${tab.color}40` }}
                                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                />
                            )}
                            <Icon size={13} color={isActive ? tab.color : '#64748b'} />
                            <span style={{ color: isActive ? tab.color : '#64748b', position: 'relative' }}>
                                {tab.label}
                            </span>
                        </button>
                    );
                })}
            </nav>

            {/* Right section */}
            <div className="flex items-center gap-3 min-w-[260px] justify-end">
                {/* Date/Time */}
                <div className="text-right hidden lg:block">
                    <div className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{formatTime(time)}</div>
                    <div className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{formatDate(time)}</div>
                </div>

                {/* Search */}
                <div className="relative hidden md:block">
                    <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
                    <input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search areas..."
                        className="text-xs pl-7 pr-3 py-1.5 rounded-lg outline-none w-36 transition-all"
                        style={{
                            background: 'var(--bg-secondary)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-primary)',
                        }}
                    />
                </div>

                {/* Theme toggle */}
                <button
                    onClick={onThemeToggle}
                    className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:bg-black/5"
                    style={{ border: '1px solid var(--border-color)' }}
                >
                    {theme === 'dark' ? <Sun size={13} color="#f59e0b" /> : <Moon size={13} color="var(--text-secondary)" />}
                </button>

                {/* Notifications */}
                <div className="relative">
                    <button
                        onClick={() => setShowNotif(!showNotif)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:bg-black/5 relative"
                        style={{ border: '1px solid var(--border-color)' }}
                    >
                        <Bell size={13} color="var(--text-secondary)" />
                        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-red-500 border border-white" />
                    </button>
                    <AnimatePresence>
                        {showNotif && (
                            <motion.div
                                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                                transition={{ duration: 0.15 }}
                                className="absolute right-0 top-9 w-72 rounded-xl p-3 z-50"
                                style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                            >
                                <div className="text-xs font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Alerts</div>
                                {[
                                    { text: 'Traffic critical in T Nagar', color: '#ef4444', time: '2m ago' },
                                    { text: 'Water high in Anna Nagar', color: '#f97316', time: '15m ago' },
                                    { text: 'Power grid load surge in Guindy', color: '#f59e0b', time: '1h ago' },
                                ].map((n, i) => (
                                    <div key={i} className="flex items-start gap-2 py-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0" style={{ background: n.color }} />
                                        <div className="flex-1 text-[11px]" style={{ color: 'var(--text-secondary)' }}>{n.text}</div>
                                        <span className="text-[10px]" style={{ color: '#94a3b8' }}>{n.time}</span>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Avatar */}
                <div className="flex items-center gap-2 px-2 py-1 rounded-lg cursor-pointer hover:bg-black/5 transition-all">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                        style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
                        A
                    </div>
                    <div className="hidden lg:block">
                        <div className="text-[10px] font-semibold leading-tight" style={{ color: 'var(--text-primary)' }}>Admin</div>
                        <div className="text-[9px] leading-tight" style={{ color: 'var(--text-secondary)' }}>City Operator</div>
                    </div>
                    <ChevronDown size={10} color="var(--text-secondary)" />
                </div>
            </div>
        </header>
    );
}
