import React, { useState } from 'react';
import Header from './components/layout/Header';
import Dashboard from './components/dashboard/Dashboard';
import VocabCard from './components/features/VocabCard';
import TopicVocab from './components/features/TopicVocab';
import FormatCard from './components/features/FormatCard';
import PromptGenerator from './components/features/PromptGenerator';
import Scratchpad from './components/features/Scratchpad';
import CheckList from './components/features/CheckList';
import FilterBar from './components/features/FilterBar';
import FocusTimer from './components/features/FocusTimer';
import { vocabData } from './data/vocab';
import { topicData } from './data/topics';
import { formatData } from './data/formats';
import { promptData } from './data/prompts';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  // State lifted from CheckList
  const [checklistState, setChecklistState] = useState({});

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTone, setFilterTone] = useState('all');

  const toggleCheck = (id) => {
    setChecklistState(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => {
    setChecklistState({});
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchQuery('');
    setFilterTone('all');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20 selection:bg-indigo-100 selection:text-indigo-800 relative overflow-x-hidden">

      {/* Global Background Blobs for Glassmorphism */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-indigo-200/30 rounded-full blur-[100px] mix-blend-multiply animate-blob"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-purple-200/30 rounded-full blur-[100px] mix-blend-multiply animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[60vw] h-[60vw] bg-pink-100/40 rounded-full blur-[100px] mix-blend-multiply animate-blob animation-delay-4000"></div>
      </div>

      {/* Header (Hidden in Focus Mode) */}
      <div className="relative z-50">
        <Header activeTab={activeTab} setActiveTab={handleTabChange} />
      </div>

      {/* Focus Timer Overlay (Full Screen) */}
      <AnimatePresence>
        {activeTab === 'focus' && (
          <motion.div
            key="focus-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-900"
          >
            <button
              onClick={() => setActiveTab('dashboard')}
              className="absolute top-6 right-6 z-[110] p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
              title="Exit Focus Mode"
            >
              <X size={24} />
            </button>
            <FocusTimer />
          </motion.div>
        )}
      </AnimatePresence>

      <main className={`relative z-10 max-w-7xl mx-auto p-4 md:p-6 mt-4 ${activeTab === 'focus' ? 'hidden' : ''}`}>
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <Dashboard setActiveTab={handleTabChange} />
            </motion.div>
          )}

          {activeTab === 'vocab' && (
            <motion.div
              key="vocab"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-4 text-center md:text-left">
                <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Vocab Vault</h2>
                <p className="text-slate-500 text-lg">High-scoring words matched with function and context.</p>
              </div>

              <FilterBar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                filterTone={filterTone}
                setFilterTone={setFilterTone}
              />

              {Object.entries(vocabData).map(([key, data], idx) => (
                <VocabCard
                  key={key}
                  category={key}
                  data={data}
                  index={idx}
                  filterTone={filterTone}
                  searchQuery={searchQuery}
                />
              ))}
            </motion.div>
          )}

          {activeTab === 'topics' && (
            <motion.div
              key="topics"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <TopicVocab data={topicData} />
            </motion.div>
          )}

          {activeTab === 'formats' && (
            <motion.div
              key="formats"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-8 text-center md:text-left">
                <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Format Blueprints</h2>
                <p className="text-slate-500 text-lg">Structural guides for every question type.</p>
              </div>
              {formatData.map((format, idx) => (
                <FormatCard key={format.id} format={format} index={idx} />
              ))}
            </motion.div>
          )}

          {activeTab === 'prompts' && (
            <motion.div
              key="prompts"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <PromptGenerator data={promptData} />
            </motion.div>
          )}

          {activeTab === 'scratchpad' && (
            <motion.div
              key="scratchpad"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              <Scratchpad />
            </motion.div>
          )}

          {activeTab === 'checklist' && (
            <motion.div
              key="checklist"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center min-h-[50vh]"
            >
              <CheckList
                checks={checklistState}
                onToggle={toggleCheck}
                onReset={resetChecklist}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;
