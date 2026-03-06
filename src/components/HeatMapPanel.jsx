import React, { useMemo, useCallback } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, ZoomControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { motion } from 'framer-motion';
import MapLegend from './MapLegend';
import { getUtilizationColor } from '../utils/dataUtils';
import { CHENNAI_CENTER, MAP_ZOOM, DATASET_LABELS, DATASET_COLORS } from '../constants';

function AreaPopup({ area }) {
    const pct = Math.round(area.utilization_percent || 0);
    const color = getUtilizationColor(pct);
    return (
        <div className="min-w-[200px] p-2">
            <div className="font-bold text-sm mb-1" style={{ color: '#0f172a' }}>{area.area}</div>
            <div className="text-[10px] mb-2" style={{ color: '#475569' }}>
                {DATASET_LABELS[area.datasetType]} • {area.date}
            </div>
            <div className="flex items-center gap-2 mb-2">
                <div className="flex-1 h-1.5 rounded-full" style={{ background: 'rgba(0,0,0,0.05)' }}>
                    <div className="h-full rounded-full" style={{ width: `${Math.min(pct, 100)}%`, background: color }} />
                </div>
                <span className="text-xs font-bold" style={{ color }}>{pct}%</span>
            </div>
            {area.capacity > 0 && (
                <div className="grid grid-cols-2 gap-1 text-center">
                    <div className="rounded-lg p-1.5" style={{ background: '#f8fafc', border: '1px solid rgba(0,0,0,0.05)' }}>
                        <div className="text-xs font-bold" style={{ color: '#0f172a' }}>{area.capacity?.toLocaleString()}</div>
                        <div className="text-[9px]" style={{ color: '#64748b' }}>Capacity</div>
                    </div>
                    <div className="rounded-lg p-1.5" style={{ background: '#f8fafc', border: '1px solid rgba(0,0,0,0.05)' }}>
                        <div className="text-xs font-bold" style={{ color: '#0f172a' }}>{area.usage?.toLocaleString()}</div>
                        <div className="text-[9px]" style={{ color: '#64748b' }}>Usage</div>
                    </div>
                </div>
            )}
            <div className="mt-2 text-[10px] px-2 py-1 rounded-lg text-center font-semibold"
                style={{ background: `${color}20`, color, border: `1px solid ${color}40` }}>
                {area.status.label}
            </div>
        </div>
    );
}

export default function HeatMapPanel({ data, activeDataset, onAreaClick, selectedDate }) {
    const color = DATASET_COLORS[activeDataset] || '#3b82f6';

    const validPoints = useMemo(() =>
        data.filter((row) => row.latitude && row.longitude && !isNaN(row.latitude) && !isNaN(row.longitude)),
        [data]
    );

    const handleMarkerClick = useCallback((row) => {
        onAreaClick(row);
    }, [onAreaClick]);

    return (
        <div className="relative w-full h-full rounded-2xl overflow-hidden"
            style={{ border: '1px solid var(--border-color)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>

            {/* Dataset badge */}
            <div className="absolute top-3 left-3 z-[500] flex items-center gap-2 px-2.5 py-1.5 rounded-lg"
                style={{
                    background: 'rgba(255,255,255,0.95)',
                    backdropFilter: 'blur(8px)',
                    border: `1px solid ${color}40`,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                }}>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
                <span className="text-[10px] font-semibold" style={{ color }}>
                    {DATASET_LABELS[activeDataset] || 'Overview'} Map
                </span>
                {selectedDate && (
                    <span className="text-[10px] ml-1" style={{ color: 'var(--text-secondary)' }}>• {selectedDate}</span>
                )}
            </div>

            {/* Point count badge */}
            <div className="absolute top-3 right-14 z-[500] px-2 py-1 rounded-lg text-[10px] font-medium"
                style={{ background: 'rgba(255,255,255,0.95)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                {validPoints.length} areas
            </div>

            <MapContainer
                center={CHENNAI_CENTER}
                zoom={MAP_ZOOM}
                style={{ width: '100%', height: '100%' }}
                zoomControl={false}
                attributionControl={true}
            >
                <ZoomControl position="topright" />
                <TileLayer
                    url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
                    attribution="&copy; Google Maps"
                    maxZoom={20}
                />
                {validPoints.map((row, idx) => {
                    const pct = row.utilization_percent || 0;
                    const markerColor = getUtilizationColor(pct);
                    const radius = Math.max(8, Math.min(22, pct / 6));

                    return (
                        <CircleMarker
                            key={`${row.area}-${idx}`}
                            center={[row.latitude, row.longitude]}
                            radius={radius}
                            pathOptions={{
                                fillColor: markerColor,
                                fillOpacity: 0.8,
                                color: markerColor,
                                weight: 2,
                                opacity: 0.9,
                            }}
                            eventHandlers={{
                                click: () => handleMarkerClick(row),
                            }}
                        >
                            <Popup>
                                <AreaPopup area={row} />
                            </Popup>
                        </CircleMarker>
                    );
                })}
            </MapContainer>

            <MapLegend />

            {/* Empty state overlay */}
            {validPoints.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center z-[400]"
                    style={{ background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(4px)' }}>
                    <div className="text-center">
                        <div className="text-2xl mb-2">🗺️</div>
                        <div className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>No data available</div>
                        <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>Load a dataset or select a date</div>
                    </div>
                </div>
            )}
        </div>
    );
}
