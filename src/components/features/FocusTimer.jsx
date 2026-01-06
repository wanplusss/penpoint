import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, MonitorX, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FocusTimer = () => {
    // Settings
    const [workDuration, setWorkDuration] = useState(25);
    const [breakDuration, setBreakDuration] = useState(5);

    // Timer State
    const [timeLeft, setTimeLeft] = useState(workDuration * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('work'); // 'work' or 'break'
    const [showSettings, setShowSettings] = useState(false);

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prevTime) => prevTime - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            // Optional: Play sound
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    // Handle Mode Switch
    const switchMode = (newMode) => {
        setMode(newMode);
        setIsActive(false);
        setTimeLeft((newMode === 'work' ? workDuration : breakDuration) * 60);
    };

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft((mode === 'work' ? workDuration : breakDuration) * 60);
    };

    const updateDuration = (type, value) => {
        const newVal = Math.max(1, Math.min(90, value));
        if (type === 'work') {
            setWorkDuration(newVal);
            if (mode === 'work' && !isActive) setTimeLeft(newVal * 60);
        } else {
            setBreakDuration(newVal);
            if (mode === 'break' && !isActive) setTimeLeft(newVal * 60);
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const totalTime = (mode === 'work' ? workDuration : breakDuration) * 60;
    const progress = ((totalTime - timeLeft) / totalTime) * 100;
    const bgColor = mode === 'work' ? 'bg-indigo-900' : 'bg-emerald-900';
    const accentColor = mode === 'work' ? 'text-indigo-400' : 'text-emerald-400';
    const ringColor = mode === 'work' ? 'text-indigo-500' : 'text-emerald-500';

    return (
        <motion.div
            layout
            className={`fixed inset-0 z-50 flex flex-col items-center justify-center text-white transition-colors duration-700 ${bgColor}`}
        >
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[128px] opacity-20 ${mode === 'work' ? 'bg-purple-500' : 'bg-green-500'}`}></div>
                <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[128px] opacity-20 ${mode === 'work' ? 'bg-indigo-500' : 'bg-emerald-500'}`}></div>
            </div>

            <div className="relative z-10 flex flex-col items-center w-full max-w-4xl px-4">

                {/* Status Chip */}
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className={`mb-12 px-6 py-2 rounded-full backdrop-blur-md bg-white/10 border border-white/10 flex items-center gap-2 ${accentColor} font-bold tracking-wider uppercase text-sm`}
                >
                    {mode === 'work' ? <MonitorX size={16} /> : <Coffee size={16} />}
                    {mode === 'work' ? 'Focus Mode' : 'Break Time'}
                </motion.div>

                {/* Timer UI */}
                <div className="relative mb-16">
                    {/* SVG Progress Ring */}
                    <svg className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] transform -rotate-90">
                        <circle
                            cx="50%" cy="50%" r="45%"
                            stroke="currentColor" strokeWidth="4"
                            fill="transparent"
                            className="text-white/5"
                        />
                        <circle
                            cx="50%" cy="50%" r="45%"
                            stroke="currentColor" strokeWidth="12"
                            fill="transparent"
                            strokeDasharray="283%" // Simplified approximation for responsive radius
                            pathLength="100"
                            strokeDashoffset={100 - progress}
                            strokeLinecap="round"
                            className={`${ringColor} transition-all duration-1000 ease-linear`}
                        />
                    </svg>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-[8rem] md:text-[12rem] font-bold tracking-tighter tabular-nums leading-none font-mono">
                            {formatTime(timeLeft)}
                        </span>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-8 mb-12">
                    <button
                        onClick={resetTimer}
                        className="p-4 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-all"
                        title="Reset"
                    >
                        <RotateCcw size={32} />
                    </button>

                    <button
                        onClick={() => setIsActive(!isActive)}
                        className={`
                   w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl transition-transform active:scale-95
                   ${mode === 'work' ? 'bg-indigo-500 hover:bg-indigo-400' : 'bg-emerald-500 hover:bg-emerald-400'}
                `}
                    >
                        {isActive ? <Pause size={40} fill="currentColor" /> : <Play size={40} fill="currentColor" className="ml-2" />}
                    </button>

                    <div className="relative group">
                        <button
                            onClick={() => setShowSettings(!showSettings)}
                            className="p-4 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-all"
                        >
                            <span className="text-sm font-bold">SET</span>
                        </button>

                        {/* Popover Settings */}
                        <AnimatePresence>
                            {showSettings && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 bg-white text-slate-900 p-6 rounded-2xl shadow-xl w-64 text-center"
                                >
                                    <h4 className="font-bold text-slate-800 mb-4">Timer Settings</h4>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-xs text-slate-500 uppercase font-bold block mb-1">Focus (min)</label>
                                            <input
                                                type="number" value={workDuration} onChange={(e) => updateDuration('work', +e.target.value)}
                                                className="w-20 text-center p-2 bg-slate-100 rounded-lg font-bold"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs text-slate-500 uppercase font-bold block mb-1">Break (min)</label>
                                            <input
                                                type="number" value={breakDuration} onChange={(e) => updateDuration('break', +e.target.value)}
                                                className="w-20 text-center p-2 bg-slate-100 rounded-lg font-bold"
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Mode Switcher Footer */}
                <div className="flex gap-4">
                    <button onClick={() => switchMode('work')} className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${mode === 'work' ? 'bg-white/20 text-white' : 'text-white/40 hover:text-white'}`}>
                        Focus Mode
                    </button>
                    <button onClick={() => switchMode('break')} className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${mode === 'break' ? 'bg-white/20 text-white' : 'text-white/40 hover:text-white'}`}>
                        Short Break
                    </button>
                </div>

            </div>
        </motion.div>
    );
};

export default FocusTimer;
