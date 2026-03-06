import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
    PieChart, Pie, Cell, ResponsiveContainer, Area, AreaChart
} from 'recharts';
import { Car, Droplets, Zap, ParkingSquare, Download, Filter, TrendingUp, Award, BarChart2 } from 'lucide-react';
import { useCSVData } from '../hooks/useCSVData';
import {
    prepareMultiLineData, preparePieData, getTopCriticalAreas,
    getUniqueDates, getUniqueAreas, filterByArea, getMostCritical,
    getLeastUtilized, calcAverage, filterByDate
} from '../utils/dataUtils';
import { DATASET_LABELS, DATASET_COLORS, CHART_COLORS } from '../constants';
import StatusBadge from '../components/StatusBadge';

const TABS = [
    { id: 'traffic', label: 'Traffic', icon: Car },
    { id: 'water', label: 'Water', icon: Droplets },
    { id: 'power', label: 'Power', icon: Zap },
    { id: 'parking', label: 'Parking', icon: ParkingSquare },
];

function CustomTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null;
    return (
        <div className="custom-tooltip">
            <div className="text-[10px] font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{label}</div>
            {payload.map((entry, i) => (
                <div key={i} className="flex items-center gap-2 text-[11px]">
                    <div className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{entry.name}:</span>
                    <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{entry.value}%</span>
                </div>
            ))}
        </div>
    );
}

function PieTooltip({ active, payload }) {
    if (!active || !payload?.length) return null;
    const d = payload[0];
    return (
        <div className="custom-tooltip">
            <div className="text-[11px] font-semibold" style={{ color: 'var(--text-primary)' }}>{d.name}</div>
            <div className="text-[11px]" style={{ color: d.payload.color }}>{d.value}%</div>
        </div>
    );
}

export default function AnalyticsPage({ initialDataset = 'traffic' }) {
    const [activeTab, setActiveTab] = useState(initialDataset);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedArea, setSelectedArea] = useState('all');
    const { data, loading } = useCSVData(activeTab);

    const color = DATASET_COLORS[activeTab];
    const dates = useMemo(() => getUniqueDates(data), [data]);
    const areas = useMemo(() => getUniqueAreas(data), [data]);

    // Default to latest date
    const effectiveDate = selectedDate || dates[dates.length - 1] || '';

    const filteredByArea = useMemo(() => filterByArea(data, selectedArea), [data, selectedArea]);

    const { chartData, areas: lineAreas } = useMemo(
        () => prepareMultiLineData(filteredByArea, 6),
        [filteredByArea]
    );

    const pieData = useMemo(() => preparePieData(data, effectiveDate), [data, effectiveDate]);
    const topCritical = useMemo(() => getTopCriticalAreas(data, effectiveDate, 5), [data, effectiveDate]);
    const dayData = useMemo(() => filterByDate(data, effectiveDate), [data, effectiveDate]);
    const mostCritical = useMemo(() => getMostCritical(dayData), [dayData]);
    const leastUsed = useMemo(() => getLeastUtilized(dayData), [dayData]);
    const avgUtil = useMemo(() => calcAverage(dayData), [dayData]);

    const handleLineClick = useCallback((payload) => {
        if (payload?.activeLabel) setSelectedDate(payload.activeLabel);
    }, []);

    return (
        <div className="flex flex-col gap-4 h-full overflow-y-auto pr-0.5">

            {/* Header row */}
            <div className="flex items-center justify-between flex-shrink-0">
                <div>
                    <h1 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>Analytics</h1>
                    <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>Deep-dive utilization trends and distribution</p>
                </div>
                <div className="flex items-center gap-2">
                    {/* Area filter */}
                    <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white" style={{ border: '1px solid var(--border-color)', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                        <Filter size={11} color="var(--text-secondary)" />
                        <select value={selectedArea} onChange={(e) => setSelectedArea(e.target.value)}
                            className="text-[11px] outline-none cursor-pointer" style={{ background: 'transparent', color: 'var(--text-primary)', border: 'none', maxWidth: 100 }}>
                            <option value="all">All Areas</option>
                            {areas.map((a) => <option key={a} value={a}>{a}</option>)}
                        </select>
                    </div>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-medium transition-all hover:brightness-95"
                        style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}>
                        <Download size={11} />
                        Export
                    </button>
                </div>
            </div>

            {/* Dataset tabs */}
            <div className="flex gap-1 p-1 rounded-xl flex-shrink-0 bg-white" style={{ border: '1px solid var(--border-color)', width: 'fit-content', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                {TABS.map(({ id, label, icon: Icon }) => {
                    const tc = DATASET_COLORS[id];
                    const isActive = activeTab === id;
                    return (
                        <button key={id} onClick={() => { setActiveTab(id); setSelectedDate(null); }}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                            style={{ background: isActive ? `${tc}15` : 'transparent', color: isActive ? tc : 'var(--text-secondary)', border: isActive ? `1px solid ${tc}30` : '1px solid transparent' }}>
                            <Icon size={12} />
                            {label}
                        </button>
                    );
                })}
            </div>

            {/* Summary insight cards */}
            <div className="grid grid-cols-3 gap-3 flex-shrink-0">
                {[
                    { label: 'Avg Utilization', value: `${avgUtil}%`, icon: BarChart2, color: color, sub: `on ${effectiveDate}` },
                    { label: 'Most Critical', value: mostCritical?.area || '—', icon: TrendingUp, color: '#ef4444', sub: mostCritical ? `${Math.round(mostCritical.utilization_percent)}%` : '' },
                    { label: 'Lowest Usage', value: leastUsed?.area || '—', icon: Award, color: '#10b981', sub: leastUsed ? `${Math.round(leastUsed.utilization_percent)}%` : '' },
                ].map(({ label, value, icon: Ic, color: c, sub }) => (
                    <div key={label} className="rounded-xl p-3 flex items-center gap-3"
                        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: '0 8px 24px rgba(0,0,0,0.04)' }}>
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${c}15` }}>
                            <Ic size={16} color={c} />
                        </div>
                        <div>
                            <div className="text-xs font-bold truncate max-w-[120px]" style={{ color: 'var(--text-primary)' }}>{value}</div>
                            <div className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{label}</div>
                            {sub && <div className="text-[10px]" style={{ color: c }}>{sub}</div>}
                        </div>
                    </div>
                ))}
            </div>

            {/* Line Chart */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
                className="rounded-2xl p-4 flex-shrink-0 bg-white"
                style={{ border: '1px solid var(--border-color)', boxShadow: '0 8px 24px rgba(0,0,0,0.04)' }}>
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{DATASET_LABELS[activeTab]} Utilization Trend</h3>
                        <p className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>Click a date point to drill down into the pie chart</p>
                    </div>
                    {loading && <div className="w-3 h-3 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />}
                </div>
                <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={chartData} onClick={handleLineClick} style={{ cursor: 'pointer' }}>
                        <defs>
                            {lineAreas.map((area, i) => (
                                <linearGradient key={area} id={`grad-${i}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={CHART_COLORS[i % CHART_COLORS.length]} stopOpacity={0.2} />
                                    <stop offset="95%" stopColor={CHART_COLORS[i % CHART_COLORS.length]} stopOpacity={0} />
                                </linearGradient>
                            ))}
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                        <XAxis dataKey="date" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 110]} unit="%" />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend wrapperStyle={{ fontSize: '10px', color: '#475569' }} />
                        {lineAreas.map((area, i) => (
                            <Area key={area} type="monotone" dataKey={area} stroke={CHART_COLORS[i % CHART_COLORS.length]}
                                fill={`url(#grad-${i})`} strokeWidth={1.5} dot={{ r: 2.5, fill: CHART_COLORS[i % CHART_COLORS.length] }}
                                activeDot={{ r: 5, strokeWidth: 2, stroke: '#fff' }} />
                        ))}
                    </AreaChart>
                </ResponsiveContainer>
                {selectedDate && (
                    <div className="text-[10px] mt-1 text-center" style={{ color: 'var(--text-secondary)' }}>
                        Showing pie for: <span style={{ color }}>{selectedDate}</span> — click another date to update
                    </div>
                )}
            </motion.div>

            {/* Pie Chart + Top Critical Side by Side */}
            <div className="grid grid-cols-2 gap-3 flex-shrink-0">

                {/* Pie Chart */}
                <AnimatePresence mode="wait">
                    <motion.div key={effectiveDate + activeTab}
                        initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="rounded-2xl p-4 bg-white"
                        style={{ border: '1px solid var(--border-color)', boxShadow: '0 8px 24px rgba(0,0,0,0.04)' }}>
                        <h3 className="text-xs font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Area Distribution — {effectiveDate}</h3>
                        <p className="text-[10px] mb-3" style={{ color: 'var(--text-secondary)' }}>Utilization % per area for selected date</p>
                        {pieData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={200}>
                                <PieChart>
                                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={90}
                                        paddingAngle={2} dataKey="value" nameKey="name">
                                        {pieData.map((entry, i) => (
                                            <Cell key={i} fill={entry.color} strokeWidth={0} />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<PieTooltip />} />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-[200px] flex items-center justify-center text-xs" style={{ color: 'var(--text-secondary)' }}>
                                No data for selected date
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* Top Critical Areas Table */}
                <div className="rounded-2xl p-4 bg-white" style={{ border: '1px solid var(--border-color)', boxShadow: '0 8px 24px rgba(0,0,0,0.04)' }}>
                    <h3 className="text-xs font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Top Critical Areas</h3>
                    <p className="text-[10px] mb-3" style={{ color: 'var(--text-secondary)' }}>Highest utilization zones on {effectiveDate}</p>
                    <div className="flex flex-col gap-2">
                        {topCritical.length > 0 ? topCritical.map((area, i) => {
                            const pct = Math.round(area.utilization_percent || 0);
                            return (
                                <div key={area.area} className="flex items-center gap-2.5 p-2 rounded-xl transition-all hover:bg-black/5"
                                    style={{ border: '1px solid var(--border-color)' }}>
                                    <div className="w-5 h-5 rounded-lg flex items-center justify-center text-[9px] font-bold"
                                        style={{ background: `${area.status.color}15`, color: area.status.color }}>
                                        {i + 1}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-[11px] font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{area.area}</div>
                                        <div className="h-1 mt-1 rounded-full" style={{ background: 'rgba(0,0,0,0.05)' }}>
                                            <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(pct, 100)}%`, background: area.status.color }} />
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <span className="text-xs font-bold" style={{ color: area.status.color }}>{pct}%</span>
                                        <StatusBadge status={area.status} size="xs" />
                                    </div>
                                </div>
                            );
                        }) : (
                            <div className="text-xs text-center py-8" style={{ color: 'var(--text-secondary)' }}>No data available</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
