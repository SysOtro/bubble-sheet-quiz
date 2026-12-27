import OptionButton from './OptionButton.jsx';
import { LETTERS } from '../utils/quiz.js';

function getState(option, { answer, correct, revealed }) {
  if (!revealed) return 'empty';
  if (option === correct) return option === answer ? 'correct' : 'missed';
  return option === answer ? 'wrong' : 'empty';
}

export default function QuestionCard({ question, answer, revealed, onSelect }) {
  const { question: text, options, correct } = question;

  return (
    <div className="question">
      <h2>{text}</h2>
      <div className="options">
        {options.map((option, i) => (
          <OptionButton
            key={option}
            letter={LETTERS[i]}
            text={option}
            state={getState(option, { answer, correct, revealed })}
            locked={revealed}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}
