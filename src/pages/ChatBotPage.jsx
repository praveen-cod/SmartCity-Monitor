import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BotMessageSquare, Send, User, Sparkles, Car, Droplets, Zap, ParkingSquare } from 'lucide-react';

const SUGGESTIONS = [
    { text: 'Show critical traffic zones', icon: Car, color: '#3b82f6' },
    { text: 'Summarize today\'s water usage', icon: Droplets, color: '#06b6d4' },
    { text: 'Which area has highest parking utilization?', icon: ParkingSquare, color: '#8b5cf6' },
    { text: 'Show power overload patterns', icon: Zap, color: '#f59e0b' },
];

const INITIAL_MESSAGES = [
    {
        id: 1,
        role: 'assistant',
        text: 'Hello! I\'m your Smart City AI Assistant. I can analyze utilization data across traffic, water, power, and parking datasets. How can I help you today?',
        time: '00:40',
    },
    {
        id: 2,
        role: 'assistant',
        text: '💡 Try asking me about critical zones, utilization trends, or get recommendations for specific areas in Chennai.',
        time: '00:40',
    },
];

function MessageBubble({ msg }) {
    const isUser = msg.role === 'user';
    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`flex gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
        >
            {/* Avatar */}
            <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{
                    background: isUser
                        ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
                        : 'linear-gradient(135deg, #06b6d4, #10b981)',
                }}>
                {isUser ? <User size={13} color="white" /> : <BotMessageSquare size={13} color="white" />}
            </div>

            {/* Bubble */}
            <div className={`max-w-[75%] flex flex-col gap-1 ${isUser ? 'items-end' : 'items-start'}`}>
                <div className="px-3 py-2.5 rounded-2xl text-xs leading-relaxed shadow-sm"
                    style={{
                        background: isUser
                            ? 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1))'
                            : 'var(--bg-card)',
                        border: isUser
                            ? '1px solid rgba(59,130,246,0.2)'
                            : '1px solid var(--border-color)',
                        color: 'var(--text-primary)',
                        borderRadius: isUser ? '18px 4px 18px 18px' : '4px 18px 18px 18px',
                    }}>
                    {msg.text}
                </div>
                <div className="text-[9px] px-1" style={{ color: 'var(--text-secondary)' }}>{msg.time}</div>
            </div>
        </motion.div>
    );
}

export default function ChatBotPage() {
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const endRef = useRef(null);

    const getTime = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

    const sendMessage = (text) => {
        if (!text.trim()) return;
        const userMsg = { id: Date.now(), role: 'user', text, time: getTime() };
        setMessages((prev) => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulated AI response
        setTimeout(() => {
            setIsTyping(false);
            const response = generateResponse(text);
            setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'assistant', text: response, time: getTime() }]);
        }, 1400);
    };

    const generateResponse = (query) => {
        const q = query.toLowerCase();
        if (q.includes('traffic')) return '🚗 Based on the latest traffic data, T Nagar and Velachery are showing high utilization (80–95%). I recommend activating alternate route diversion protocols for these areas during peak hours.';
        if (q.includes('water')) return '💧 Current water utilization shows Anna Nagar and Adyar approaching high thresholds. Average utilization across 15 monitored zones is 71%. Recommend reviewing distribution pipelines in high-load zones.';
        if (q.includes('parking')) return '🅿️ Parking utilization is critical in T Nagar (106%) and high in Mylapore (88%). Consider opening overflow facilities and enabling dynamic parking guidance signs.';
        if (q.includes('power') || q.includes('overload')) return '⚡ Power grid analysis shows Guindy and Ambattur near peak load capacity. Immediate load balancing recommended. Consider scheduling non-critical industrial loads to off-peak hours.';
        if (q.includes('critical') || q.includes('highest')) return '⚠️ Current critical zones across all datasets: Traffic – T Nagar (94%), Water – Anna Nagar (87%), Power – Guindy (102%), Parking – T Nagar (106%). Urgent attention required for Power Guindy.';
        return '📊 I\'ve analyzed the latest Smart City data. For detailed insights on specific zones or datasets, try asking about traffic, water, power, or parking in any area of Chennai. You can also ask me to compare utilization across multiple zones!';
    };

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    return (
        <div className="flex flex-col h-full rounded-2xl overflow-hidden bg-white"
            style={{ border: '1px solid var(--border-color)', boxShadow: '0 8px 24px rgba(0,0,0,0.04)' }}>

            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 flex-shrink-0"
                style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #06b6d4, #3b82f6)', boxShadow: '0 4px 12px rgba(59,130,246,0.3)' }}>
                    <BotMessageSquare size={18} color="white" />
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>CityMind AI</span>
                        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-white"
                            style={{ border: '1px solid rgba(16,185,129,0.2)' }}>
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[9px] font-semibold text-emerald-600">Online</span>
                        </div>
                    </div>
                    <div className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>Smart City Intelligence Assistant</div>
                </div>
                <div className="ml-auto flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white"
                    style={{ border: '1px solid rgba(139,92,246,0.2)' }}>
                    <Sparkles size={11} color="#8b5cf6" />
                    <span className="text-[10px] font-medium" style={{ color: '#8b5cf6' }}>AI Powered</span>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
                {messages.map((msg) => <MessageBubble key={msg.id} msg={msg} />)}

                {/* Typing indicator */}
                <AnimatePresence>
                    {isTyping && (
                        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                            className="flex gap-2.5">
                            <div className="w-7 h-7 rounded-full flex items-center justify-center"
                                style={{ background: 'linear-gradient(135deg, #06b6d4, #10b981)' }}>
                                <BotMessageSquare size={13} color="white" />
                            </div>
                            <div className="px-3 py-2.5 rounded-2xl flex items-center gap-1"
                                style={{ background: '#1e2130', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '4px 18px 18px 18px' }}>
                                {[0, 1, 2].map((i) => (
                                    <div key={i} className="w-1.5 h-1.5 rounded-full animate-bounce"
                                        style={{ background: '#06b6d4', animationDelay: `${i * 0.15}s` }} />
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
                <div ref={endRef} />
            </div>

            {/* Suggestions */}
            <div className="px-4 py-2 flex gap-2 overflow-x-auto flex-shrink-0"
                style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
                {SUGGESTIONS.map(({ text, icon: Icon, color }) => (
                    <button key={text} onClick={() => sendMessage(text)}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[10px] font-medium flex-shrink-0 whitespace-nowrap transition-all hover:brightness-95 bg-white"
                        style={{ color, border: `1px solid ${color}30` }}>
                        <Icon size={10} />
                        {text}
                    </button>
                ))}
            </div>

            {/* Input */}
            <div className="px-3 py-3 flex-shrink-0" style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white shadow-sm"
                    style={{ border: '1px solid var(--border-color)' }}>
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                        placeholder="Ask about utilization, critical zones, recommendations..."
                        className="flex-1 text-xs outline-none"
                        style={{ background: 'transparent', color: 'var(--text-primary)' }}
                    />
                    <button
                        onClick={() => sendMessage(input)}
                        disabled={!input.trim()}
                        className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:brightness-110 disabled:opacity-30"
                        style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)' }}
                    >
                        <Send size={12} color="white" />
                    </button>
                </div>
                <div className="text-[9px] text-center mt-1.5" style={{ color: 'var(--text-secondary)' }}>
                    AI responses are generated for demo purposes • Real AI integration coming soon
                </div>
            </div>
        </div>
    );
}
