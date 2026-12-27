export const LETTERS = ['A', 'B', 'C', 'D'];

export const DIFFICULTIES = [
  { value: 'any', label: 'Mixed' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

// Returns a new array in random order and leaves the original unchanged.
export function shuffle(items) {
  return items
    .map((item) => ({ item, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ item }) => item);
}

export const countCorrect = (questions, answers) =>
  questions.filter((question, i) => answers[i] === question.correct).length;

export const toPercent = (score, total) =>
  total === 0 ? 0 : Math.round((score / total) * 100);

export const difficultyLabel = (value) =>
  DIFFICULTIES.find((level) => level.value === value)?.label ?? value;
