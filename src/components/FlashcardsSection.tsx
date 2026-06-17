import React from 'react';
import { Word } from '../types';
import { ChevronLeft, ChevronRight, HelpCircle, Shuffle, CheckCircle2, AlertTriangle, GraduationCap } from 'lucide-react';

interface FlashcardsSectionProps {
  words: Word[];
  cardIndex: number;
  cardOrder: number[];
  hardPractice: boolean;
  onPrev: () => void;
  onNext: () => void;
  onShuffle: () => void;
  onMarkKnown: (word: Word) => void;
  onMarkHard: (word: Word) => void;
  onStartQuiz: () => void;
  isAllSeen: boolean;
}

export const FlashcardsSection: React.FC<FlashcardsSectionProps> = ({
  words,
  cardIndex,
  cardOrder,
  hardPractice,
  onPrev,
  onNext,
  onShuffle,
  onMarkKnown,
  onMarkHard,
  onStartQuiz,
  isAllSeen,
}) => {
  if (!words.length || !cardOrder.length) {
    return (
      <div className="text-center py-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl" id="empty-cards">
        <HelpCircle className="w-12 h-12 mx-auto text-amber-500 mb-2" />
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Bunday so'zlar topilmadi</h3>
        <p className="text-slate-400 text-sm mt-1">Sizda hali belgilangan qiyin so'zlar yo'q bo'lishi mumkin.</p>
      </div>
    );
  }

  // Ensure indices wrap securely
  const activeOrderIndex = ((cardIndex % cardOrder.length) + cardOrder.length) % cardOrder.length;
  const wordIndexInPool = cardOrder[activeOrderIndex];
  const currentWord = words[wordIndexInPool];

  return (
    <div className="space-y-6 animate-fade-in" id="flashcards-section">
      <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-950 px-4 py-3 rounded-lg border border-slate-200/50 dark:border-indigo-950/20">
        <div>
          <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">
            {hardPractice ? "Qiyin so'zlar takrori" : "Cardlar bilan tanishish"}
          </h2>
          <span className="text-xs text-slate-400">
            Biz har bitta cardni bosish noqulayligini bartaraf etdik. Tarjimalar bevosita hamisha ochiq!
          </span>
        </div>
        <button
          onClick={onShuffle}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 hover:bg-white dark:hover:bg-slate-900 border border-transparent hover:border-slate-200 dark:hover:border-slate-800 rounded-lg transition-all"
          type="button"
          title="So'zlarni aralashtirish"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Aralashtirish (Shuffle)
        </button>
      </div>

      {/* Main Flashcard Container */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Previous key arrow */}
        <div className="hidden md:block md:col-span-1 text-right">
          <button
            onClick={onPrev}
            className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 text-slate-600 dark:text-slate-300 rounded-full hover:shadow-sm"
            type="button"
            aria-label="Oldingi so'z"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>

        {/* Flashcard presentation card details */}
        <div className="md:col-span-10">
          <div className="w-full bg-white dark:bg-slate-900 rounded-3xl shadow-xl shadow-slate-200/30 dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden flex flex-col min-h-[350px] transition-all duration-300">
            
            {/* Top Block: English Word and Badges */}
            <div className="p-8 sm:p-12 flex flex-col items-center justify-center text-center gap-4 border-b border-slate-50 dark:border-slate-800/60 flex-1 bg-gradient-to-b from-white to-slate-50/40 dark:from-slate-900 dark:to-slate-850/30 relative">
              
              {/* Corner index badge */}
              <div className="absolute top-4 right-4 text-xs font-mono font-bold text-slate-400 bg-slate-100/80 dark:bg-slate-800 px-3 py-1 rounded-full">
                {activeOrderIndex + 1} / {cardOrder.length}
              </div>

              {hardPractice ? (
                <span className="px-3 py-1 bg-orange-100 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400 text-xs font-bold rounded-full uppercase tracking-widest animate-pulse">
                  Qiyin so'z takrori
                </span>
              ) : (
                <span className="px-3 py-1 bg-indigo-100 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 text-xs font-bold rounded-full uppercase tracking-widest">
                  Ingliz tilidagi so'z
                </span>
              )}

              <strong className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-800 dark:text-white tracking-tight leading-tight select-text">
                {currentWord.english}
              </strong>
            </div>

            {/* Bottom Block: Uzbek Translation wrapped strictly mirroring the Sleek theme */}
            <div className="p-8 sm:p-10 flex flex-col items-center justify-center text-center gap-2 bg-indigo-50/30 dark:bg-indigo-950/15">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-emerald-400 tracking-tight leading-tight select-text">
                {currentWord.uzbek}
              </h3>
              <p className="text-slate-400 text-xs uppercase font-bold tracking-widest">
                O'zbekcha tarjimasi (Avtomatik)
              </p>
            </div>
          </div>
        </div>

        {/* Next key arrow */}
        <div className="hidden md:block md:col-span-1 text-left">
          <button
            onClick={onNext}
            className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 text-slate-600 dark:text-slate-300 rounded-full hover:shadow-sm"
            type="button"
            aria-label="Keyingi so'z"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Button cluster for mobile view and quick navigation */}
      <div className="flex justify-between md:hidden gap-3 mt-1">
        <button
          onClick={onPrev}
          className="flex-1 min-h-[46px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 dark:text-slate-300 rounded-xl font-semibold flex items-center justify-center gap-1 text-sm text-slate-600"
          type="button"
        >
          <ChevronLeft className="w-4 h-4" />
          Orqaga
        </button>
        <button
          onClick={onNext}
          className="flex-1 min-h-[46px] bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-1 text-sm"
          type="button"
        >
          Keyingisi
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Learning Status Controls for reinforcement */}
      <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
        {/* Status markers */}
        <div className="flex gap-2.5 w-full sm:w-auto">
          {/* Qiyin */}
          <button
            onClick={() => onMarkHard(currentWord)}
            className="flex-1 sm:flex-initial min-h-[44px] px-5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-900/10 border border-rose-200 dark:border-rose-900/30 text-rose-600 dark:text-rose-400 rounded-xl font-bold flex items-center justify-center gap-1.5 text-xs sm:text-sm shadow-sm transition-all"
            type="button"
            title="Qiyin so'zlar ro'yxatiga qo'shish va keyingisiga o'tish"
          >
            <AlertTriangle className="w-4 h-4" />
            Qiyin
          </button>

          {/* Bilaman */}
          <button
            onClick={() => onMarkKnown(currentWord)}
            className="flex-1 sm:flex-initial min-h-[44px] px-5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/20 dark:hover:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl font-bold flex items-center justify-center gap-1.5 text-xs sm:text-sm shadow-sm transition-all"
            type="button"
            title="Bilaman ro'yxatiga belgilash va keyingisiga o'tish"
          >
            <CheckCircle2 className="w-4 h-4" />
            Bilaman
          </button>
        </div>

        {/* Primary Progression Navigation Keyingisi Button */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={onNext}
            className="w-full sm:w-auto min-h-[44px] px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl text-xs sm:text-sm shadow-lg shadow-indigo-500/20 duration-150 flex items-center justify-center gap-1.5"
            type="button"
          >
            Keyingisi
            <ChevronRight className="w-4.5 h-4.5" />
          </button>

          {isAllSeen && (
            <button
              onClick={onStartQuiz}
              className="w-full sm:w-auto min-h-[44px] px-6 bg-gradient-to-r from-emerald-500 to-indigo-500 hover:from-emerald-600 hover:to-indigo-600 text-white font-extrabold rounded-xl text-xs sm:text-sm shadow-lg shadow-emerald-500/10 border border-transparent duration-150 flex items-center justify-center gap-1.5"
              type="button"
            >
              <GraduationCap className="w-4.5 h-4.5" />
              Testga o'tish
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
