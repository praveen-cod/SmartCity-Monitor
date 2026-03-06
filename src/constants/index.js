// Dataset types
export const DATASETS = {
    TRAFFIC: 'traffic',
    WATER: 'water',
    POWER: 'power',
    PARKING: 'parking',
};

export const DATASET_LABELS = {
    traffic: 'Traffic',
    water: 'Water',
    power: 'Power Consumption',
    parking: 'Parking',
};

export const DATASET_COLORS = {
    traffic: '#3b82f6',
    water: '#06b6d4',
    power: '#f59e0b',
    parking: '#8b5cf6',
};

export const DATASET_ICONS = {
    traffic: 'Car',
    water: 'Droplets',
    power: 'Zap',
    parking: 'ParkingSquare',
};

// CSV file paths
export const CSV_PATHS = {
    traffic: '/csvFiles/chennai_traffic_with_location.csv',
    water: '/csvFiles/chennai_water_with_location.csv',
    power: '/csvFiles/chennai_power_with_location.csv',
    parking: '/csvFiles/chennai_parking_with_location.csv',
};

// Utilization status thresholds
export const STATUS_THRESHOLDS = {
    UNDERUSED: { max: 30, label: 'Underused', color: '#3b82f6', bg: 'rgba(59,130,246,0.15)', text: '#93c5fd' },
    NORMAL: { max: 60, label: 'Normal', color: '#10b981', bg: 'rgba(16,185,129,0.15)', text: '#6ee7b7' },
    MODERATE: { max: 80, label: 'Moderate', color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', text: '#fcd34d' },
    HIGH: { max: 100, label: 'High', color: '#f97316', bg: 'rgba(249,115,22,0.15)', text: '#fdba74' },
    CRITICAL: { max: Infinity, label: 'Critical', color: '#ef4444', bg: 'rgba(239,68,68,0.15)', text: '#fca5a5' },
};

// Map center (Chennai)
export const CHENNAI_CENTER = [13.0827, 80.2707];
export const MAP_ZOOM = 11;

// Navigation tabs
export const NAV_TABS = ['date', 'traffic', 'water', 'power', 'parking'];

// Sidebar items
export const SIDEBAR_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
    { id: 'chatbot', label: 'AI Chat Bot', icon: 'BotMessageSquare' },
];

// Chart colors
export const CHART_COLORS = [
    '#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#f97316',
    '#ef4444', '#8b5cf6', '#ec4899', '#84cc16', '#14b8a6',
];
