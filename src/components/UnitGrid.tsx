import React from 'react';
import { vocabularyData, allWords } from '../data';
import { UnitProgress } from '../types';
import { Award, BookOpen, ChevronRight, Play } from 'lucide-react';

interface UnitGridProps {
  progressRecord: Record<string, UnitProgress>;
  onSelectUnit: (unitName: string) => void;
}

export const getUnitLevel = (bestScore: number) => {
  if (bestScore >= 90) {
    return {
      title: "Excellent",
      bgColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      description: "Yaxshi o'zlashtirildi!"
    };
  }
  if (bestScore >= 75) {
    return {
      title: "Yaxshi",
      bgColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      description: "Yaxshi natija."
    };
  }
  if (bestScore >= 55) {
    return {
      title: "O'rtacha",
      bgColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
      description: "Takrorlash tavsiya etiladi."
    };
  }
  if (bestScore > 0) {
    return {
      title: "Boshlang'ich",
      bgColor: "bg-rose-500/10 text-rose-400 border-rose-500/20",
      description: "Ko'proq mustahkamlang."
    };
  }
  return {
    title: "Yangi",
    bgColor: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    description: "Hali boshlanmagan unumli reja."
  };
};

export const UnitGrid: React.FC<UnitGridProps> = ({ progressRecord, onSelectUnit }) => {
  const overallCount = allWords.length;

  return (
    <div className="space-y-8 animate-fade-in" id="unit-grid-container">
      {/* Welcome Banner and Stats Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <div className="lg:col-span-2 bg-gradient-to-r from-slate-900 to-indigo-950 dark:from-slate-900 dark:to-indigo-950 p-6 rounded-2xl border border-indigo-500/10 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Beginner Vocabulary</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-white">
              Unit tanlang va o'rganishni boshlang!
            </h1>
            <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-xl leading-relaxed">
              Ingliz tili so'z boyligingizni oshiring. Har bir unit uchun so'zlar ro'yxati, interaktiv cardlar, moslashuvchan testlar va natijalarni kuzatib borish imkoni mavjud.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex items-center gap-2 bg-white/5 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10 text-xs text-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Uzbekcha tarjimalar to'liq o'rnatilgan
            </div>
            <div className="flex items-center gap-2 bg-white/5 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10 text-xs text-slate-200">
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
              Qiyin so'zlar testda takrorlanadi
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-6 flex flex-col justify-center items-center text-center shadow-lg relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl" />
          <div className="absolute -left-6 -top-6 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl" />
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-full mb-3">
            <BookOpen className="w-6 h-6" />
          </div>
          <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Umumiy baza</span>
          <strong className="text-4xl sm:text-5xl font-black mt-1 text-emerald-400">{overallCount}</strong>
          <span className="text-xs text-slate-400 mt-1">foydali so'zlar va iboralar</span>
        </div>
      </div>

      {/* Grid of study units */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-500" />
          Mavjud darslik bo'limlari
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="unitGrid">
          {vocabularyData.map((unitObj) => {
            const progress = progressRecord[unitObj.unit] || { seen: [], known: [], hard: [], best: 0, attempts: 0 };
            const unitLevel = getUnitLevel(progress.best);
            const wordsCount = unitObj.words.length;

            return (
              <button
                key={unitObj.unit}
                onClick={() => onSelectUnit(unitObj.unit)}
                className="group relative flex flex-col justify-between p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 hover:border-indigo-400 dark:hover:border-indigo-500 rounded-3xl text-left transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/30 dark:shadow-none hover:-translate-y-0.5"
                type="button"
                id={`btn-unit-${unitObj.unit.toLowerCase().replace(' ', '-')}`}
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {unitObj.unit}
                    </span>
                    <span className="px-3 py-1 bg-indigo-50/60 dark:bg-indigo-950/40 text-xs font-bold rounded-full text-indigo-600 dark:text-indigo-400">
                      {wordsCount} ta so'z
                    </span>
                  </div>

                  {/* Best test score indicator */}
                  <div className="space-y-1.5 mt-4">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Eng yaxshi natija:</span>
                      <strong className="text-slate-700 dark:text-slate-200">{progress.best}%</strong>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-850 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full transition-all duration-500"
                        style={{ width: `${progress.best}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-50 dark:border-slate-800/60 mt-5 pt-4 w-full">
                  <span className={`px-3 py-1 text-xs font-bold rounded-full border ${unitLevel.bgColor}`}>
                    {unitLevel.title}
                  </span>
                  <span className="text-xs font-bold text-slate-400 flex items-center gap-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    O'rganish
                    <ChevronRight className="w-4 h-4 translate-x-0 group-hover:translate-x-0.5 duration-150" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
