import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle, ArrowLeft, ArrowRight, Award, BookOpen, Clock3,
  Download, Flag, Loader2, RotateCcw, ShieldCheck, Target, Trophy,
} from 'lucide-react';
import { auth, onAuthStateChanged } from '../lib/firebase';
import SEO from '../components/SEO';
import { CardGridLoadingSkeleton } from '../components/LoadingStates';
import { useStudyToolkit } from '../context/StudyToolkitContext';
import { loadChauhanQuestionBank, chauhanQuestionBankStats } from '../data/chauhanQuestionBankLoader';
import type { ChauhanQuestion } from '../data/chauhanQuestionBank';
import {
  appendExamAttempt,
  clearExamAttempts,
  gradeExamAttempt,
  readExamAttempts,
  shuffleItems,
  writeExamAttempts,
  type ExamAttemptRecord,
  type ExamSource,
} from '../utils/examCentre';

type ExamQuestion = {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  subject: string;
  chapter: string;
  sourceType: string;
};

type ExamMode = 'setup' | 'exam' | 'results';

const AIAPGET_POOL_SIZE = 5000;
const QUESTION_COUNTS = [10, 25, 50, 100];
const TIME_LIMITS = [15, 30, 60, 90];

function mapChauhanQuestions(questions: ChauhanQuestion[]): ExamQuestion[] {
  return questions
    .filter(question =>
      question.scoringEnabled &&
      question.correctIndex !== null &&
      Number.isInteger(question.correctIndex) &&
      question.correctIndex >= 0 &&
      question.correctIndex < question.options.length &&
      question.options.length >= 2
    )
    .map(question => ({
      id: question.id,
      prompt: question.prompt,
      options: question.options,
      correctIndex: question.correctIndex as number,
      explanation: question.explanation,
      subject: question.subject || question.chapter,
      chapter: question.chapter,
      sourceType: question.questionType,
    }));
}

function formatDuration(seconds: number): string {
  const safe = Math.max(0, seconds);
  return String(Math.floor(safe / 60)).padStart(2, '0') + ':' + String(safe % 60).padStart(2, '0');
}

function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isFinite(date.getTime())
    ? date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
    : 'Date unavailable';
}

function getBrowserStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function downloadHistory(attempts: ExamAttemptRecord[]): void {
  const payload = {
    product: 'Curiva Homoeopathy',
    exportType: 'exam-centre-attempt-history',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    attempts,
  };
  const url = URL.createObjectURL(new Blob(
    [JSON.stringify(payload, null, 2)],
    { type: 'application/json;charset=utf-8' },
  ));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'curiva-exam-history-' + new Date().toISOString().slice(0, 10) + '.json';
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function ExamCentre() {
  const { state: studyState, addCard } = useStudyToolkit();
  const [authUser, setAuthUser] = useState<typeof auth.currentUser>(null);
  const [authReady, setAuthReady] = useState(false);
  const [source, setSource] = useState<ExamSource>('aiapget');
  const [sourcePool, setSourcePool] = useState<ExamQuestion[]>([]);
  const [bankLoading, setBankLoading] = useState(true);
  const [bankError, setBankError] = useState('');
  const [bankProgress, setBankProgress] = useState({ loaded: 0, total: 11 });
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [questionCount, setQuestionCount] = useState(25);
  const [timeLimit, setTimeLimit] = useState(30);
  const [mode, setMode] = useState<ExamMode>('setup');
  const [examQuestions, setExamQuestions] = useState<ExamQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [attemptResult, setAttemptResult] = useState<ExamAttemptRecord | null>(null);
  const [attemptHistory, setAttemptHistory] = useState<ExamAttemptRecord[]>([]);
  const [notice, setNotice] = useState('');
  const [mistakesSaved, setMistakesSaved] = useState(false);
  const recordedRef = useRef(false);
  const activeScopeRef = useRef('guest');

  const historyScope = authUser?.uid || 'guest';
  const sourceTitle = source === 'aiapget' ? 'AIAPGET-style practice pool' : 'UPSC & MD solved question bank';
  const sourceLabel = source === 'aiapget' ? 'AIAPGET practice' : 'UPSC/MD source bank';

  useEffect(() => onAuthStateChanged(auth, user => {
    setAuthUser(user);
    setAuthReady(true);
  }), []);

  useEffect(() => {
    activeScopeRef.current = historyScope;
    setAttemptHistory(readExamAttempts(getBrowserStorage(), historyScope));
  }, [historyScope]);

  useEffect(() => {
    let active = true;
    setSourcePool([]);
    setBankError('');
    setSubjectFilter('All');
    setBankProgress({ loaded: 0, total: 11 });
    setBankLoading(true);

    if (source === 'upsc-md' && !authReady) {
      return () => { active = false; };
    }

    if (source === 'upsc-md' && !authUser) {
      setBankLoading(false);
      setBankError('Sign in to open the account-gated UPSC and MD source collection. The source bank remains separate from guest study data.');
      return () => { active = false; };
    }

    if (source === 'aiapget') {
      void import('../data/aiapget_questions')
        .then(module => {
          if (!active) return;
          const bank = module.getAIAPGETQuestionBank(AIAPGET_POOL_SIZE);
          const normalized = bank.flatMap(question => {
            const correctIndex = question.options.findIndex(
              option => option.trim() === String(question.correctAnswer).trim(),
            );
            if (correctIndex < 0 || question.options.length < 2) return [];
            return [{
              id: question.id,
              prompt: question.question,
              options: question.options,
              correctIndex,
              explanation: question.explanation,
              subject: question.subject,
              chapter: question.difficulty,
              sourceType: 'single_best',
            }];
          });
          setSourcePool(normalized);
          setBankLoading(false);
        })
        .catch(() => {
          if (!active) return;
          setBankError('The AIAPGET practice pool could not be loaded. Check your connection and retry.');
          setBankLoading(false);
        });
    } else {
      void loadChauhanQuestionBank((loaded, total) => {
        if (active) setBankProgress({ loaded, total });
      })
        .then(questions => {
          if (!active) return;
          setSourcePool(mapChauhanQuestions(questions));
          setBankLoading(false);
        })
        .catch(() => {
          if (!active) return;
          setBankError('The UPSC/MD source collection could not be loaded. Your existing study data is unaffected; retry the question-bank download.');
          setBankLoading(false);
        });
    }

    return () => { active = false; };
  }, [source, authReady, authUser?.uid, loadAttempt]);

  const filterChoices = useMemo(() => {
    const values = sourcePool.map(question =>
      source === 'aiapget' ? question.subject : question.chapter
    ).filter(Boolean);
    return ['All', ...Array.from(new Set(values)).sort((left, right) => left.localeCompare(right))];
  }, [sourcePool, source]);

  const eligibleQuestions = useMemo(() => sourcePool.filter(question => {
    if (subjectFilter === 'All') return true;
    return (source === 'aiapget' ? question.subject : question.chapter) === subjectFilter;
  }), [sourcePool, subjectFilter, source]);

  const currentQuestion = examQuestions[currentIndex];
  const answeredCount = Object.keys(answers).filter(id => examQuestions.some(question => question.id === id)).length;
  const unansweredCount = Math.max(0, examQuestions.length - answeredCount);
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isFlagged = Boolean(currentQuestion && flaggedIds.includes(currentQuestion.id));

  const finishExam = useCallback((automatic = false) => {
    if (recordedRef.current || !examQuestions.length) return;
    recordedRef.current = true;
    const durationSeconds = startedAt === null
      ? 0
      : Math.min(timeLimit * 60, Math.max(0, Math.round((Date.now() - startedAt) / 1000)));
    const result = gradeExamAttempt({
      source,
      title: sourceTitle,
      questions: examQuestions,
      answers,
      flaggedQuestionIds: flaggedIds,
      durationSeconds,
    });
    const scope = activeScopeRef.current;
    const storage = getBrowserStorage();
    const existing = readExamAttempts(storage, scope);
    const nextHistory = appendExamAttempt(existing, result);
    writeExamAttempts(storage, scope, nextHistory);
    setAttemptHistory(nextHistory);
    setAttemptResult(result);
    setDeadline(null);
    setRemainingSeconds(0);
    setMode('results');
    setNotice(automatic ? 'Time expired. Your answers were submitted automatically.' : 'Your mock examination has been submitted.');
  }, [examQuestions, answers, flaggedIds, source, sourceTitle, startedAt, timeLimit]);

  useEffect(() => {
    if (mode !== 'exam' || deadline === null) return;
    const refresh = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemainingSeconds(remaining);
      if (remaining === 0) finishExam(true);
    };
    refresh();
    const interval = window.setInterval(refresh, 500);
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [mode, deadline, finishExam]);

  const startExam = () => {
    if (bankLoading || bankError || !eligibleQuestions.length) return;
    const selected = shuffleItems(eligibleQuestions).slice(0, Math.min(questionCount, eligibleQuestions.length));
    if (!selected.length) return;
    const duration = timeLimit * 60;
    recordedRef.current = false;
    activeScopeRef.current = historyScope;
    setExamQuestions(selected);
    setCurrentIndex(0);
    setAnswers({});
    setFlaggedIds([]);
    setAttemptResult(null);
    setMistakesSaved(false);
    setNotice('');
    setStartedAt(Date.now());
    setRemainingSeconds(duration);
    setDeadline(Date.now() + duration * 1000);
    setMode('exam');
  };

  const submitExam = () => {
    if (unansweredCount > 0 && !window.confirm(
      'You have ' + unansweredCount + ' unanswered question(s). Submit the paper now?',
    )) return;
    finishExam(false);
  };

  const toggleFlag = (questionId: string) => {
    setFlaggedIds(current => current.includes(questionId)
      ? current.filter(id => id !== questionId)
      : [...current, questionId]);
  };

  const resetToSetup = () => {
    setMode('setup');
    setExamQuestions([]);
    setAnswers({});
    setFlaggedIds([]);
    setDeadline(null);
    setAttemptResult(null);
    setNotice('');
  };

  const saveMistakesToRevision = () => {
    if (!attemptResult || mistakesSaved) return;
    const missed = examQuestions.filter(question => attemptResult.missedQuestionIds.includes(question.id));
    let added = 0;
    for (const question of missed) {
      const front = ('[' + sourceLabel + '] ' + question.prompt).slice(0, 300);
      if (studyState.cards.some(card => card.front === front)) continue;
      const back = ('Correct answer: ' + question.options[question.correctIndex] +
        (question.explanation ? '\n\n' + question.explanation : '')).slice(0, 800);
      addCard(front, back, question.subject, 'Exam Centre · ' + sourceLabel);
      added += 1;
    }
    setMistakesSaved(true);
    setNotice(added
      ? added + ' missed answer(s) were added to your spaced-revision deck.'
      : 'Your missed answers are already in the revision deck.');
  };

  const exportHistory = () => downloadHistory(attemptHistory);

  const clearHistory = () => {
    if (!window.confirm('Clear only the exam summaries saved in this browser profile? This will not delete your study cards or other My Study data.')) return;
    clearExamAttempts(getBrowserStorage(), historyScope);
    setAttemptHistory([]);
  };

  const startAnotherExam = () => {
    resetToSetup();
  };

  const currentAccuracy = attemptResult && attemptResult.total > 0
    ? Math.round(attemptResult.correct / Math.max(1, attemptResult.correct + attemptResult.incorrect) * 100)
    : 0;

  return (
    <main className="curiva-premium-page min-h-screen bg-bg-primary px-4 py-8 text-text-primary sm:px-6 lg:px-8">
      <SEO
        title="BHMS Examination Centre | Curiva Homoeopathy"
        description="Build timed BHMS and AIAPGET-style mock exams from Curiva's existing question banks, review performance and revise missed answers."
      />
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="curiva-premium-hero relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-950 p-6 text-white shadow-xl sm:p-9">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl" />
          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-teal-100">
                <Award size={14}/> Curiva Academy · Phase 5
              </p>
              <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">Examination Centre</h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-teal-50/90 sm:text-base">
                Build a timed paper, move freely between questions, mark items to revisit, and review your result with explanations. Missed answers can be sent directly to your spaced-revision deck.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link to="/my-study" className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-4 py-3 text-xs font-bold text-white hover:bg-white/10">
                <Target size={15}/> My Study
              </Link>
              <Link to="/quizzes" className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-4 py-3 text-xs font-bold text-white hover:bg-white/10">
                <BookOpen size={15}/> Topic quizzes
              </Link>
            </div>
          </div>
        </header>

        {mode === 'setup' && (
          <>
            <section className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
              <div className="space-y-4 rounded-2xl border border-border bg-bg-secondary p-4 sm:p-6">
                <div>
                  <h2 className="text-base font-black">Build a mock paper</h2>
                  <p className="mt-1 text-xs leading-relaxed text-text-secondary">Choose a source, filter the syllabus, then set the number of questions and time limit.</p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button type="button" onClick={() => setSource('aiapget')} className={'rounded-2xl border p-4 text-left transition-colors ' + (source === 'aiapget' ? 'border-primary bg-primary/5' : 'border-border bg-bg-primary hover:border-primary/40')} aria-pressed={source === 'aiapget'}>
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">Open practice pool</span>
                    <strong className="mt-2 block text-sm">AIAPGET-style question drills</strong>
                    <span className="mt-1 block text-xs leading-relaxed text-text-secondary">Curated questions plus syllabus-based topic variations.</span>
                  </button>
                  <button type="button" onClick={() => setSource('upsc-md')} className={'rounded-2xl border p-4 text-left transition-colors ' + (source === 'upsc-md' ? 'border-primary bg-primary/5' : 'border-border bg-bg-primary hover:border-primary/40')} aria-pressed={source === 'upsc-md'}>
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">Account access</span>
                    <strong className="mt-2 block text-sm">UPSC & MD solved questions</strong>
                    <span className="mt-1 block text-xs leading-relaxed text-text-secondary">Source-attributed paper material with answer-key checks.</span>
                  </button>
                </div>

                {source === 'upsc-md' && !authUser && authReady ? (
                  <div className="flex flex-col gap-3 rounded-xl border border-amber-500/25 bg-amber-500/5 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary"><ShieldCheck size={17} className="mt-0.5 text-amber-700"/> The source collection follows the existing signed-in access rule. AIAPGET-style practice remains available without sign-in.</div>
                    <Link to="/auth" state={{ from: '/exam-centre' }} className="shrink-0 rounded-xl bg-primary px-4 py-2.5 text-center text-xs font-bold text-white">Sign in to continue</Link>
                  </div>
                ) : null}

                {bankLoading ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-text-secondary"><Loader2 size={15} className="animate-spin text-primary"/> Loading question pool{source === 'upsc-md' ? ' · ' + bankProgress.loaded + '/' + bankProgress.total + ' parts' : '…'}</div>
                    <CardGridLoadingSkeleton count={3}/>
                  </div>
                ) : bankError && !(source === 'upsc-md' && !authUser) ? (
                  <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-xs text-text-secondary">
                    <p className="flex items-center gap-2 font-bold text-red-700"><AlertCircle size={15}/> {bankError}</p>
                    <button type="button" onClick={() => setLoadAttempt(value => value + 1)} className="mt-3 rounded-lg border border-border px-3 py-2 font-bold">Retry loading question bank</button>
                  </div>
                ) : (
                  <>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <label className="space-y-1 text-xs font-semibold">Subject / chapter
                        <select value={subjectFilter} onChange={event => setSubjectFilter(event.target.value)} className="w-full rounded-xl border border-border bg-bg-primary p-3 text-sm">
                          {filterChoices.map(item => <option key={item} value={item}>{item === 'All' ? 'All subjects / chapters' : item}</option>)}
                        </select>
                      </label>
                      <label className="space-y-1 text-xs font-semibold">Question count
                        <select value={questionCount} onChange={event => setQuestionCount(Number(event.target.value))} className="w-full rounded-xl border border-border bg-bg-primary p-3 text-sm">
                          {QUESTION_COUNTS.map(value => <option key={value} value={value}>{value} questions</option>)}
                        </select>
                      </label>
                      <label className="space-y-1 text-xs font-semibold">Time limit
                        <select value={timeLimit} onChange={event => setTimeLimit(Number(event.target.value))} className="w-full rounded-xl border border-border bg-bg-primary p-3 text-sm">
                          {TIME_LIMITS.map(value => <option key={value} value={value}>{value} minutes</option>)}
                        </select>
                      </label>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-bg-primary p-4">
                      <div>
                        <p className="text-2xl font-black tabular-nums">{eligibleQuestions.length.toLocaleString('en-IN')}</p>
                        <p className="text-xs text-text-secondary">Scored questions available for this filter</p>
                      </div>
                      <button type="button" onClick={startExam} disabled={!eligibleQuestions.length} className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-xs font-black text-white shadow-lg shadow-primary/15 disabled:cursor-not-allowed disabled:opacity-40">
                        Start mock exam <ArrowRight size={15}/>
                      </button>
                    </div>
                    {questionCount > eligibleQuestions.length && eligibleQuestions.length > 0 && (
                      <p className="text-[11px] text-amber-700">The selected filter contains fewer than {questionCount} questions. The paper will use all {eligibleQuestions.length} available items.</p>
                    )}
                  </>
                )}
              </div>

              <aside className="space-y-4">
                <div className="rounded-2xl border border-border bg-bg-secondary p-4 sm:p-5">
                  <h2 className="text-sm font-black">Exam rules</h2>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-text-secondary">
                    <li>• No negative marking is applied by this practice tool.</li>
                    <li>• You can move between questions and change an answer until submission.</li>
                    <li>• Marked questions remain visible in the review list.</li>
                    <li>• The timer uses a fixed deadline; changing tabs does not pause it.</li>
                    <li>• Answers and explanations are revealed after submission.</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-border bg-bg-secondary p-4 sm:p-5">
                  <h2 className="flex items-center gap-2 text-sm font-black"><ShieldCheck size={16} className="text-primary"/> Question-bank transparency</h2>
                  {source === 'aiapget' ? (
                    <p className="mt-2 text-xs leading-relaxed text-text-secondary">This pool combines authored practice questions with dynamically composed syllabus drills. It is not represented as a verified archive of previous-year papers or as the current official AIAPGET pattern. Confirm exam requirements from the examining authority.</p>
                  ) : (
                    <p className="mt-2 text-xs leading-relaxed text-text-secondary">The source collection contains {chauhanQuestionBankStats.total.toLocaleString('en-IN')} records. Only {chauhanQuestionBankStats.scorable.toLocaleString('en-IN')} answer-keyed records are eligible for scored mocks; {chauhanQuestionBankStats.sourceReview} source-review or written-answer items are intentionally excluded from automatic scoring.</p>
                  )}
                </div>
              </aside>
            </section>

            <section className="rounded-2xl border border-border bg-bg-secondary p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-black">Recent mock attempts</h2>
                  <p className="mt-1 text-xs text-text-secondary">Summaries are saved in this browser profile only and are not uploaded or synced.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" disabled={!attemptHistory.length} onClick={exportHistory} className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-bold disabled:opacity-40"><Download size={14}/> Export history</button>
                  <button type="button" disabled={!attemptHistory.length} onClick={clearHistory} className="rounded-lg border border-border px-3 py-2 text-xs font-bold text-red-700 disabled:opacity-40">Clear history</button>
                </div>
              </div>
              {attemptHistory.length ? (
                <div className="mt-4 grid gap-2 md:grid-cols-2">
                  {attemptHistory.slice(0, 6).map(attempt => (
                    <div key={attempt.id} className="flex items-center justify-between gap-3 rounded-xl bg-bg-primary p-3">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold">{attempt.title}</p>
                        <p className="mt-1 text-[10px] text-text-tertiary">{formatDate(attempt.completedAt)} · {attempt.total} questions</p>
                      </div>
                      <div className="shrink-0 text-right"><strong className="text-lg tabular-nums">{attempt.percent}%</strong><p className="text-[10px] text-text-secondary">{attempt.correct}/{attempt.total} correct</p></div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 rounded-xl bg-bg-primary p-4 text-xs text-text-tertiary">Your completed mock summaries will appear here.</p>
              )}
            </section>
          </>
        )}

        {mode === 'exam' && currentQuestion && (
          <section className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <div className="rounded-2xl border border-border bg-bg-secondary p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div><p className="text-[10px] font-black uppercase tracking-widest text-primary">Timed mock examination</p><p className="mt-1 text-sm font-bold">{currentIndex + 1} of {examQuestions.length} · {answeredCount} answered · {flaggedIds.length} marked</p></div>
                  <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-black text-primary">{Math.round((answeredCount / Math.max(1, examQuestions.length)) * 100)}% answered</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-bg-primary"><div className="h-full rounded-full bg-primary transition-[width] duration-300" style={{width: (answeredCount / Math.max(1, examQuestions.length) * 100) + '%'}}/></div>
              </div>
              <div className={'flex min-w-32 items-center justify-center gap-2 rounded-2xl border p-4 font-mono text-2xl font-black tabular-nums ' + (remainingSeconds <= 60 ? 'border-red-500/30 bg-red-500/5 text-red-700' : 'border-border bg-bg-secondary text-text-primary')} role="timer" aria-label={'Time remaining ' + formatDuration(remainingSeconds)}>
                <Clock3 size={18}/> {formatDuration(remainingSeconds)}
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
              <article className="space-y-5 rounded-3xl border border-border bg-bg-secondary p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0"><p className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">{currentQuestion.subject} · {currentQuestion.chapter}</p><p className="mt-1 text-xs text-text-tertiary">{currentQuestion.sourceType.replace(/_/g, ' ')}</p></div>
                  <button type="button" onClick={() => toggleFlag(currentQuestion.id)} aria-pressed={isFlagged} className={'inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold ' + (isFlagged ? 'border-amber-500/40 bg-amber-500/10 text-amber-800' : 'border-border text-text-secondary hover:border-primary/40')}><Flag size={14}/>{isFlagged ? 'Marked for review' : 'Mark for review'}</button>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-primary"><span className="grid h-7 w-7 place-items-center rounded-lg bg-primary/10">{currentIndex + 1}</span> Question {currentIndex + 1}</div>
                <h2 className="whitespace-pre-wrap text-base font-semibold leading-relaxed sm:text-xl">{currentQuestion.prompt}</h2>
                <div className="space-y-2.5">
                  {currentQuestion.options.map((option, optionIndex) => {
                    const selected = currentAnswer === optionIndex;
                    return (
                      <button key={optionIndex} type="button" onClick={() => setAnswers(current => ({...current, [currentQuestion.id]: optionIndex}))} aria-pressed={selected} className={'flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-colors ' + (selected ? 'border-primary bg-primary/10' : 'border-border bg-bg-primary hover:border-primary/40')}>
                        <span className={'grid h-7 w-7 shrink-0 place-items-center rounded-full border text-xs font-black ' + (selected ? 'border-primary bg-primary text-white' : 'border-border text-text-tertiary')}>{String.fromCharCode(65 + optionIndex)}</span>
                        <span className="whitespace-pre-wrap pt-1">{option.replace(/^[A-D]\.\s*/, '')}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
                  <button type="button" disabled={currentIndex === 0} onClick={() => setCurrentIndex(value => Math.max(0, value - 1))} className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-xs font-bold disabled:opacity-40"><ArrowLeft size={14}/> Previous</button>
                  <span className="text-xs text-text-tertiary">{currentAnswer === undefined ? 'Not answered' : 'Answer saved'}{isFlagged ? ' · Marked' : ''}</span>
                  <button type="button" disabled={currentIndex === examQuestions.length - 1} onClick={() => setCurrentIndex(value => Math.min(examQuestions.length - 1, value + 1))} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-white disabled:opacity-40">Next <ArrowRight size={14}/></button>
                </div>
              </article>

              <aside className="space-y-4">
                <div className="rounded-2xl border border-border bg-bg-secondary p-4">
                  <div className="flex items-center justify-between gap-2"><h3 className="text-xs font-black">Question navigator</h3><span className="text-[10px] text-text-tertiary">{unansweredCount} left</span></div>
                  <div className="mt-3 grid grid-cols-5 gap-2">
                    {examQuestions.map((question, index) => {
                      const selected = answers[question.id] !== undefined;
                      const flagged = flaggedIds.includes(question.id);
                      const active = currentIndex === index;
                      return <button key={question.id} type="button" onClick={() => setCurrentIndex(index)} aria-label={'Go to question ' + (index + 1)} aria-current={active ? 'step' : undefined} className={'relative h-9 rounded-lg text-[11px] font-black ' + (active ? 'bg-primary text-white' : flagged ? 'bg-amber-500/20 text-amber-900' : selected ? 'bg-emerald-500/15 text-emerald-800' : 'bg-bg-primary text-text-tertiary')}>{index + 1}{flagged && <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-amber-500"/>}</button>;
                    })}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-3 text-[10px] text-text-tertiary"><span>● Answered</span><span>● Marked</span><span>○ Not answered</span></div>
                  <button type="button" onClick={submitExam} className="mt-4 w-full rounded-xl bg-primary px-4 py-3 text-xs font-black text-white">Submit paper</button>
                </div>
                <div className="rounded-2xl border border-border bg-bg-secondary p-4 text-xs leading-relaxed text-text-secondary">
                  <p className="font-bold text-text-primary">Exam in progress</p>
                  <p className="mt-1">Answers are kept in this active page session. The timer continues while you navigate or switch tabs.</p>
                  <p className="mt-2">No negative marking is applied by this practice tool.</p>
                </div>
              </aside>
            </div>
          </section>
        )}

        {mode === 'results' && attemptResult && (
          <section className="space-y-5">
            <div className="rounded-3xl border border-border bg-bg-secondary p-6 text-center sm:p-9">
              <Trophy size={34} className="mx-auto text-primary"/>
              <p className="mt-3 text-[10px] font-black uppercase tracking-widest text-primary">Mock paper submitted</p>
              <h2 className="mt-2 text-4xl font-black tabular-nums">{attemptResult.correct} / {attemptResult.total}</h2>
              <p className="mt-1 text-sm text-text-secondary">{attemptResult.percent}% total score · {currentAccuracy}% accuracy of attempted answers</p>
              <div className="mx-auto mt-5 grid max-w-2xl grid-cols-3 gap-2">
                <div className="rounded-xl bg-emerald-500/10 p-3"><strong className="text-xl text-emerald-700">{attemptResult.correct}</strong><p className="text-[10px] text-text-secondary">Correct</p></div>
                <div className="rounded-xl bg-red-500/10 p-3"><strong className="text-xl text-red-700">{attemptResult.incorrect}</strong><p className="text-[10px] text-text-secondary">Incorrect</p></div>
                <div className="rounded-xl bg-bg-primary p-3"><strong className="text-xl">{attemptResult.unanswered}</strong><p className="text-[10px] text-text-secondary">Unanswered</p></div>
              </div>
              <div className="mx-auto mt-5 flex max-w-2xl flex-wrap justify-center gap-2">
                <button type="button" onClick={saveMistakesToRevision} disabled={!attemptResult.missedQuestionIds.length || mistakesSaved} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-xs font-bold text-white disabled:opacity-40"><Target size={14}/>{mistakesSaved ? 'Added to revision deck' : 'Add missed answers to revision deck'}</button>
                <button type="button" onClick={startAnotherExam} className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-xs font-bold"><RotateCcw size={14}/> New mock</button>
                <Link to="/my-study" className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-xs font-bold">My Study <ArrowRight size={14}/></Link>
              </div>
              {notice && <p className="mt-4 text-xs text-text-secondary" role="status">{notice}</p>}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-base font-black">Review your answers</h2><p className="text-xs text-text-tertiary">Your selected answer, source key and explanation</p></div>
            <div className="space-y-3">
              {examQuestions.map((question, index) => {
                const selected = answers[question.id];
                const correct = selected === question.correctIndex;
                return (
                  <article key={question.id} className="space-y-3 rounded-2xl border border-border bg-bg-secondary p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs"><span className="text-text-tertiary">Question {index + 1} · {question.subject}</span><strong className={correct ? 'text-emerald-700' : selected === undefined ? 'text-text-tertiary' : 'text-red-700'}>{correct ? 'Correct' : selected === undefined ? 'Unanswered' : 'Incorrect'}</strong></div>
                    <h3 className="whitespace-pre-wrap text-sm font-semibold leading-relaxed">{question.prompt}</h3>
                    <p className="text-xs text-text-secondary"><strong>Your answer:</strong> {selected === undefined ? 'Not answered' : question.options[selected]}</p>
                    <p className="text-xs text-text-secondary"><strong>Answer key:</strong> {question.options[question.correctIndex]}</p>
                    {question.explanation && <p className="whitespace-pre-wrap border-t border-border pt-3 text-xs leading-relaxed text-text-secondary"><strong className="text-text-primary">Explanation:</strong> {question.explanation}</p>}
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
