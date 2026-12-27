import Bubble from './Bubble.jsx';
import { toPercent } from '../utils/quiz.js';

function getMessage(percent) {
  if (percent === 100) return 'Full marks';
  if (percent >= 70) return 'Strong work';
  if (percent >= 40) return 'Getting there';
  return 'Worth another go';
}

export default function ScoreCard({ score, total, questions, answers }) {
  const percent = toPercent(score, total);

  return (
    <section className="score">
      <div>
        <h1>{getMessage(percent)}</h1>
        <p>
          You answered {score} of {total} correctly. That is {percent}%.
        </p>
        <div className="score-dots">
          {questions.map(({ question, correct }, i) => (
            <Bubble key={question} size="sm" state={answers[i] === correct ? 'correct' : 'wrong'}>
              {i + 1}
            </Bubble>
          ))}
        </div>
      </div>
      <p className="grade" aria-hidden="true">
        {score}
        <span>/{total}</span>
      </p>
    </section>
  );
}
