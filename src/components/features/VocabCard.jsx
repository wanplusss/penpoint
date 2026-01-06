import React, { useState } from 'react';
import { BookOpen, Info, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ToneBadge = ({ tone }) => {
    const colors = {
        formal: "bg-purple-100/80 text-purple-700 border-purple-200/50",
        informal: "bg-orange-100/80 text-orange-700 border-orange-200/50",
        neutral: "bg-slate-100/80 text-slate-600 border-slate-200/50",
        positive: "bg-green-100/80 text-green-700 border-green-200/50",
        negative: "bg-red-100/80 text-red-700 border-red-200/50",
        strong: "bg-blue-100/80 text-blue-700 border-blue-200/50",
    };

    const defaultColor = "bg-gray-100/80 text-gray-600 border-gray-200/50";

    return (
        <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border backdrop-blur-sm ${colors[tone] || defaultColor}`}>
            {tone}
        </span>
    );
};

const WordItem = ({ word, showExample = false }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(word.text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="group relative"
        >
            <div className="flex flex-col gap-2 p-3 bg-white/60 backdrop-blur-md border border-white/60 rounded-lg shadow-sm hover:border-indigo-300/50 transition-all hover:shadow-md hover:bg-white/80 h-full">
                {/* Header: Word + Copy Button */}
                <div className="flex justify-between items-start gap-2">
                    <div className="flex flex-col items-start gap-1">
                        <span className="font-bold text-slate-700 text-sm md:text-base leading-tight">
                            {word.text}
                        </span>
                        <ToneBadge tone={word.tone} />
                    </div>
                    <button
                        onClick={handleCopy}
                        className="text-slate-400 hover:text-indigo-600 transition-colors p-1"
                        title="Copy to clipboard"
                    >
                        {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                    </button>
                </div>

                {/* Example Section */}
                {word.example && (
                    <div className="mt-1 pt-2 border-t border-slate-200/50">
                        <p className="text-xs text-slate-500 italic leading-relaxed">
                            "{word.example}"
                        </p>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

const VocabCard = ({ category, data, index = 0, filterTone = 'all', searchQuery = '' }) => {
    // Filter Logic
    const filteredItems = data.items.map(group => {
        const filteredWords = group.words.filter(word => {
            const matchesSearch = word.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
                word.example?.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesTone = filterTone === 'all' ||
                (filterTone === 'formal' && ['formal', 'neutral', 'strong'].includes(word.tone)) ||
                (filterTone === 'informal' && ['informal', 'neutral', 'positive', 'negative'].includes(word.tone));

            return matchesSearch && matchesTone;
        });
        return { ...group, words: filteredWords };
    }).filter(group => group.words.length > 0);

    if (filteredItems.length === 0) return null;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/70 backdrop-blur-xl p-6 rounded-2xl shadow-sm border border-white/50 mb-6"
        >
            <div className="flex items-center gap-3 mb-4 border-b border-slate-200/50 pb-4">
                <div className="p-2.5 bg-indigo-50/80 rounded-xl text-indigo-600 backdrop-blur-sm">
                    <BookOpen size={20} />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-800 tracking-tight">{data.title}</h3>
                    <p className="text-xs md:text-sm text-slate-500 font-medium">{data.description}</p>
                </div>
            </div>

            <div className="space-y-6">
                {filteredItems.map((group, idx) => (
                    <div key={idx}>
                        <h4 className="font-semibold text-slate-400 text-xs uppercase tracking-wider mb-3 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                            {group.label}
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            <AnimatePresence>
                                {group.words.map((word, wIdx) => (
                                    <WordItem key={`${word.text}-${wIdx}`} word={word} />
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

export default VocabCard;
