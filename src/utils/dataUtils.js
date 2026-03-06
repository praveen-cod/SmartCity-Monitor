import Papa from 'papaparse';
import { STATUS_THRESHOLDS } from '../constants';

/**
 * Load and parse a CSV file
 */
export const loadCSV = (path) => {
    return new Promise((resolve, reject) => {
        Papa.parse(path, {
            download: true,
            header: true,
            skipEmptyLines: true,
            dynamicTyping: true,
            complete: (results) => resolve(results.data),
            error: (error) => reject(error),
        });
    });
};

/**
 * Normalize a CSV row to a standard schema
 * Handles different column naming conventions across datasets
 */
export const normalizeRow = (row, datasetType) => {
    const normalized = {};

    // Map common fields
    normalized.date = row.date || row.Date || '';
    normalized.area = row.area || row.Area || row.location || '';
    normalized.latitude = parseFloat(row.latitude || row.lat || 0);
    normalized.longitude = parseFloat(row.longitude || row.lng || row.lon || 0);
    normalized.utilization_percent = parseFloat(
        row.utilization_percent || row.utilization || row.utilization_pct || 0
    );

    // Dataset-specific capacity/usage fields
    switch (datasetType) {
        case 'traffic':
            normalized.capacity = parseFloat(row.capacity || row.traffic_capacity || row.total_capacity || 0);
            normalized.usage = parseFloat(row.usage || row.traffic_volume || row.vehicle_count || 0);
            normalized.metric_label = 'Vehicles';
            break;
        case 'water':
            normalized.capacity = parseFloat(row.capacity || row.water_capacity || row.supply_capacity || 0);
            normalized.usage = parseFloat(row.usage || row.water_usage || row.consumption || 0);
            normalized.metric_label = 'KL';
            break;
        case 'power':
            normalized.capacity = parseFloat(row.capacity || row.power_capacity || row.grid_capacity || 0);
            normalized.usage = parseFloat(row.usage || row.power_usage || row.consumption_kwh || 0);
            normalized.metric_label = 'kWh';
            break;
        case 'parking':
            normalized.capacity = parseFloat(row.capacity || row.parking_capacity || row.total_slots || 0);
            normalized.usage = parseFloat(row.usage || row.occupied_slots || row.vehicles_parked || 0);
            normalized.metric_label = 'Slots';
            break;
        default:
            normalized.capacity = parseFloat(row.capacity || 0);
            normalized.usage = parseFloat(row.usage || 0);
            normalized.metric_label = 'Units';
    }

    // Derive utilization_percent from usage/capacity if not present
    if (!normalized.utilization_percent && normalized.capacity > 0) {
        normalized.utilization_percent = (normalized.usage / normalized.capacity) * 100;
    }

    normalized.datasetType = datasetType;
    normalized.status = getStatus(normalized.utilization_percent);

    return normalized;
};

/**
 * Get utilization status object from percent value
 */
export const getStatus = (percent) => {
    if (percent <= 30) return STATUS_THRESHOLDS.UNDERUSED;
    if (percent <= 60) return STATUS_THRESHOLDS.NORMAL;
    if (percent <= 80) return STATUS_THRESHOLDS.MODERATE;
    if (percent <= 100) return STATUS_THRESHOLDS.HIGH;
    return STATUS_THRESHOLDS.CRITICAL;
};

/**
 * Get marker color from utilization percent
 */
export const getUtilizationColor = (percent) => {
    if (percent <= 30) return '#3b82f6';   // Blue - Underused
    if (percent <= 60) return '#10b981';   // Green - Normal
    if (percent <= 80) return '#f59e0b';   // Yellow - Moderate
    if (percent <= 100) return '#f97316';  // Orange - High
    return '#ef4444';                       // Red - Critical
};

/**
 * Filter data rows by date
 */
export const filterByDate = (data, date) => {
    if (!date) return data;
    return data.filter((row) => row.date === date);
};

/**
 * Filter data rows by area
 */
export const filterByArea = (data, area) => {
    if (!area || area === 'all') return data;
    return data.filter((row) => row.area === area);
};

/**
 * Get all unique dates from dataset (sorted)
 */
export const getUniqueDates = (data) => {
    const dates = [...new Set(data.map((row) => row.date))].filter(Boolean);
    return dates.sort();
};

/**
 * Get all unique areas from dataset
 */
export const getUniqueAreas = (data) => {
    return [...new Set(data.map((row) => row.area))].filter(Boolean);
};

/**
 * Get the latest date from dataset
 */
export const getLatestDate = (data) => {
    const dates = getUniqueDates(data);
    return dates[dates.length - 1] || '';
};

/**
 * Calculate average utilization for a dataset slice
 */
export const calcAverage = (data) => {
    if (!data.length) return 0;
    const sum = data.reduce((acc, row) => acc + (row.utilization_percent || 0), 0);
    return Math.round(sum / data.length);
};

/**
 * Find the most critical area (highest utilization)
 */
export const getMostCritical = (data) => {
    if (!data.length) return null;
    return data.reduce((prev, curr) =>
        (curr.utilization_percent || 0) > (prev.utilization_percent || 0) ? curr : prev
    );
};

/**
 * Find the least utilized area
 */
export const getLeastUtilized = (data) => {
    if (!data.length) return null;
    return data.reduce((prev, curr) =>
        (curr.utilization_percent || 0) < (prev.utilization_percent || 0) ? curr : prev
    );
};

/**
 * Count areas with high/critical utilization
 */
export const countHighUtilization = (data, threshold = 80) => {
    return data.filter((row) => (row.utilization_percent || 0) >= threshold).length;
};

/**
 * Count underutilized areas
 */
export const countUnderutilized = (data, threshold = 30) => {
    return data.filter((row) => (row.utilization_percent || 0) <= threshold).length;
};

/**
 * Prepare line chart series data (dates × areas)
 */
export const prepareLineChartData = (data) => {
    const grouped = {};
    data.forEach((row) => {
        if (!grouped[row.date]) grouped[row.date] = { date: row.date };
        grouped[row.date][row.area] = row.utilization_percent;
    });
    return Object.values(grouped).sort((a, b) => a.date.localeCompare(b.date));
};

/**
 * Prepare average utilization per date for single line
 */
export const prepareAvgLineData = (data) => {
    const grouped = {};
    const counts = {};
    data.forEach((row) => {
        if (!grouped[row.date]) { grouped[row.date] = 0; counts[row.date] = 0; }
        grouped[row.date] += row.utilization_percent || 0;
        counts[row.date]++;
    });
    return Object.entries(grouped)
        .map(([date, total]) => ({
            date,
            avg: Math.round(total / counts[date]),
        }))
        .sort((a, b) => a.date.localeCompare(b.date));
};

/**
 * Prepare multi-area line chart data filtered for top N areas
 */
export const prepareMultiLineData = (data, topN = 8) => {
    // Pick top N areas by avg utilization
    const areaAvgs = {};
    const areaCounts = {};
    data.forEach((row) => {
        if (!areaAvgs[row.area]) { areaAvgs[row.area] = 0; areaCounts[row.area] = 0; }
        areaAvgs[row.area] += row.utilization_percent || 0;
        areaCounts[row.area]++;
    });
    const topAreas = Object.entries(areaAvgs)
        .map(([area, total]) => ({ area, avg: total / areaCounts[area] }))
        .sort((a, b) => b.avg - a.avg)
        .slice(0, topN)
        .map((a) => a.area);

    const grouped = {};
    data
        .filter((row) => topAreas.includes(row.area))
        .forEach((row) => {
            if (!grouped[row.date]) grouped[row.date] = { date: row.date };
            grouped[row.date][row.area] = Math.round(row.utilization_percent || 0);
        });

    return { chartData: Object.values(grouped).sort((a, b) => a.date.localeCompare(b.date)), areas: topAreas };
};

/**
 * Prepare pie chart data for a specific date
 */
export const preparePieData = (data, date) => {
    const dayData = filterByDate(data, date);
    return dayData.map((row) => ({
        name: row.area,
        value: Math.round(row.utilization_percent || 0),
        color: getUtilizationColor(row.utilization_percent),
    }));
};

/**
 * Get top N critical areas for a date
 */
export const getTopCriticalAreas = (data, date, n = 5) => {
    return filterByDate(data, date)
        .sort((a, b) => (b.utilization_percent || 0) - (a.utilization_percent || 0))
        .slice(0, n);
};

/**
 * Generate a problem explanation string
 */
export const getProblemExplanation = (row) => {
    if (!row) return '';
    const { area, datasetType, status, utilization_percent } = row;
    const pct = Math.round(utilization_percent || 0);
    const typeLabels = { traffic: 'traffic', water: 'water consumption', power: 'power utilization', parking: 'parking utilization' };
    const label = typeLabels[datasetType] || datasetType;

    if (status.label === 'Critical')
        return `${area} is experiencing critical ${label} at ${pct}%, far exceeding safe operational limits.`;
    if (status.label === 'High')
        return `${area} has high ${label} at ${pct}%, approaching infrastructure capacity limits.`;
    if (status.label === 'Moderate')
        return `${area} shows moderate ${label} at ${pct}%, trending upward and requires monitoring.`;
    if (status.label === 'Normal')
        return `${area} ${label} is within normal operating range at ${pct}%.`;
    return `${area} is underutilizing ${label} at only ${pct}%, indicating potential optimization opportunities.`;
};

/**
 * Generate recommendation string
 */
export const getRecommendation = (row) => {
    if (!row) return '';
    const { datasetType, status } = row;
    const recs = {
        traffic: {
            Critical: 'Deploy traffic personnel and activate alternate route diversion protocols immediately.',
            High: 'Consider signal timing optimization and public transit promotion to reduce load.',
            Moderate: 'Monitor peak hour patterns and coordinate with city transport planning.',
            Normal: 'Maintain current traffic management. Schedule routine infrastructure checks.',
            Underused: 'Analyze low usage patterns. Consider infrastructure reallocation.',
        },
        water: {
            Critical: 'Activate emergency water supply protocols and restrict non-essential usage.',
            High: 'Implement demand-side management and inspect for distribution leaks.',
            Moderate: 'Review consumption patterns and promote conservation awareness.',
            Normal: 'Continue standard distribution monitoring.',
            Underused: 'Check distribution network for blockages or mapping errors.',
        },
        power: {
            Critical: 'Initiate load shedding protocol and notify grid operators immediately.',
            High: 'Implement peak-hour demand reduction measures and grid load balancing.',
            Moderate: 'Investigate high consumption sectors, consider smart meter alerts.',
            Normal: 'Routine grid health monitoring recommended.',
            Underused: 'Verify metering accuracy and check for grid segment issues.',
        },
        parking: {
            Critical: 'Open overflow parking facilities and activate dynamic routing signs.',
            High: 'Enable dynamic pricing and guide traffic to nearby available lots.',
            Moderate: 'Monitor inflow patterns during peak hours.',
            Normal: 'Standard parking operations. Monitor weekday vs weekend variations.',
            Underused: 'Consider repurposing underused slots for temporary uses.',
        },
    };
    return recs[datasetType]?.[status.label] || 'Continue monitoring and report anomalies to city operations team.';
};
