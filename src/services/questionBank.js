import { shuffle } from '../utils/quiz.js';

// Each topic has 10 questions at each level. When a quiz needs more than that,
// the next closest levels fill the remaining places.
const LEVEL_ORDER = {
  easy: ['easy', 'medium', 'hard'],
  medium: ['medium', 'easy', 'hard'],
  hard: ['hard', 'medium', 'easy'],
};

// Puts the right and wrong answers together in one shuffled list. This runs
// once, when questions load, so options never move while someone is answering.
const prepare = ({ question, correct, wrong }) => ({
  question,
  correct,
  options: shuffle([...wrong, correct]),
});

function pickQuestions(bank, difficulty, amount) {
  if (difficulty === 'any') return shuffle(bank).slice(0, amount);

  const byLevel = LEVEL_ORDER[difficulty].map((level) =>
    shuffle(bank.filter((item) => item.difficulty === level)),
  );
  return byLevel.flat().slice(0, amount);
}

// Loads only the chosen topic's file, then picks a random set from it.
export async function loadQuestions({ topicId, difficulty, amount }) {
  const { default: bank } = await import(`../data/questions/${topicId}.json`);
  return pickQuestions(bank, difficulty, amount).map(prepare);
}
