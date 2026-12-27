import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext.jsx';
import { difficultyLabel, toPercent } from '../utils/quiz.js';

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export default function History() {
  const { history, clearHistory } = useQuiz();
  const [topic, setTopic] = useState('all');
  const [confirming, setConfirming] = useState(false);

  if (history.length === 0) {
    return (
      <div className="sheet notice">
        <h1>No quizzes yet</h1>
        <p>Finish a quiz and your score will be saved here, on this device.</p>
        <div className="actions">
          <Link to="/" className="button">
            Set up a quiz
          </Link>
        </div>
      </div>
    );
  }

  const topics = [...new Set(history.map(({ topicName }) => topicName))];
  const visible = history.filter(({ topicName }) => topic === 'all' || topicName === topic);
  const best = Math.max(...visible.map(({ score, total }) => toPercent(score, total)));

  const handleClear = () => {
    clearHistory();
    setConfirming(false);
  };

  return (
    <div className="sheet history">
      <div className="section-head">
        <div>
          <h1>Your quiz history</h1>
          <p>
            {visible.length} {visible.length === 1 ? 'quiz' : 'quizzes'}, best score {best}%
          </p>
        </div>
        <div className="field">
          <label htmlFor="filter">Topic</label>
          <select id="filter" value={topic} onChange={(event) => setTopic(event.target.value)}>
            <option value="all">All topics</option>
            {topics.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ul className="history-list">
        {visible.map(({ id, date, topicName, difficulty, score, total }) => (
          <li key={id}>
            <div>
              <h2>{topicName}</h2>
              <p>
                {difficultyLabel(difficulty)} level, {formatDate(date)}
              </p>
            </div>
            <span className="bar" aria-hidden="true">
              <span style={{ width: `${toPercent(score, total)}%` }} />
            </span>
            <strong>
              {score}/{total}
            </strong>
          </li>
        ))}
      </ul>

      {confirming ? (
        <div className="actions">
          <p>Delete every saved score? This cannot be undone.</p>
          <button type="button" className="button button-danger" onClick={handleClear}>
            Delete history
          </button>
          <button type="button" className="button button-quiet" onClick={() => setConfirming(false)}>
            Keep it
          </button>
        </div>
      ) : (
        <button type="button" className="text-button" onClick={() => setConfirming(true)}>
          Delete history
        </button>
      )}
    </div>
  );
}
