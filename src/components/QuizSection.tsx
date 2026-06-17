import React from 'react';
import { Word } from '../types';
import { RefreshCw, Play, Check, X, AlertTriangle, GraduationCap } from 'lucide-react';

interface QuizSectionProps {
  currentQuestionWord: Word;
  currentOptions: Word[];
  isEnglishQuestion: boolean;
  questionIndex: number;
  totalQuestions: number;
  selectedOptionId: string | null;
  isLocked: boolean;
  isRepeatQuestion: boolean;
  onSelectOption: (option: Word) => void;
  onNextQuestion: () => void; // This is the "Keyingisi" action
  onRestart: () => void;
  correctAnswersCount: number;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  currentQuestionWord,
  currentOptions,
  isEnglishQuestion,
  questionIndex,
  totalQuestions,
  selectedOptionId,
  isLocked,
  isRepeatQuestion,
  onSelectOption,
  onNextQuestion,
  onRestart,
  correctAnswersCount,
}) => {
  return (
    <div className="space-y-6 animate-fade-in" id="quiz-section-container">
      {/* Quiz Progress Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-50 dark:bg-slate-900 px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 gap-3">
        <div>
          <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <GraduationCap className="text-indigo-500 w-4 h-4" />
            Unit testi
          </h2>
          <span className="text-xs text-slate-400">
            Savol: {questionIndex + 1} / {totalQuestions} • To'g'ri javoblar: {correctAnswersCount}
          </span>
        </div>

        <div className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 rounded-lg">
          {isRepeatQuestion ? "⚠️ Qiyin so'z takrori rejimi" : "Normal test tartibi"}
        </div>
      </div>

      {/* Main interactive card */}
      <div className={`quiz-card max-w-2xl mx-auto rounded-2xl border ${
        isRepeatQuestion 
          ? 'border-amber-400/40 bg-gradient-to-b from-amber-500/5 to-transparent' 
          : 'border-slate-200 dark:border-slate-800'
      } p-6 shadow-md transition-all duration-300`}>
        
        {/* Special repetition marker badge */}
        {isRepeatQuestion && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 text-xs font-extrabold rounded-lg mb-4 w-fit select-none">
            <AlertTriangle className="w-3.5 h-3.5" />
            QIYIN SO'Z TAKRORI (Natijani yaxshilash)
          </div>
        )}

        {/* Word prompt label */}
        <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-xl border border-slate-200/50 dark:border-slate-800/80 text-center space-y-2 mb-6">
          <span className="text-xs uppercase font-extrabold tracking-widest text-slate-400">
            {isEnglishQuestion ? "English" : "O'zbekcha tarjimasi"}
          </span>
          <h3 className="text-3xl sm:text-4xl font-black text-slate-800 dark:text-white leading-snug">
            {isEnglishQuestion ? currentQuestionWord.english : currentQuestionWord.uzbek}
          </h3>
        </div>

        {/* Multiple choice grid options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="quizOptions">
          {currentOptions.map((option) => {
            const isSelected = selectedOptionId === option.id;
            const isCorrectOption = option.id === currentQuestionWord.id;
            
            // Stylings depending on response verification
            let btnClass = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800";
            let iconElement = null;

            if (isLocked) {
              if (isCorrectOption) {
                btnClass = "border-emerald-500 bg-emerald-50/70 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-800";
                iconElement = <Check className="w-4 h-4 text-emerald-500" />;
              } else if (isSelected) {
                btnClass = "border-rose-500 bg-rose-50/70 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-800";
                iconElement = <X className="w-4 h-4 text-rose-500" />;
              } else {
                btnClass = "border-slate-100 dark:border-slate-850 bg-slate-50/50 text-slate-400 dark:text-slate-600 cursor-not-allowed";
              }
            }

            return (
              <button
                key={option.id}
                disabled={isLocked}
                onClick={() => onSelectOption(option)}
                className={`min-h-[64px] rounded-xl border p-4 text-left font-bold text-sm sm:text-base flex items-center justify-between gap-2 duration-150 transition-all shadow-sm ${btnClass}`}
                type="button"
              >
                <span>
                  {isEnglishQuestion ? option.uzbek : option.english}
                </span>
                {iconElement}
              </button>
            );
          })}
        </div>

        {/* Action controls */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800 pt-5">
          <button
            onClick={onRestart}
            className="w-full sm:w-auto min-h-[44px] px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all"
            type="button"
          >
            <RefreshCw className="w-4.5 h-4.5" />
            Testni qayta boshlash
          </button>

          <button
            onClick={onNextQuestion}
            disabled={!isLocked}
            className={`w-full sm:w-auto min-h-[44px] px-8 py-2 font-black rounded-xl text-sm flex items-center justify-center gap-1.5 transition-all ${
              isLocked
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20 cursor-pointer hover:-translate-y-0.5'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
            }`}
            type="button"
            id="nextQuestion"
          >
            {isLocked ? "Keyingisi" : "Javob belgilang"}
            <Play className="w-4 h-4 fill-current" />
          </button>
        </div>
      </div>
    </div>
  );
};
