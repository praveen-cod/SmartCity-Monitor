import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function StatCard({ icon: Icon, label, value, sub, color, trend, delay = 0 }) {
    const TrendIcon = trend > 0 ? TrendingUp : trend < 0 ? TrendingDown : Minus;
    const trendColor = trend > 0 ? '#f97316' : trend < 0 ? '#10b981' : '#64748b';

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay, ease: 'easeOut' }}
            className="rounded-2xl p-4 flex flex-col gap-3 cursor-default group hover:-translate-y-1 transition-transform duration-200"
            style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
            }}
        >
            <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                    <Icon size={17} color={color} />
                </div>
                {trend !== undefined && (
                    <div className="flex items-center gap-1">
                        <TrendIcon size={11} color={trendColor} />
                        <span className="text-[10px] font-medium" style={{ color: trendColor }}>
                            {Math.abs(trend)}%
                        </span>
                    </div>
                )}
            </div>

            <div>
                <div className="text-2xl font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>{value ?? '—'}</div>
                <div className="text-xs font-medium mt-0.5" style={{ color: 'var(--text-secondary)' }}>{label}</div>
                {sub && <div className="text-[10px] mt-1" style={{ color: '#64748b' }}>{sub}</div>}
            </div>

            {/* Bottom accent bar */}
            <div className="h-0.5 rounded-full mt-auto" style={{ background: `${color}30` }}>
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '60%' }}
                    transition={{ duration: 0.8, delay: delay + 0.3 }}
                    className="h-full rounded-full"
                    style={{ background: color }}
                />
            </div>
        </motion.div>
    );
}
