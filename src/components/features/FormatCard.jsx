import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FileText, LayoutTemplate } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FormatCard = ({ format, index = 0 }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/70 backdrop-blur-xl mb-4 rounded-2xl border border-white/50 shadow-sm overflow-hidden"
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-white/40 transition-colors"
            >
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-indigo-100/80 text-indigo-600 backdrop-blur-sm">
                        <LayoutTemplate size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-800">{format.title}</h3>
                        <p className="text-sm text-slate-500 font-medium">{format.tone}</p>
                    </div>
                </div>
                <div className="text-slate-400">
                    {isOpen ? <ChevronUp /> : <ChevronDown />}
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-slate-200/50 bg-white/30 backdrop-blur-md"
                    >
                        <div className="p-6 space-y-6">
                            {/* Structure Section */}
                            <div>
                                <h4 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
                                    <FileText size={18} className="text-indigo-500" /> Structure
                                </h4>
                                <ul className="space-y-2">
                                    {format.structure.map((item, idx) => (
                                        <li key={idx} className="flex gap-3 text-sm text-slate-600 bg-white/60 p-3 rounded-lg border border-white/60 backdrop-blur-sm">
                                            <span className="font-bold text-indigo-600 min-w-[24px]">{idx + 1}.</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Tips Section */}
                            <div>
                                <h4 className="font-bold text-slate-700 mb-3">💡 Pro Tips</h4>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {format.tips.map((tip, idx) => (
                                        <div key={idx} className="bg-yellow-50/60 p-3 rounded-lg border border-yellow-100/50 text-sm text-yellow-800 backdrop-blur-sm">
                                            • {tip}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default FormatCard;
