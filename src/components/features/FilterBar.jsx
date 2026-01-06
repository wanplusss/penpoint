import React from 'react';
import { Search, Filter } from 'lucide-react';

const FilterBar = ({ searchQuery, setSearchQuery, filterTone, setFilterTone }) => {
    return (
        <div className="bg-white/70 backdrop-blur-lg p-4 rounded-xl border border-white/50 shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between sticky top-32 z-30">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                    type="text"
                    placeholder="Search words, idioms, or contexts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white/50 border border-white/60 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400 backdrop-blur-sm"
                />
            </div>

            {/* Tone Filters */}
            <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto no-scrollbar">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider hidden md:block">
                    <Filter size={12} className="inline mr-1" />
                    Filter:
                </span>
                {[
                    { id: 'all', label: 'All' },
                    { id: 'formal', label: 'Formal (Essay)' },
                    { id: 'informal', label: 'Informal (Email)' }
                ].map(filter => (
                    <button
                        key={filter.id}
                        onClick={() => setFilterTone(filter.id)}
                        className={`
                    whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all backdrop-blur-sm
                    ${filterTone === filter.id
                                ? 'bg-indigo-50/80 border-indigo-200/50 text-indigo-700 shadow-sm'
                                : 'bg-white/40 border-white/60 text-slate-500 hover:border-slate-300/50 hover:bg-white/60'
                            }
                `}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default FilterBar;
