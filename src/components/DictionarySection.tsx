import React from 'react';
import { Word, UnitProgress } from '../types';
import { Search, Info, Check, AlertCircle, Sparkles } from 'lucide-react';

interface DictionarySectionProps {
  words: Word[];
  progress: UnitProgress;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  unitName: string;
}

export const DictionarySection: React.FC<DictionarySectionProps> = ({
  words,
  progress,
  searchQuery,
  onSearchChange,
  unitName,
}) => {
  const filteredWords = words.filter((word) => {
    const rawQuery = searchQuery.trim().toLowerCase();
    return (
      word.english.toLowerCase().includes(rawQuery) ||
      word.uzbek.toLowerCase().includes(rawQuery)
    );
  });

  return (
    <div className="space-y-6 animate-fade-in" id="dictionary-section">
      {/* Search Input and Counts Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
            <Info className="w-4 h-4 text-indigo-500" />
            Unit so'zlari ro'yxati
          </h2>
          <span className="text-xs text-slate-400">
            {unitName} tarkibidagi barcha so'zlar jami: {words.length} ta
          </span>
        </div>

        {/* Floating search field */}
        <div className="relative w-full md:max-w-xs">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 pointer-events-none">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Qidiruv: English yoki Uzbekcha..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 dark:focus:border-indigo-500 rounded-lg outline-none transition-all placeholder:text-slate-400 text-slate-800 dark:text-slate-200"
            id="dic-search-input"
            autoComplete="off"
          />
        </div>
      </div>

      {filteredWords.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl" id="dic-empty">
          <p className="text-slate-400 text-sm">Hech qanday so'z qidiruv mezonlariga mos kelmadi.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" id="wordGrid">
          {filteredWords.map((word) => {
            const isKnown = progress.known.includes(word.id);
            const isHard = progress.hard.includes(word.id);

            return (
              <article
                key={word.id}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl flex flex-col justify-between space-y-3 shadow-sm hover:shadow-md hover:border-indigo-500/10 transition-all duration-200"
              >
                <div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-indigo-500 bg-indigo-50/60 dark:bg-indigo-950/40 px-3 py-1 rounded-full">
                      {unitName}
                    </span>
                    
                    {/* Tiny Status Badge */}
                    {isKnown && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400">
                        <Check className="w-3 h-3" />
                        Bilaman
                      </span>
                    )}
                    {isHard && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400">
                        <AlertCircle className="w-3 h-3 text-rose-500" />
                        Qiyin
                      </span>
                    )}
                    {!isKnown && !isHard && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold bg-slate-100/80 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        <Sparkles className="w-2.5 h-2.5" />
                        Yangi
                      </span>
                    )}
                  </div>

                  <div className="mt-4">
                    <h4 className="text-lg font-black text-slate-850 dark:text-white leading-tight">
                      {word.english}
                    </h4>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1 italic">
                      {word.uzbek}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
