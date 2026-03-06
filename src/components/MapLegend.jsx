import React from 'react';

const LEGEND_ITEMS = [
    { color: '#3b82f6', label: 'Underused', range: '0–30%' },
    { color: '#10b981', label: 'Normal', range: '31–60%' },
    { color: '#f59e0b', label: 'Moderate', range: '61–80%' },
    { color: '#f97316', label: 'High', range: '81–100%' },
    { color: '#ef4444', label: 'Critical', range: '>100%' },
];

export default function MapLegend() {
    return (
        <div className="absolute bottom-4 left-4 z-[500] rounded-xl px-3 py-2.5"
            style={{
                background: 'rgba(22,25,34,0.92)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            }}>
            <div className="text-[10px] font-semibold mb-2" style={{ color: '#64748b' }}>UTILIZATION LEVEL</div>
            <div className="flex flex-col gap-1.5">
                {LEGEND_ITEMS.map(({ color, label, range }) => (
                    <div key={label} className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: color, boxShadow: `0 0 6px ${color}80` }} />
                        <span className="text-[10px] font-medium text-white">{label}</span>
                        <span className="text-[10px] ml-auto pl-3" style={{ color: '#475569' }}>{range}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
