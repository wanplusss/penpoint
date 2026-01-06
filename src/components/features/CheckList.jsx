import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Circle } from 'lucide-react';

const CheckList = ({ checks, onToggle, onReset }) => {

    const sections = [
        {
            title: "1. Planning (5 mins)",
            items: [
                { id: 'q_analysis', text: "Did I analyze the question requirements?" },
                { id: 'format', text: "Is my format correct (Email/Essay/Article)?" },
                { id: 'points', text: "Do I have at least 3 main points?" },
            ]
        },
        {
            title: "2. Drafting (30 mins)",
            items: [
                { id: 'vocab', text: "Did I use at least 5 high-scoring words?" },
                { id: 'connectors', text: "Are my paragraphs linked (Moreover, However)?" },
                { id: 'elaboration', text: "Is every point elaborated with examples?" },
            ]
        },
        {
            title: "3. Checking (5 mins)",
            items: [
                { id: 'grammar', text: "Check: Tenses (Past/Present consistency)" },
                { id: 'spelling', text: "Check: Spelling errors" },
                { id: 'punctuation', text: "Check: Commas and full stops" },
            ]
        }
    ];

    const totalItems = sections.reduce((acc, sec) => acc + sec.items.length, 0);
    const checkedCount = Object.values(checks).filter(Boolean).length;
    const progress = Math.round((checkedCount / totalItems) * 100);

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Pre-Flight Checklist</h2>
                <p className="text-lg text-slate-500">Don't hand in your paper until these are ticked.</p>
            </div>

            {/* Progress Bar */}
            <div className="bg-white/70 backdrop-blur-xl p-6 rounded-3xl shadow-lg border border-white/50 mb-8 sticky top-24 z-20">
                <div className="flex justify-between items-end mb-2">
                    <span className="font-bold text-slate-700">Progress</span>
                    <span className="text-2xl font-black text-indigo-600">{progress}%</span>
                </div>
                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
            </div>

            <div className="space-y-6">
                {sections.map((section, sIdx) => (
                    <motion.div
                        key={sIdx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: sIdx * 0.1 }}
                        className="bg-white/60 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-sm"
                    >
                        <h3 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200/50">{section.title}</h3>
                        <div className="space-y-3">
                            {section.items.map((item) => (
                                <div
                                    key={item.id}
                                    onClick={() => onToggle(item.id)}
                                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/60 cursor-pointer transition-all group"
                                >
                                    <div className={`
                      w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors
                      ${checks[item.id] ? 'bg-indigo-500 border-indigo-500' : 'border-slate-300 group-hover:border-indigo-400'}
                   `}>
                                        <AnimatePresence>
                                            {checks[item.id] && (
                                                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                                                    <Check size={14} className="text-white" strokeWidth={3} />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                    <span className={`text-base font-medium transition-colors ${checks[item.id] ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                                        {item.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-8 text-center">
                <button
                    onClick={onReset}
                    className="text-slate-400 hover:text-red-500 text-sm font-semibold underline decoration-2 underline-offset-4 decoration-transparent hover:decoration-red-200 transition-all"
                >
                    Reset Checklist
                </button>
            </div>

        </div>
    );
};

export default CheckList;
