import React from 'react';
import { RefreshCw, CheckCircle2, AlertOctagon, HelpCircle, ArrowRight } from 'lucide-react';

interface ResultsSectionProps {
  correct: number;
  wrong: number;
  percent: number;
  onPracticeHard: () => void;
  onRetake: () => void;
  hasHardWords: boolean;
}

export const ResultsSection: React.FC<ResultsSectionProps> = ({
  correct,
  wrong,
  percent,
  onPracticeHard,
  onRetake,
  hasHardWords,
}) => {
  // Score based response triggers
  const getFeedbackDetails = (score: number) => {
    if (score >= 90) {
      return {
        title: "Mukammal Natija! 🏆",
        advice: "Siz bu darsni a'lo darajada o'zlashtirdingiz. Yangi bo'limlarga dadil o'tavering!",
        color: "text-emerald-500",
        ringColor: "stroke-emerald-500"
      };
    }
    if (score >= 75) {
      return {
        title: "Yaxshi Natija! 👍",
        advice: "Kamchiliklar deyarli yo'q. Faqat belgilangan qiyin so'zlarni bir karra takrorlang va yana urinib ko'ring.",
        color: "text-indigo-500",
        ringColor: "stroke-indigo-500"
      };
    }
    if (score >= 55) {
      return {
        title: "Qoniqarli ✍️",
        advice: "Yomon emas, ammo so'zlar xotirangizda mustahkam qolishi uchun Cardlarda yana bir bor o'qib chiqishingiz foydali.",
        color: "text-amber-500",
        ringColor: "stroke-amber-400"
      };
    }
    return {
      title: "Harakat qiling! 💪",
      advice: "Xavotirlanmang! Shoshmasdan cardlardan yana 10-15 ta so'zni diqqat bilan yodlang va qaytadan urinib ko'ring.",
      color: "text-rose-500",
      ringColor: "stroke-rose-500"
    };
  };

  const feed = getFeedbackDetails(percent);
  const total = correct + wrong;

  // Gauge calculations for stroke-dasharray
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div className="space-y-6 animate-fade-in" id="results-section">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Score Meter Gauge */}
        <div className="md:col-span-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl flex flex-col items-center justify-center text-center shadow-xl shadow-slate-200/20 dark:shadow-none relative">
          
          {/* SVG Circular Graph representation */}
          <div className="relative w-44 h-44 mb-4">
            <svg className="w-full h-full transform -rotate-90">
              {/* Grid Background circle */}
              <circle
                cx="88"
                cy="88"
                r={radius}
                className="stroke-slate-50 dark:stroke-slate-800/80 fill-none"
                strokeWidth="10"
              />
              {/* Colored score fill stroke */}
              <circle
                cx="88"
                cy="88"
                r={radius}
                className={`fill-none transition-all duration-1000 ease-out ${feed.ringColor}`}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center select-none">
              <span className="text-3xl sm:text-4xl font-black text-slate-800 dark:text-white">{percent}%</span>
              <span className="text-[10px] uppercase font-bold text-slate-400">ko'rsatkich</span>
            </div>
          </div>

          <h3 className={`text-xl font-black tracking-tight ${feed.color}`}>
            {feed.title}
          </h3>
          <p className="text-sm text-slate-400 mt-2 max-w-xs">{feed.advice}</p>
        </div>

        {/* Right Side: Detailed Statistics */}
        <div className="md:col-span-7 flex flex-col justify-between space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl shadow-xl shadow-slate-200/20 dark:shadow-none space-y-4 flex-1">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Natija tafsilotlari
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Toplam */}
              <div className="p-3.5 bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-850 rounded-2xl space-y-0.5">
                <span className="text-xs text-slate-400 font-bold block">Savollar</span>
                <strong className="text-lg text-slate-800 dark:text-slate-200 font-extrabold block">{total} ta</strong>
              </div>

              {/* To'g'ri */}
              <div className="p-3.5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl space-y-0.5">
                <span className="text-xs text-emerald-500 font-bold block">Xatosiz</span>
                <strong className="text-lg text-emerald-600 dark:text-emerald-400 font-extrabold block">{correct} ta</strong>
              </div>

              {/* Noto'g'ri */}
              <div className="p-3.5 bg-rose-500/5 border border-rose-500/10 rounded-2xl space-y-0.5">
                <span className="text-xs text-rose-500 font-bold block">Xatolar</span>
                <strong className="text-lg text-rose-600 dark:text-rose-400 font-extrabold block">{wrong} ta</strong>
              </div>
            </div>

            {/* Quick coaching info item */}
            <div className="p-3 bg-indigo-50/60 dark:bg-indigo-950/20 rounded-xl border border-indigo-150/20 dark:border-indigo-900/30 text-xs text-indigo-600 dark:text-indigo-400 flex items-start gap-2">
              <HelpCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p className="leading-relaxed">
                Unit testi har doim English-Uzbek va Uzbek-English aralash shaklda tushadi! Qiyin deb bosilgan yoki noto'g'ri topilgan so'zlar test davomida keyingi safar avtomatik mustahkamlash uchun so'raladi.
              </p>
            </div>
          </div>

          {/* Action buttons list */}
          <div className="flex flex-col sm:flex-row gap-3">
            {hasHardWords ? (
              <button
                onClick={onPracticeHard}
                className="flex-1 min-h-[46px] bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl py-3 px-4 shadow-lg shadow-indigo-500/15 duration-100 flex items-center justify-center gap-2 text-sm"
                type="button"
              >
                Qiyin so'zlarni takrorlash
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 text-xs text-slate-400 rounded-xl flex items-center justify-center text-center font-semibold select-none">
                Ushbu unitda hozircha qiyin so'zlar aniqlanmadi 🎉
              </div>
            )}

            <button
              onClick={onRetake}
              className="min-h-[46px] bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl py-3 px-6 duration-100 flex items-center justify-center gap-1.5 text-sm"
              type="button"
            >
              <RefreshCw className="w-4 h-4" />
              Testni qaytadan boshlash
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
