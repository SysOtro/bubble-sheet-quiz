import { createContext, useContext, useEffect, useState } from 'react';
import { countCorrect } from '../utils/quiz.js';

const QuizContext = createContext(null);
const HISTORY_KEY = 'bubble-sheet-history';

const DEFAULT_SETTINGS = {
  topicId: 'daa',
  topicName: 'Design and Analysis of Algorithms',
  difficulty: 'any',
  amount: 5,
};

function readHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(HISTORY_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return []; // storage blocked or damaged: start with an empty history
  }
}

export function QuizProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [status, setStatus] = useState('idle'); // idle | active | finished
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]); // answers[i] is the text chosen for question i
  const [history, setHistory] = useState(readHistory);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // Storage is blocked: history still works until the tab is closed.
    }
  }, [history]);

  const startQuiz = (newSettings) => {
    setSettings({ ...settings, ...newSettings });
    setQuestions([]);
    setAnswers([]);
    setStatus('active');
  };

  const saveAnswer = (answer) => setAnswers([...answers, answer]);

  const finishQuiz = () => {
    const attempt = {
      id: Date.now(),
      date: new Date().toISOString(),
      topicName: settings.topicName,
      difficulty: settings.difficulty,
      score: countCorrect(questions, answers),
      total: questions.length,
    };
    setHistory([attempt, ...history]);
    setStatus('finished');
  };

  const clearHistory = () => setHistory([]);

  const value = {
    settings,
    status,
    questions,
    answers,
    history,
    setQuestions,
    startQuiz,
    saveAnswer,
    finishQuiz,
    clearHistory,
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuiz() {
  return useContext(QuizContext);
}
