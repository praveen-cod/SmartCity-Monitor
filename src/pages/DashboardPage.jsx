import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Car, Droplets, Zap, ParkingSquare, MapPin, Activity, AlertTriangle, CheckCircle, TrendingUp, Calendar } from 'lucide-react';
import StatCard from '../components/StatCard';
import HeatMapPanel from '../components/HeatMapPanel';
import InsightSidebar from '../components/InsightSidebar';
import { useCSVData, useAllDatasets } from '../hooks/useCSVData';
import { filterByDate, getLatestDate, getUniqueDates, calcAverage, countHighUtilization, countUnderutilized, getMostCritical, getUniqueAreas } from '../utils/dataUtils';
import { DATASET_LABELS, DATASET_COLORS } from '../constants';

const DATASET_ICONS = { traffic: Car, water: Droplets, power: Zap, parking: ParkingSquare };

function DateModePanel({ allData, selectedDate, onDateChange, onAreaClick }) {
    const dates = useMemo(() => {
        const allDates = new Set();
        Object.values(allData).forEach((d) => getUniqueDates(d).forEach((date) => allDates.add(date)));
        return [...allDates].sort();
    }, [allData]);

    const [activeDateDataset, setActiveDateDataset] = useState('traffic');

    const filteredData = useMemo(() => {
        const d = allData[activeDateDataset] || [];
        return selectedDate ? filterByDate(d, selectedDate) : d;
    }, [allData, activeDateDataset, selectedDate]);

    return (
        <div className="flex flex-col gap-3 h-full">
            {/* Date selector + dataset toggle */}
            <div className="flex items-center gap-3 flex-shrink-0">
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white" style={{ border: '1px solid var(--border-color)', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                    <Calendar size={13} color="var(--text-secondary)" />
                    <select
                        value={selectedDate}
                        onChange={(e) => onDateChange(e.target.value)}
                        className="text-xs outline-none cursor-pointer"
                        style={{ background: 'transparent', color: 'var(--text-primary)', border: 'none' }}
                    >
                        {dates.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                </div>
                <div className="flex gap-1 p-1 rounded-xl bg-white" style={{ border: '1px solid var(--border-color)', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                    {Object.entries(DATASET_LABELS).map(([key, label]) => {
                        const color = DATASET_COLORS[key];
                        const isActive = activeDateDataset === key;
                        return (
                            <button key={key} onClick={() => setActiveDateDataset(key)}
                                className="px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all"
                                style={{ background: isActive ? `${color}15` : 'transparent', color: isActive ? color : 'var(--text-secondary)', border: isActive ? `1px solid ${color}30` : '1px solid transparent' }}>
                                {label}
                            </button>
                        );
                    })}
                </div>
            </div>
            <div className="flex-1 min-h-0">
                <HeatMapPanel data={filteredData} activeDataset={activeDateDataset} onAreaClick={onAreaClick} selectedDate={selectedDate} />
            </div>
        </div>
    );
}

export default function DashboardPage({ activeDataset, onViewAnalytics }) {
    const { data, loading } = useCSVData(activeDataset === 'date' ? null : activeDataset);
    const { allData } = useAllDatasets();
    const [selectedArea, setSelectedArea] = useState(null);

    const latestDate = useMemo(() => getLatestDate(data), [data]);
    const [selectedDate, setSelectedDate] = useState('');

    // Set default date
    useMemo(() => {
        if (latestDate && !selectedDate) setSelectedDate(latestDate);
    }, [latestDate]);

    const filteredData = useMemo(() => {
        if (!data.length) return [];
        return selectedDate ? filterByDate(data, selectedDate) : filterByDate(data, latestDate);
    }, [data, selectedDate, latestDate]);

    const stats = useMemo(() => {
        const d = filteredData;
        return {
            areas: getUniqueAreas(d).length,
            avgUtil: calcAverage(d),
            highZones: countHighUtilization(d, 80),
            underZones: countUnderutilized(d, 30),
            critical: countHighUtilization(d, 100),
        };
    }, [filteredData]);

    const mostCritical = useMemo(() => getMostCritical(filteredData), [filteredData]);

    // Auto-select most critical area
    useMemo(() => {
        if (mostCritical && !selectedArea) setSelectedArea(mostCritical);
    }, [mostCritical]);

    useMemo(() => { setSelectedArea(null); }, [activeDataset]);

    const color = DATASET_COLORS[activeDataset] || '#3b82f6';
    const Icon = DATASET_ICONS[activeDataset] || Activity;

    const statCards = [
        { icon: MapPin, label: 'Areas Monitored', value: stats.areas, color: '#06b6d4', trend: 0 },
        { icon: Activity, label: 'Avg Utilization', value: `${stats.avgUtil}%`, color: color, trend: 3 },
        { icon: AlertTriangle, label: 'High Utilization Zones', value: stats.highZones, color: '#f97316', trend: stats.highZones > 0 ? 5 : 0 },
        { icon: CheckCircle, label: 'Underutilized Zones', value: stats.underZones, color: '#10b981', trend: -2 },
        { icon: TrendingUp, label: 'Critical Alerts', value: stats.critical, color: '#ef4444', trend: stats.critical > 0 ? 8 : 0 },
        { icon: Icon, label: 'Active Dataset', value: DATASET_LABELS[activeDataset] || 'Overview', color: color, trend: undefined },
    ];

    return (
        <div className="flex flex-col gap-3 h-full overflow-hidden">
            {/* If not date mode, show date selector */}
            {activeDataset !== 'date' && (
                <div className="flex items-center gap-2 flex-shrink-0">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white" style={{ border: '1px solid var(--border-color)', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                        <Calendar size={12} color="var(--text-secondary)" />
                        <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>Date:</span>
                        <select
                            value={selectedDate}
                            onChange={(e) => { setSelectedDate(e.target.value); setSelectedArea(null); }}
                            className="text-xs outline-none cursor-pointer"
                            style={{ background: 'transparent', color: 'var(--text-primary)', border: 'none' }}
                        >
                            {getUniqueDates(data).map((d) => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>

                    {loading && (
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg" style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}>
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                            <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>Loading CSV...</span>
                        </div>
                    )}
                </div>
            )}

            {/* Stat cards */}
            <div className="grid grid-cols-6 gap-2.5 flex-shrink-0">
                {statCards.map((card, i) => (
                    <StatCard key={card.label} {...card} delay={i * 0.05} />
                ))}
            </div>

            {/* Map panel */}
            <div className="flex-1 min-h-0">
                {activeDataset === 'date' ? (
                    <DateModePanel
                        allData={allData}
                        selectedDate={selectedDate}
                        onDateChange={setSelectedDate}
                        onAreaClick={(row) => setSelectedArea(row)}
                    />
                ) : (
                    <HeatMapPanel
                        data={filteredData}
                        activeDataset={activeDataset}
                        onAreaClick={(row) => setSelectedArea(row)}
                        selectedDate={selectedDate}
                    />
                )}
            </div>

            {/* Floating insight - same as right sidebar but contextually updated */}
            <InsightSidebar
                selectedArea={selectedArea}
                activeDataset={activeDataset === 'date' ? 'traffic' : activeDataset}
                onViewAnalytics={onViewAnalytics}
            />
        </div>
    );
}
