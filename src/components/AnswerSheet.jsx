import Bubble from './Bubble.jsx';
import { LETTERS } from '../utils/quiz.js';

// The progress display: one row per question, filled in as the quiz goes on.
export default function AnswerSheet({ questions, answers, current }) {
  return (
    <aside className="answer-sheet" aria-label={`${answers.length} of ${questions.length} questions answered`}>
      <h2>Your sheet</h2>
      <ol className={questions.length > 15 ? 'two-columns' : ''}>
        {questions.map(({ question, options, correct }, row) => {
          const answered = row < answers.length;
          return (
            <li key={question} className={row === current ? 'is-current' : ''}>
              <span className="row-number">{row + 1}</span>
              {options.map((option, i) => {
                const chosen = answered && answers[row] === option;
                let state = 'empty';
                if (chosen) state = option === correct ? 'correct' : 'wrong';
                else if (answered && option === correct) state = 'missed';
                return (
                  <Bubble key={option} size="xs" state={state}>
                    {LETTERS[i]}
                  </Bubble>
                );
              })}
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
