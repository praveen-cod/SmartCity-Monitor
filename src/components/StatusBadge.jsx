import React from 'react';

export default function StatusBadge({ status, size = 'sm' }) {
    if (!status) return null;
    const sizes = { xs: 'text-[9px] px-1.5 py-0.5', sm: 'text-[10px] px-2 py-0.5', md: 'text-xs px-2.5 py-1' };
    return (
        <span
            className={`inline-flex items-center gap-1 rounded-full font-semibold ${sizes[size]}`}
            style={{ background: status.bg, color: status.text, border: `1px solid ${status.color}30` }}
        >
            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: status.color }} />
            {status.label}
        </span>
    );
}
