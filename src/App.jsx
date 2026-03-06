import React, { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import TopNavbar from './components/TopNavbar';
import LeftSidebar from './components/LeftSidebar';
import DashboardPage from './pages/DashboardPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ChatBotPage from './pages/ChatBotPage';
import InsightSidebar from './components/InsightSidebar';

const PAGE_VARIANTS = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
};

export default function App() {
    const [activePage, setActivePage] = useState('dashboard');
    const [activeDataset, setActiveDataset] = useState('traffic');
    const [theme, setTheme] = useState('dark');
    const [analyticsDataset, setAnalyticsDataset] = useState('traffic');

    // When "View Analytics" is clicked in InsightSidebar
    const handleViewAnalytics = useCallback(() => {
        setAnalyticsDataset(activeDataset === 'date' ? 'traffic' : activeDataset);
        setActivePage('analytics');
    }, [activeDataset]);

    // When top nav tab changes
    const handleTabChange = useCallback((tab) => {
        setActiveDataset(tab);
        setActivePage('dashboard');
    }, []);

    return (
        <div className="h-screen w-screen overflow-hidden flex flex-col" style={{ background: 'var(--bg-primary)' }}>
            {/* Top Navbar */}
            <TopNavbar
                activeTab={activeDataset}
                onTabChange={handleTabChange}
                theme={theme}
                onThemeToggle={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
            />

            {/* Body: sidebar + main + right panel */}
            <div className="flex flex-1 overflow-hidden pt-[60px]">
                {/* Left Sidebar */}
                <LeftSidebar activePage={activePage} onPageChange={setActivePage} />

                {/* Main Content Area */}
                <main className="flex-1 overflow-hidden ml-[60px] mr-64 p-3">
                    <AnimatePresence mode="wait">
                        {activePage === 'dashboard' && (
                            <motion.div key="dashboard" {...PAGE_VARIANTS} transition={{ duration: 0.2 }} className="h-full">
                                <DashboardPage
                                    activeDataset={activeDataset}
                                    onViewAnalytics={handleViewAnalytics}
                                />
                            </motion.div>
                        )}
                        {activePage === 'analytics' && (
                            <motion.div key="analytics" {...PAGE_VARIANTS} transition={{ duration: 0.2 }} className="h-full">
                                <AnalyticsPage initialDataset={analyticsDataset} />
                            </motion.div>
                        )}
                        {activePage === 'chatbot' && (
                            <motion.div key="chatbot" {...PAGE_VARIANTS} transition={{ duration: 0.2 }} className="h-full">
                                <ChatBotPage />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </main>

                {/* Right Insight Sidebar is rendered by DashboardPage itself (fixed positioned) */}
                {/* For analytics and chatbot pages, show a minimal right panel */}
                {activePage !== 'dashboard' && (
                    <aside className="fixed right-0 top-[60px] bottom-0 w-64 flex flex-col z-40 p-3 gap-3"
                        style={{ background: 'var(--bg-sidebar)', borderLeft: '1px solid var(--border-color)' }}>
                        <div className="text-xs font-bold pb-2" style={{ color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)' }}>
                            {activePage === 'analytics' ? '📊 Analytics Panel' : '🤖 AI Assistant'}
                        </div>
                        <div className="flex flex-col gap-2.5 text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                            {activePage === 'analytics' ? (
                                <>
                                    <QuickInfoCard title="How to use" items={[
                                        'Select dataset from the tabs',
                                        'Click any point on line chart to drill into pie chart',
                                        'Filter by area using the dropdown',
                                        'Export data using the Export button',
                                    ]} />
                                    <button onClick={() => setActivePage('dashboard')}
                                        className="mt-2 py-2 rounded-xl text-xs font-medium transition-all hover:brightness-110"
                                        style={{ background: 'rgba(59,130,246,0.15)', color: '#3b82f6', border: '1px solid rgba(59,130,246,0.3)' }}>
                                        ← Back to Dashboard
                                    </button>
                                </>
                            ) : (
                                <>
                                    <QuickInfoCard title="AI Capabilities (Coming Soon)" items={[
                                        'Natural language queries on CSV data',
                                        'Trend prediction & anomaly detection',
                                        'Automated alert summarization',
                                        'Cross-dataset correlation analysis',
                                    ]} />
                                    <button onClick={() => setActivePage('dashboard')}
                                        className="mt-2 py-2 rounded-xl text-xs font-medium transition-all hover:brightness-110"
                                        style={{ background: 'rgba(59,130,246,0.15)', color: '#3b82f6', border: '1px solid rgba(59,130,246,0.3)' }}>
                                        ← Back to Dashboard
                                    </button>
                                </>
                            )}
                        </div>
                    </aside>
                )}
            </div>
        </div>
    );
}

function QuickInfoCard({ title, items }) {
    return (
        <div className="rounded-xl p-3 bg-white" style={{ border: '1px solid var(--border-color)', boxShadow: '0 8px 24px rgba(0,0,0,0.04)' }}>
            <div className="text-[10px] font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{title}</div>
            <ul className="flex flex-col gap-1.5">
                {items.map((item, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                        <div className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0 bg-blue-500" />
                        <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
