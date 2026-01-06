import React from 'react';
import { PenTool, Layout, BookOpen, FileText, CheckCircle, Clock, Hash, Shuffle, PenLine } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = ({ activeTab, setActiveTab }) => {
    const tabs = [
        { id: 'dashboard', label: 'Dashboard', icon: Layout },
        { id: 'vocab', label: 'Vocab', icon: BookOpen },
        { id: 'topics', label: 'Topic Lists', icon: Hash },
        { id: 'formats', label: 'Blueprints', icon: FileText },
        { id: 'prompts', label: 'Prompts', icon: Shuffle },
        { id: 'scratchpad', label: 'Scratchpad', icon: PenLine },
        { id: 'checklist', label: 'Checklist', icon: CheckCircle },
        { id: 'focus', label: 'Focus Timer', icon: Clock },
    ];

    if (activeTab === 'focus') return null;

    return (
        <>
            <header className="bg-white/70 backdrop-blur-xl border-b border-white/40 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
                    <div
                        className="flex items-center gap-2 text-indigo-600 cursor-pointer group"
                        onClick={() => setActiveTab('dashboard')}
                    >
                        <motion.div
                            whileHover={{ rotate: 15, scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="bg-indigo-600/90 text-white p-2 rounded-xl shadow-sm group-hover:shadow-indigo-200 transition-shadow backdrop-blur-sm"
                        >
                            <PenTool size={20} strokeWidth={2.5} />
                        </motion.div>
                        <span className="text-xl font-bold tracking-tight text-slate-800">
                            Penpoint
                        </span>
                    </div>

                    <span className="bg-white/50 backdrop-blur-md text-slate-500 text-xs px-2.5 py-1 rounded-full font-medium border border-white/60 hidden sm:block">
                        SPM 1119 Companion
                    </span>
                </div>
            </header>

            {/* Navigation - Scrollable */}
            <div className="bg-white/60 backdrop-blur-xl border-b border-white/40 sticky top-16 z-40 shadow-sm/50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex overflow-x-auto gap-2 md:gap-4 py-3 no-scrollbar mask-gradient">
                        {tabs.map((tab) => {
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`
                    relative flex items-center gap-2 px-3 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap outline-none
                    ${isActive ? 'text-indigo-700' : 'text-slate-600 hover:text-indigo-600 hover:bg-white/50'}
                  `}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute inset-0 bg-indigo-50/80 backdrop-blur-sm rounded-full border border-indigo-100/50"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <div className="relative z-10 flex items-center gap-2">
                                        <tab.icon size={16} className={isActive ? "text-indigo-600" : ""} />
                                        {tab.label}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Header;
