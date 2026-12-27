import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import BubblePicker from '../components/BubblePicker.jsx';
import ScoreCard from '../components/ScoreCard.jsx';
import TopicInfo from '../components/TopicInfo.jsx';
import { useQuiz } from '../context/QuizContext.jsx';
import topics from '../data/topics.js';
import { countCorrect } from '../utils/quiz.js';

export default function Result() {
  const { settings, status, questions, answers, startQuiz } = useQuiz();
  const [view, setView] = useState('all');

  if (status === 'idle') return <Navigate to="/" replace />;
  if (status === 'active') return <Navigate to="/quiz" replace />;

  const score = countCorrect(questions, answers);
  const reviewed = questions.map((question, i) => ({
    ...question,
    number: i + 1,
    answer: answers[i],
    isCorrect: answers[i] === question.correct,
  }));
  const topic = topics.find(({ id }) => id === settings.topicId);
  const visible = reviewed.filter(({ isCorrect }) => view === 'all' || !isCorrect);

  return (
    <div className="sheet result">
      <ScoreCard score={score} total={questions.length} questions={questions} answers={answers} />

      <div className="actions">
        <button type="button" className="button" onClick={() => startQuiz({})}>
          Play this topic again
        </button>
        <Link to="/" className="button button-quiet">
          Choose another topic
        </Link>
      </div>

      <section className="review">
        <div className="section-head">
          <h2>Review your answers</h2>
          <BubblePicker
            legend="Show"
            name="view"
            options={[
              { value: 'all', label: 'All' },
              { value: 'wrong', label: 'Mistakes' },
            ]}
            value={view}
            onChange={setView}
          />
        </div>

        {visible.length === 0 ? (
          <p className="empty">No mistakes in this quiz.</p>
        ) : (
          <ul className="review-list">
            {visible.map(({ number, question, answer, correct, isCorrect }) => (
              <li key={number}>
                <span className="review-number">{number}</span>
                <div>
                  <h3>{question}</h3>
                  {isCorrect ? (
                    <p className="good">Your answer: {answer}</p>
                  ) : (
                    <>
                      <p className="bad">Your answer: {answer}</p>
                      <p className="good">Correct answer: {correct}</p>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <TopicInfo name={topic.name} wiki={topic.wiki} />
    </div>
  );
}
