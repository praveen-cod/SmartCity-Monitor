import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, TrendingUp, BarChart2, MapPin, ArrowRight, Zap, CheckCircle, XCircle } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { getProblemExplanation, getRecommendation } from '../utils/dataUtils';
import { DATASET_LABELS, DATASET_COLORS } from '../constants';

export default function InsightSidebar({ selectedArea, activeDataset, onViewAnalytics }) {
    const area = selectedArea;
    const color = DATASET_COLORS[activeDataset] || '#3b82f6';
    const pct = area ? Math.round(area.utilization_percent || 0) : 0;

    return (
        <aside className="fixed right-0 top-[60px] bottom-0 w-64 flex flex-col z-40"
            style={{
                background: 'var(--bg-sidebar)',
                borderLeft: '1px solid var(--border-color)',
            }}>

            <div className="flex flex-col h-full overflow-y-auto p-3 gap-3">
                {/* Header */}
                <div className="flex items-center gap-2 pb-2" style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: `${color}15` }}>
                        <AlertTriangle size={12} color={color} />
                    </div>
                    <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>Insight Panel</span>
                </div>

                <AnimatePresence mode="wait">
                    {area ? (
                        <motion.div
                            key={area.area + area.date}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.25 }}
                            className="flex flex-col gap-3"
                        >
                            {/* Area title & badge */}
                            <div>
                                <div className="flex items-start justify-between gap-1 mb-1.5">
                                    <h3 className="text-sm font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>{area.area}</h3>
                                    <StatusBadge status={area.status} size="xs" />
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <MapPin size={10} color="var(--text-secondary)" />
                                    <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                                        {DATASET_LABELS[area.datasetType]} • {area.date}
                                    </span>
                                </div>
                            </div>

                            {/* Utilization gauge */}
                            <div className="rounded-xl p-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>Utilization</span>
                                    <span className="text-lg font-bold" style={{ color: area.status.color }}>{pct}%</span>
                                </div>
                                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.05)' }}>
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${Math.min(pct, 100)}%` }}
                                        transition={{ duration: 0.8, ease: 'easeOut' }}
                                        className="h-full rounded-full"
                                        style={{ background: area.status.color, boxShadow: `0 0 8px ${area.status.color}60` }}
                                    />
                                </div>
                            </div>

                            {/* Capacity vs Usage */}
                            {(area.capacity > 0 || area.usage > 0) && (
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="rounded-xl p-2.5 text-center" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                                        <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{area.capacity?.toLocaleString() || '—'}</div>
                                        <div className="text-[9px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>Capacity</div>
                                    </div>
                                    <div className="rounded-xl p-2.5 text-center" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                                        <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{area.usage?.toLocaleString() || '—'}</div>
                                        <div className="text-[9px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>Usage</div>
                                    </div>
                                </div>
                            )}

                            {/* Problem Explanation */}
                            <div className="rounded-xl p-3" style={{ background: `${area.status.color}10`, border: `1px solid ${area.status.color}25` }}>
                                <div className="flex items-center gap-1.5 mb-1.5">
                                    <AlertTriangle size={10} color={area.status.color} />
                                    <span className="text-[10px] font-semibold" style={{ color: area.status.color }}>Problem Summary</span>
                                </div>
                                <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    {getProblemExplanation(area)}
                                </p>
                            </div>

                            {/* Recommendation */}
                            <div className="rounded-xl p-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                                <div className="flex items-center gap-1.5 mb-1.5">
                                    <CheckCircle size={10} color="#10b981" />
                                    <span className="text-[10px] font-semibold" style={{ color: '#10b981' }}>Recommendation</span>
                                </div>
                                <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    {getRecommendation(area)}
                                </p>
                            </div>

                            {/* View Analytics Button */}
                            <button
                                onClick={onViewAnalytics}
                                className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]"
                                style={{
                                    background: `linear-gradient(135deg, ${color}, ${color}cc)`,
                                    color: 'white',
                                    boxShadow: `0 4px 16px ${color}40`,
                                }}
                            >
                                <BarChart2 size={13} />
                                View Analytics
                                <ArrowRight size={11} />
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="empty"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center gap-3 flex-1 text-center py-8"
                        >
                            <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                                style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                                <MapPin size={20} color="var(--text-secondary)" />
                            </div>
                            <div>
                                <div className="text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>No Area Selected</div>
                                <div className="text-[10px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    Click any map marker to view detailed insights for that area
                                </div>
                            </div>

                            {/* Default tip cards */}
                            <div className="w-full mt-2 space-y-2">
                                <div className="text-[9px] font-semibold mb-1 text-left" style={{ color: 'var(--text-secondary)' }}>QUICK TIPS</div>
                                {[
                                    { icon: TrendingUp, text: 'Click markers for area insights', color: '#3b82f6' },
                                    { icon: Zap, text: 'Switch datasets from top tabs', color: '#f59e0b' },
                                    { icon: BarChart2, text: 'View Analytics for trends', color: '#10b981' },
                                ].map(({ icon: Icon, text, color: c }, i) => (
                                    <div key={i} className="flex items-center gap-2 p-2 rounded-lg" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                                        <Icon size={11} color={c} />
                                        <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{text}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </aside>
    );
}
