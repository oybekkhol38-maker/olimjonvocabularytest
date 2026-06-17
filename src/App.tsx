import { useState, useEffect } from 'react';
import { vocabularyData, allWords } from './data';
import { Word, UnitProgress, Theme, ActiveTab } from './types';
import { UnitGrid } from './components/UnitGrid';
import { MetricCards } from './components/MetricCards';
import { FlashcardsSection } from './components/FlashcardsSection';
import { DictionarySection } from './components/DictionarySection';
import { QuizSection } from './components/QuizSection';
import { ResultsSection } from './components/ResultsSection';

import { 
  BookOpen, 
  Menu, 
  Moon, 
  Sun, 
  RefreshCw, 
  Home, 
  Book, 
  Award, 
  HelpCircle,
  GraduationCap
} from 'lucide-react';

const STORAGE_KEYS = {
  theme: "wordbridge_uz_theme",
  progress: "wordbridge_uz_progress"
};

export default function App() {
  // Global States
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem(STORAGE_KEYS.theme) as Theme) || 'dark';
  });
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('cards');
  const [searchQuery, setSearchQuery] = useState('');

  // Vocabulary track indexes for cards
  const [cardIndex, setCardIndex] = useState(0);
  const [cardOrder, setCardOrder] = useState<number[]>([]);
  const [hardPractice, setHardPractice] = useState(false);

  // Load persistence progress map
  const [progress, setProgress] = useState<Record<string, UnitProgress>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.progress);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Quiz progression States
  const [quizQueue, setQuizQueue] = useState<Word[]>([]);
  const [quizQuestionIndex, setQuizQuestionIndex] = useState(0);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizWrong, setQuizWrong] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [quizLocked, setQuizLocked] = useState(false);

  // Current active question particulars
  const [currentQuestionWord, setCurrentQuestionWord] = useState<Word | null>(null);
  const [currentOptions, setCurrentOptions] = useState<Word[]>([]);
  const [isEnglishQuestion, setIsEnglishQuestion] = useState(true);
  const [isRepeatQuestion, setIsRepeatQuestion] = useState(false);

  // Sync dark theme with DOM class lists on trigger
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  // Persistent storage saver
  const saveProgress = (newProgress: Record<string, UnitProgress>) => {
    setProgress(newProgress);
    localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(newProgress));
  };

  const getUnitProgressSafe = (unitName: string): UnitProgress => {
    return progress[unitName] || {
      seen: [],
      known: [],
      hard: [],
      best: 0,
      attempts: 0
    };
  };

  // Safe wrapper index helper
  const wrapIndex = (index: number, length: number) => {
    return ((index % length) + length) % length;
  };

  const handleSelectUnit = (unitName: string) => {
    const unitObj = vocabularyData.find((item) => item.unit === unitName);
    if (!unitObj) return;

    // Load active unit words with unique tags
    const unitIndex = vocabularyData.indexOf(unitObj);
    const wordsWithIds: Word[] = unitObj.words.map((w, idx) => ({
      ...w,
      id: `${unitName}-${idx}-${w.english}`.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      unit: unitName
    }));

    setSelectedUnit(unitName);
    setCardIndex(0);
    setCardOrder(Array.from({ length: wordsWithIds.length }, (_, i) => i));
    setHardPractice(false);
    setSearchQuery('');
    setActiveTab('cards');

    // Auto-mark the first word as "seen"
    if (wordsWithIds.length > 0) {
      const activeProg = { ...getUnitProgressSafe(unitName) };
      const firstWordId = wordsWithIds[0].id;
      if (!activeProg.seen.includes(firstWordId)) {
        activeProg.seen = [...activeProg.seen, firstWordId];
        saveProgress({ ...progress, [unitName]: activeProg });
      }
    }
  };

  const getActiveUnitWords = (): Word[] => {
    if (!selectedUnit) return [];
    const unitObj = vocabularyData.find((item) => item.unit === selectedUnit);
    if (!unitObj) return [];
    return unitObj.words.map((w, idx) => ({
      ...w,
      id: `${selectedUnit}-${idx}-${w.english}`.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      unit: selectedUnit
    }));
  };

  const activeWordsPool = getActiveUnitWords();

  // Mark cards as seen during standard iteration
  useEffect(() => {
    if (!selectedUnit || !activeWordsPool.length || !cardOrder.length) return;
    const currentOrderIndex = wrapIndex(cardIndex, cardOrder.length);
    const activeWordIdx = cardOrder[currentOrderIndex];
    if (activeWordIdx === undefined) return;
    const currentWord = activeWordsPool[activeWordIdx];

    const activeProg = { ...getUnitProgressSafe(selectedUnit) };
    if (!activeProg.seen.includes(currentWord.id)) {
      activeProg.seen = [...activeProg.seen, currentWord.id];
      saveProgress({ ...progress, [selectedUnit]: activeProg });
    }
  }, [cardIndex, cardOrder, selectedUnit]);

  // Card Tab - Actions
  const handleShuffleCards = () => {
    setCardOrder((prev) => [...prev].sort(() => Math.random() - 0.5));
    setCardIndex(0);
  };

  const handleMarkKnown = (word: Word) => {
    if (!selectedUnit) return;
    const activeProg = { ...getUnitProgressSafe(selectedUnit) };
    
    // Unmark from hard, add cleanly to known
    if (!activeProg.known.includes(word.id)) {
      activeProg.known = [...activeProg.known, word.id];
    }
    activeProg.hard = activeProg.hard.filter((id) => id !== word.id);
    
    saveProgress({ ...progress, [selectedUnit]: activeProg });
    setCardIndex((prev) => prev + 1);
  };

  const handleMarkHard = (word: Word) => {
    if (!selectedUnit) return;
    const activeProg = { ...getUnitProgressSafe(selectedUnit) };
    
    // Add cleanly of hard, unmark from known
    if (!activeProg.hard.includes(word.id)) {
      activeProg.hard = [...activeProg.hard, word.id];
    }
    activeProg.known = activeProg.known.filter((id) => id !== word.id);

    saveProgress({ ...progress, [selectedUnit]: activeProg });
    setCardIndex((prev) => prev + 1);
  };

  // Helper function to build 4 distinct multiple choice answers
  const generateQuizOptions = (correctWord: Word, allVocabularyPool: Word[]): Word[] => {
    const incorrectCandidates = allWords.filter(
      (w) => w.id !== correctWord.id && w.english.toLowerCase() !== correctWord.english.toLowerCase()
    );
    const randomizedWrong = [...incorrectCandidates].sort(() => Math.random() - 0.5);
    const optionsPool = [correctWord, ...randomizedWrong.slice(0, 3)];
    return optionsPool.sort(() => Math.random() - 0.5);
  };

  // Adaptive Question generator checking for every 10th index repeat request
  const loadQuestionForQuiz = (index: number, queue: Word[]) => {
    if (!selectedUnit || index >= queue.length) return;

    const unitProg = getUnitProgressSafe(selectedUnit);
    const hardIds = unitProg.hard;

    // Filter hardWords inside the current unit
    const hardWordsInUnit = activeWordsPool.filter((w) => hardIds.includes(w.id));

    // Determine repetition event: index + 1 is multiple of 10 and we have hardWords
    const repetitionTriggered = (index + 1) % 10 === 0 && hardWordsInUnit.length > 0;
    let targetQuestionWord = queue[index];

    if (repetitionTriggered) {
      const randomHardIdx = Math.floor(Math.random() * hardWordsInUnit.length);
      targetQuestionWord = hardWordsInUnit[randomHardIdx];
    }

    setCurrentQuestionWord(targetQuestionWord);
    setIsEnglishQuestion(Math.random() < 0.5);
    setIsRepeatQuestion(repetitionTriggered);
    setCurrentOptions(generateQuizOptions(targetQuestionWord, activeWordsPool));
    setSelectedOptionId(null);
    setQuizLocked(false);
  };

  const startQuiz = (useHardOnly = false) => {
    if (!selectedUnit || !activeWordsPool.length) return;

    const unitProg = getUnitProgressSafe(selectedUnit);
    const hardWordsInUnit = activeWordsPool.filter((w) => unitProg.hard.includes(w.id));
    const finalQueueSource = (useHardOnly && hardWordsInUnit.length) ? hardWordsInUnit : activeWordsPool;

    const randomizedQueue = [...finalQueueSource].sort(() => Math.random() - 0.5);
    
    setQuizQueue(randomizedQueue);
    setQuizQuestionIndex(0);
    setQuizCorrect(0);
    setQuizWrong(0);

    // Bootstrap first question
    loadQuestionForQuiz(0, randomizedQueue);
    setActiveTab('quiz');
  };

  const handleSelectOption = (option: Word) => {
    if (quizLocked || !currentQuestionWord || !selectedUnit) return;

    setSelectedOptionId(option.id);
    setQuizLocked(true);

    const isCorrect = option.id === currentQuestionWord.id;
    const unitProg = { ...getUnitProgressSafe(selectedUnit) };

    if (isCorrect) {
      setQuizCorrect((prev) => prev + 1);
      // Promotion: if got correct, add to known, remove from hard lists
      if (!unitProg.known.includes(currentQuestionWord.id)) {
        unitProg.known = [...unitProg.known, currentQuestionWord.id];
      }
      unitProg.hard = unitProg.hard.filter((id) => id !== currentQuestionWord.id);
    } else {
      setQuizWrong((prev) => prev + 1);
      // Demotion: got wrong, add to hard list, remove from known lists
      if (!unitProg.hard.includes(currentQuestionWord.id)) {
        unitProg.hard = [...unitProg.hard, currentQuestionWord.id];
      }
      unitProg.known = unitProg.known.filter((id) => id !== currentQuestionWord.id);
    }

    // Always mark tested words as seen
    if (!unitProg.seen.includes(currentQuestionWord.id)) {
      unitProg.seen = [...unitProg.seen, currentQuestionWord.id];
    }

    saveProgress({ ...progress, [selectedUnit]: unitProg });
  };

  const finishQuiz = () => {
    if (!selectedUnit) return;
    const total = quizCorrect + quizWrong;
    const scorePct = total ? Math.round((quizCorrect / total) * 100) : 0;

    const unitProg = { ...getUnitProgressSafe(selectedUnit) };
    unitProg.best = Math.max(unitProg.best, scorePct);
    unitProg.attempts += 1;
    unitProg.last = {
      percent: scorePct,
      correct: quizCorrect,
      wrong: quizWrong,
      total
    };

    saveProgress({ ...progress, [selectedUnit]: unitProg });
    setActiveTab('results');
  };

  const handleNextQuizQuestion = () => {
    if (!quizLocked) return;

    const nextIdx = quizQuestionIndex + 1;
    if (nextIdx >= quizQueue.length) {
      finishQuiz();
    } else {
      setQuizQuestionIndex(nextIdx);
      loadQuestionForQuiz(nextIdx, quizQueue);
    }
  };

  const handlePracticeHardWords = () => {
    if (!selectedUnit) return;
    const unitProg = getUnitProgressSafe(selectedUnit);
    const hardIndexes = activeWordsPool
      .map((w, idx) => ({ word: w, index: idx }))
      .filter((item) => unitProg.hard.includes(item.word.id))
      .map((item) => item.index);

    if (hardIndexes.length === 0) return;

    setCardOrder(hardIndexes);
    setCardIndex(0);
    setHardPractice(true);
    setActiveTab('cards');
  };

  const handleResetUnitProgress = () => {
    if (!selectedUnit) return;
    const confirmed = window.confirm("Haqiqatan ham ushbu unit natijalarini butunlay o'chirib yubormoqchimisiz?");
    if (!confirmed) return;

    const cleared: UnitProgress = {
      seen: [],
      known: [],
      hard: [],
      best: 0,
      attempts: 0
    };

    const nextProgress = { ...progress, [selectedUnit]: cleared };
    saveProgress(nextProgress);

    // Reset card and session variables
    setCardIndex(0);
    setCardOrder(Array.from({ length: activeWordsPool.length }, (_, i) => i));
    setHardPractice(false);
    setActiveTab('cards');
  };

  const isAllSeen = (): boolean => {
    if (!selectedUnit || !activeWordsPool.length) return false;
    const activeProg = getUnitProgressSafe(selectedUnit);
    return activeProg.seen.length >= activeWordsPool.length;
  };

  // Status computation for rendering active elements
  const activeProgressDetail = selectedUnit ? getUnitProgressSafe(selectedUnit) : { seen: [], known: [], hard: [], best: 0, attempts: 0 };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b0c0e] text-slate-800 dark:text-slate-100 font-sans transition-colors duration-200" id="app-shell-root">
      
      {/* Top Banner Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-[#101113]/80 backdrop-blur border-b border-slate-200 dark:border-slate-900 px-4 py-3 sm:px-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center gap-4">
          
          {/* Logo brand */}
          <button 
            onClick={() => setSelectedUnit(null)} 
            className="flex items-center gap-2.5 text-left border-0 bg-transparent cursor-pointer group"
            type="button"
          >
            <div className="w-10 h-10 rounded-lg bg-indigo-600 text-white font-black text-lg flex items-center justify-center shadow-md shadow-indigo-500/10 group-hover:scale-105 duration-100">
              WB
            </div>
            <div>
              <strong className="block text-slate-900 dark:text-white font-extrabold text-sm sm:text-base tracking-tight leading-inner">
                WordBridge UZ
              </strong>
              <small className="block text-xs text-slate-400 font-medium">Beginner English</small>
            </div>
          </button>

          <div className="flex items-center gap-3">
            {/* Quick overview of unit */}
            {selectedUnit && (
              <div className="hidden sm:flex flex-col text-right text-xs">
                <span className="text-slate-400">Faol bo'lim:</span>
                <strong className="text-indigo-600 dark:text-emerald-400 font-bold">{selectedUnit}</strong>
              </div>
            )}

            {/* Light / Dark Mode Toggle Button */}
            <button
              onClick={() => setTheme((prev) => prev === 'dark' ? 'light' : 'dark')}
              className="p-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-850 rounded-lg text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
              type="button"
              title="Mavzuni o'zgartirish"
              id="themeToggle"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Content */}
      <main className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
        {!selectedUnit ? (
          /* Units selection cockpit page */
          <UnitGrid 
            progressRecord={progress} 
            onSelectUnit={handleSelectUnit} 
          />
        ) : (
          /* Active Unit Workspace */
          <div className="space-y-6">
            
            {/* Context Navigation Row */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-2 border-b border-slate-200 dark:border-slate-900">
              <div>
                <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest block">In study session</span>
                <h1 className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                  {selectedUnit} o'rganish
                </h1>
              </div>

              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setSelectedUnit(null)}
                  className="flex-1 sm:flex-initial min-h-[38px] px-4 bg-white dark:bg-slate-900 hover:bg-slate-50 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-all"
                  type="button"
                >
                  <Home className="w-4 h-4" />
                  Mavzular
                </button>
                <button
                  onClick={handleResetUnitProgress}
                  className="flex-1 sm:flex-initial min-h-[38px] px-4 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-900/10 border border-rose-100 dark:border-rose-900/30 text-rose-600 dark:text-rose-400 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-all"
                  type="button"
                >
                  <RefreshCw className="w-4 h-4" />
                  Reset
                </button>
              </div>
            </div>

            {/* Top real-time metrics row */}
            <MetricCards 
              progress={activeProgressDetail} 
              totalWords={activeWordsPool.length} 
            />

            {/* Tab navigation headers */}
            <nav className="grid grid-cols-4 gap-1 sm:gap-2 p-1 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-250/20 dark:border-slate-900 select-none">
              <button
                onClick={() => setActiveTab('cards')}
                className={`min-h-[42px] py-2 rounded-lg font-extrabold text-[11px] sm:text-xs text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'cards'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400'
                }`}
                type="button"
              >
                <Book className="w-4.5 h-4.5" />
                Cardlar
              </button>

              <button
                onClick={() => setActiveTab('words')}
                className={`min-h-[42px] py-2 rounded-lg font-extrabold text-[11px] sm:text-xs text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'words'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400'
                }`}
                type="button"
              >
                <BookOpen className="w-4.5 h-4.5" />
                So'zlar
              </button>

              <button
                onClick={() => {
                  if (!isAllSeen()) {
                    window.alert("Iltimos, testga o'tishdan oldin barcha cardlarni kamida bir marta ko'rib chiqing!");
                    return;
                  }
                  startQuiz();
                }}
                className={`min-h-[42px] py-2 rounded-lg font-extrabold text-[11px] sm:text-xs text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'quiz'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400'
                }`}
                type="button"
              >
                <GraduationCap className="w-4.5 h-4.5" />
                Test
              </button>

              <button
                onClick={() => setActiveTab('results')}
                className={`min-h-[42px] py-2 rounded-lg font-extrabold text-[11px] sm:text-xs text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'results'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400'
                }`}
                type="button"
              >
                <Award className="w-4.5 h-4.5" />
                Natija
              </button>
            </nav>

            {/* Inner Dashboard Tabs Display */}
            <div className="bg-white dark:bg-[#101113] border border-slate-200 dark:border-slate-900 rounded-2xl p-5 md:p-6 shadow-sm">
              
              {activeTab === 'cards' && (
                <FlashcardsSection
                  words={activeWordsPool}
                  cardIndex={cardIndex}
                  cardOrder={cardOrder}
                  hardPractice={hardPractice}
                  onPrev={() => setCardIndex((prev) => prev - 1)}
                  onNext={() => setCardIndex((prev) => prev + 1)}
                  onShuffle={handleShuffleCards}
                  onMarkKnown={handleMarkKnown}
                  onMarkHard={handleMarkHard}
                  onStartQuiz={() => startQuiz()}
                  isAllSeen={isAllSeen()}
                />
              )}

              {activeTab === 'words' && (
                <DictionarySection
                  words={activeWordsPool}
                  progress={activeProgressDetail}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  unitName={selectedUnit}
                />
              )}

              {activeTab === 'quiz' && currentQuestionWord && (
                <QuizSection
                  currentQuestionWord={currentQuestionWord}
                  currentOptions={currentOptions}
                  isEnglishQuestion={isEnglishQuestion}
                  questionIndex={quizQuestionIndex}
                  totalQuestions={quizQueue.length}
                  selectedOptionId={selectedOptionId}
                  isLocked={quizLocked}
                  isRepeatQuestion={isRepeatQuestion}
                  onSelectOption={handleSelectOption}
                  onNextQuestion={handleNextQuizQuestion}
                  onRestart={() => startQuiz()}
                  correctAnswersCount={quizCorrect}
                />
              )}

              {activeTab === 'quiz' && !currentQuestionWord && (
                <div className="text-center py-12" id="empty-quiz">
                  <HelpCircle className="w-12 h-12 mx-auto text-indigo-400 mb-2" />
                  <p className="text-slate-400 text-sm">Savollar yuklanmadi. Iltimos, testni qayta boshlash tugmasini bosing.</p>
                  <button
                    onClick={() => startQuiz()}
                    className="mt-3 px-5 py-2 bg-indigo-600 text-white font-bold rounded-lg text-xs"
                    type="button"
                  >
                    Testni boshlash
                  </button>
                </div>
              )}

              {activeTab === 'results' && (
                <ResultsSection
                  correct={activeProgressDetail.last?.correct || 0}
                  wrong={activeProgressDetail.last?.wrong || 0}
                  percent={activeProgressDetail.last?.percent || 0}
                  onPracticeHard={handlePracticeHardWords}
                  onRetake={() => startQuiz()}
                  hasHardWords={activeProgressDetail.hard.length > 0}
                />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Humble Footer info details */}
      <footer className="py-8 bg-slate-100 dark:bg-[#08090b] text-center border-t border-slate-200 dark:border-slate-900 text-slate-400 text-xs text-medium">
        <p>© {new Date().getFullYear()} WordBridge UZ — Beginner Vocabulary Coach. Sevib o'rganing.</p>
      </footer>
    </div>
  );
}
