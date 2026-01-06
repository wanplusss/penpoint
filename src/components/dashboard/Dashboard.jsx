import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = ({ setActiveTab }) => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Hero Section */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-xl shadow-indigo-100/50 border border-white/50 relative overflow-hidden ring-1 ring-white/50">
                <div className="relative z-10">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-black mb-6 tracking-tight text-slate-800"
                    >
                        Ready to Ace <br /> Your Writing?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-600 max-w-2xl text-lg md:text-xl leading-relaxed mb-8 font-medium"
                    >
                        Penpoint is your ultimate SPM 1119 companion. Access high-scoring vocabulary, master essay structures, and double-check your work before you write.
                    </motion.p>
                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveTab('vocab')}
                        className="bg-indigo-600/90 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-lg shadow-indigo-200/50 backdrop-blur-sm"
                    >
                        Start Browsing Vocab <ArrowRight size={20} />
                    </motion.button>
                </div>
                {/* Decorative Background Element */}
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-indigo-300 opacity-20 rounded-full blur-[80px] pointer-events-none mix-blend-multiply"></div>
                <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-purple-300 opacity-20 rounded-full blur-[80px] pointer-events-none mix-blend-multiply"></div>
            </div>

            {/* Info Cards */}
            <div className="grid md:grid-cols-3 gap-6">
                {[
                    {
                        num: "1", color: "emerald", title: "Part 1: Short Message",
                        desc: "Email style. 80 words. Focus on tone, conciseness, and answering the 3 specific prompts directly."
                    },
                    {
                        num: "2", color: "blue", title: "Part 2: Guided Writing",
                        desc: "Standard essay. 125-150 words. Focus on elaboration, examples, and linking ideas logically."
                    },
                    {
                        num: "3", color: "amber", title: "Part 3: Extended Writing",
                        desc: "Article, Review, Report, or Story. 200-250 words. Mastery of format and ambitious vocabulary is key."
                    }
                ].map((item, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + (idx * 0.1) }}
                        className={`
              bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300
              hover:border-${item.color}-200 group
            `}
                    >
                        <div className={`
              w-12 h-12 bg-${item.color}-50 text-${item.color}-600 rounded-xl flex items-center justify-center mb-4 font-bold text-xl
              group-hover:bg-${item.color}-100 transition-colors
            `}>
                            {item.num}
                        </div>
                        <h3 className="font-bold text-xl mb-3 text-slate-800">{item.title}</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
