import React from 'react';
import { BookOpen, Leaf, Smartphone, Activity, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const TopicVocab = ({ data }) => {
    const getIcon = (iconName) => {
        switch (iconName) {
            case 'Leaf': return <Leaf size={24} />;
            case 'Smartphone': return <Smartphone size={24} />;
            case 'Activity': return <Activity size={24} />;
            case 'GraduationCap': return <GraduationCap size={24} />;
            default: return <BookOpen size={24} />;
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center md:text-left mb-6">
                <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Topic-Based Vocab</h2>
                <p className="text-slate-500 text-lg">Essential vocabulary categorized by common exam themes.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {data.map((topic, idx) => (
                    <motion.div
                        key={topic.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-white/70 backdrop-blur-xl p-6 rounded-2xl shadow-sm border border-white/50 hover:shadow-lg hover:bg-white/80 transition-all group"
                    >
                        <div className="flex items-center gap-3 mb-4 border-b border-slate-200/50 pb-3">
                            <div className="p-2.5 bg-indigo-50/80 rounded-xl text-indigo-600 backdrop-blur-sm group-hover:bg-indigo-100/80 transition-colors">
                                {getIcon(topic.icon)}
                            </div>
                            <h3 className="text-xl font-bold text-slate-800">{topic.title}</h3>
                        </div>

                        <div className="space-y-3">
                            {topic.words.map((word, wIdx) => (
                                <div key={wIdx} className="bg-white/50 p-3 rounded-lg border border-white/60 hover:border-indigo-200/50 transition-colors backdrop-blur-sm">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="font-bold text-slate-700">{word.text}</span>
                                        <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-indigo-100/80 text-indigo-700 backdrop-blur-sm border border-indigo-200/20">
                                            {word.tone}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 italic">"{word.example}"</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default TopicVocab;
