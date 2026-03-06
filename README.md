# 🏙️ CityOS — Smart City Management Dashboard

A modern, fully responsive Smart City Management Platform built with React + Vite. Monitor real-time urban infrastructure across 10 city zones — tracking traffic congestion, parking occupancy, water supply, and power consumption through an intuitive dashboard, rich analytics, and an AI chatbot interface.

---

## 📸 Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| Dashboard | `/` | Heatmap + area cards with live filters |
| Analytics | `/analytics` | Line charts + stats per zone & problem type |
| AI Chatbot | `/chatbot` | Conversational city intelligence assistant |

---

## 🚀 Getting Started

### Prerequisites
- Node.js `v18+`
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/smart-city-dashboard.git
cd smart-city-dashboard

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🗂️ Project Structure

```
smart-city-dashboard/
├── public/
├── src/
│   ├── data/
│   │   └── mockData.js          # All dummy data + helper functions
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx      # Navigation sidebar
│   │   │   └── TopBar.jsx       # Filters: date, area, problem type, metrics
│   │   ├── dashboard/
│   │   │   ├── HeatMap.jsx      # 10-zone utilization grid
│   │   │   ├── AreaCard.jsx     # Individual zone card with stats
│   │   │   └── AreaList.jsx     # Filtered grid of all area cards
│   │   ├── analytics/
│   │   │   ├── LineChartCard.jsx  # Recharts date vs utilization chart
│   │   │   ├── StatsSummary.jsx   # Peak, Avg, Current, Trend cards
│   │   │   └── ProblemTabs.jsx    # Tab switcher for 4 problem types
│   │   └── chatbot/
│   │       ├── ChatWindow.jsx     # Scrollable message area
│   │       ├── MessageBubble.jsx  # User + assistant message bubbles
│   │       ├── SuggestedPrompts.jsx # Quick-question chips
│   │       └── ChatInput.jsx      # Text input + send button
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Analytics.jsx
│   │   └── Chatbot.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── vite.config.js
```

---

## 📊 Data Coverage

The platform uses structured mock data covering:

- **10 Areas** — T Nagar, Anna Nagar, Adyar, Velachery, Tambaram, Chromepet, Porur, Kodambakkam, Mylapore, Guindy
- **4 Problem Types** per area per date
- **10 Dates** — 19-Feb-2026 to 28-Feb-2026

### Problem Types & Fields

| Type | Key Fields |
|------|-----------|
| 🅿️ Parking | `parking_capacity_slots`, `vehicles_parked`, `utilization_percent` |
| 🚗 Traffic | `road_capacity_vph`, `current_vehicles`, `congestion_percent`, `avg_speed_kmph` |
| 💧 Water | `total_capacity_liters`, `current_supply_liters`, `utilization_percent`, `pressure_psi` |
| ⚡ Power | `max_capacity_mw`, `current_load_mw`, `load_percent`, `voltage_stability_index` |

### Helper Functions (`mockData.js`)

```js
getHeatmapData(date, problemType)       // All 10 areas with utilization for heatmap
getAnalyticsData(area, problemType)     // 10-day time series for a zone
getFilteredAreas(date, area, problem)   // Filtered area list for dashboard cards
getTopBarMetrics(date, area)            // Aggregated metrics for top bar chips
```

---

## 🧩 Features

### Dashboard
- **Utilization Heatmap** — 10-zone color-coded grid (green → amber → red)
- Animated pulse on zones with utilization > 85%
- **TopBar filters** — Date, Area, Problem Type selectors with live metric chips
- **Area Cards** — Status badges, progress bars, key stats, "View Analytics" CTA

### Analytics
- **Line Charts** — Date vs Utilization % with gradient fill (Recharts)
- **4 Problem Tabs** — Switch between Parking, Traffic, Water, Power instantly
- **Stats Summary** — Peak, Average, Current, and Trend indicators
- Query param routing — `/analytics?area=T Nagar&problem=Traffic`

### Chatbot
- Two-panel layout — suggestions sidebar + chat window
- User & assistant message bubbles with typing indicator
- Suggested prompt chips for quick queries
- Mock assistant responses with 1.5s simulated delay

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Page Background | `#f0f4ff` |
| Card Background | `#ffffff` |
| Primary Blue | `#1a56db` |
| Accent Blue | `#3b82f6` |
| Hover Fill | `#eff6ff` |
| Warning Amber | `#f59e0b` |
| Critical Red | `#ef4444` |
| Font | Plus Jakarta Sans |
| Border Radius | `12px` |
| Card Shadow | `0 2px 12px rgba(26,86,219,0.08)` |

---

## 📦 Dependencies

```json
{
  "react": "^18",
  "react-dom": "^18",
  "react-router-dom": "^6",
  "recharts": "^2",
  "lucide-react": "latest",
  "vite": "^5"
}
```

---

## 🛣️ Routing

```
/              → Dashboard (Heatmap + Area List)
/analytics     → Analytics (Charts + Stats)
/chatbot       → AI Chatbot Interface
```

---

## 📍 Data Seed Reference

```
Date: 25-02-2026 | Area: T Nagar
Coordinates: 13.0418, 80.2337
Parking: 600 capacity | 488 parked | 81.33% utilization
```

---

## 🔮 Future Enhancements

- [ ] Live API integration with real IoT sensor data
- [ ] Map view using Leaflet or Google Maps
- [ ] Real AI chatbot using Anthropic / OpenAI API
- [ ] Export reports as PDF or CSV
- [ ] User authentication & role-based access
- [ ] Push notifications for critical zone alerts
- [ ] Dark mode toggle

---

## 👤 Author

Built with ❤️ for smarter urban infrastructure management.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
