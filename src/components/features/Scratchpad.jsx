import React, { useState, useEffect } from 'react';
import { Save, Trash2, PenLine } from 'lucide-react';

const Scratchpad = () => {
    const [notes, setNotes] = useState('');
    const [status, setStatus] = useState('');

    useEffect(() => {
        const savedNotes = localStorage.getItem('penpoint_scratchpad');
        if (savedNotes) setNotes(savedNotes);
    }, []);

    const handleSave = () => {
        localStorage.setItem('penpoint_scratchpad', notes);
        setStatus('Saved!');
        setTimeout(() => setStatus(''), 2000);
    };

    const handleClear = () => {
        if (window.confirm('Are you sure you want to clear your notes?')) {
            setNotes('');
            localStorage.removeItem('penpoint_scratchpad');
            setStatus('Cleared');
            setTimeout(() => setStatus(''), 2000);
        }
    };

    return (
        <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col">
            <div className="flex justify-between items-center mb-4 px-2">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                        <PenLine className="text-indigo-600" /> Quick-Plan Scratchpad
                    </h2>
                    <p className="text-sm text-slate-500">Jot down your essay structure or brainstorming ideas here. Auto-saves locally.</p>
                </div>
                <div className="flex items-center gap-2">
                    {status && <span className="text-sm text-green-600 font-medium animate-pulse">{status}</span>}
                    <button
                        onClick={handleClear}
                        className="p-2 text-slate-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50/50"
                        title="Clear"
                    >
                        <Trash2 size={20} />
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-indigo-600/90 text-white rounded-lg font-medium hover:bg-indigo-700/90 transition-colors flex items-center gap-2 shadow-lg shadow-indigo-200/50 backdrop-blur-sm"
                    >
                        <Save size={18} /> Save
                    </button>
                </div>
            </div>

            <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Type your plan here... e.g.&#10;Intro: Hook + Thesis&#10;Body 1: Topic Sentence...&#10;Body 2: ..."
                className="flex-grow w-full p-6 text-lg text-slate-700 leading-relaxed bg-white/60 backdrop-blur-xl border border-white/60 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none shadow-sm font-sans placeholder:text-slate-400"
                spellCheck="false"
            />
        </div>
    );
};

export default Scratchpad;
