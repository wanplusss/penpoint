import React, { useState } from 'react';
import { Shuffle, FileText, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PromptGenerator = ({ data }) => {
    const [currentPrompt, setCurrentPrompt] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = ['all', ...Object.keys(data)];

    const generatePrompt = () => {
        let pool = [];
        if (selectedCategory === 'all') {
            Object.values(data).forEach(arr => pool.push(...arr));
        } else {
            pool = data[selectedCategory] || [];
        }

        if (pool.length > 0) {
            const randomIdx = Math.floor(Math.random() * pool.length);
            setCurrentPrompt(pool[randomIdx]);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="text-center">
                <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Practice Prompts</h2>
                <p className="text-slate-500 text-lg">Generate realistic exam questions to practice your writing.</p>
            </div>

            <div className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-lg border border-white/50 ring-1 ring-white/50">
                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-2 justify-center mb-8">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-semibold capitalize transition-all backdrop-blur-sm ${selectedCategory === cat
                                    ? 'bg-indigo-600/90 text-white shadow-md'
                                    : 'bg-white/40 text-slate-500 hover:bg-white/60 border border-white/40'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Prompt Display */}
                <div className="min-h-[200px] flex items-center justify-center mb-8 bg-white/50 rounded-2xl p-6 border-2 border-dashed border-slate-300/50 relative overflow-hidden backdrop-blur-sm">
                    <AnimatePresence mode="wait">
                        {currentPrompt ? (
                            <motion.div
                                key={currentPrompt}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="text-center"
                            >
                                <FileText className="mx-auto text-indigo-400 mb-4" size={48} />
                                <p className="text-xl md:text-2xl font-medium text-slate-800 leading-relaxed font-serif">
                                    "{currentPrompt}"
                                </p>
                            </motion.div>
                        ) : (
                            <div className="text-center text-slate-400">
                                <Sparkles className="mx-auto mb-2 opacity-50" size={32} />
                                <p>Click generate to start practicing</p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Generate Button */}
                <button
                    onClick={generatePrompt}
                    className="w-full py-4 bg-indigo-600/90 hover:bg-indigo-700/90 active:scale-95 transition-all rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2 shadow-xl shadow-indigo-200/50 backdrop-blur-sm"
                >
                    <Shuffle size={20} /> Generate New Prompt
                </button>
            </div>
        </div>
    );
};

export default PromptGenerator;
