import React from 'react';
import { UnitProgress } from '../types';
import { CheckCircle, AlertCircle, Eye, Award } from 'lucide-react';

interface MetricCardsProps {
  progress: UnitProgress;
  totalWords: number;
}

export const MetricCards: React.FC<MetricCardsProps> = ({ progress, totalWords }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6" id="metric-cards">
      {/* Seen Words Metric */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm flex items-center gap-3">
        <div className="p-2.5 bg-blue-50/80 dark:bg-blue-950/40 text-blue-500 rounded-xl">
          <Eye className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <span className="block text-xs font-semibold text-slate-400">Ko'rilgan</span>
          <strong className="text-lg md:text-xl font-extrabold text-slate-800 dark:text-white">
            {progress.seen.length} <span className="text-xs text-slate-400 font-normal">/ {totalWords}</span>
          </strong>
        </div>
      </div>

      {/* Known Words Metric */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm flex items-center gap-3">
        <div className="p-2.5 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-500 rounded-xl">
          <CheckCircle className="w-5 h-5" />
        </div>
        <div>
          <span className="block text-xs font-semibold text-slate-400">Bilaman</span>
          <strong className="text-lg md:text-xl font-extrabold text-slate-800 dark:text-white">
            {progress.known.length}
          </strong>
        </div>
      </div>

      {/* Hard Words Metric (Qiyin) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm flex items-center gap-3">
        <div className="p-2.5 bg-rose-50/80 dark:bg-rose-950/40 text-rose-500 rounded-xl">
          <AlertCircle className="w-5 h-5" />
        </div>
        <div>
          <span className="block text-xs font-semibold text-slate-400">Qiyin so'zlar</span>
          <strong className="text-lg md:text-xl font-extrabold text-slate-800 dark:text-white">
            {progress.hard.length}
          </strong>
        </div>
      </div>

      {/* Best Score Metric */}
      <div className="bg-gradient-to-br from-indigo-50/30 to-white dark:from-indigo-950/10 dark:to-slate-900 border border-indigo-100/50 dark:border-indigo-950/20 p-4 rounded-2xl shadow-sm flex items-center gap-3">
        <div className="p-2.5 bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-500 rounded-xl">
          <Award className="w-5 h-5 text-indigo-500" />
        </div>
        <div>
          <span className="block text-xs font-semibold text-indigo-400">Eng yaxshi test</span>
          <strong className="text-lg md:text-xl font-extrabold text-indigo-600 dark:text-indigo-400">
            {progress.best}%
          </strong>
        </div>
      </div>
    </div>
  );
};
