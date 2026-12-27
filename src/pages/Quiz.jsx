import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import AnswerSheet from '../components/AnswerSheet.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Loader from '../components/Loader.jsx';
import QuestionCard from '../components/QuestionCard.jsx';
import { useQuiz } from '../context/QuizContext.jsx';
import { loadQuestions } from '../services/questionBank.js';
import { difficultyLabel } from '../utils/quiz.js';

export default function Quiz() {
  const { settings, status, questions, answers, setQuestions, saveAnswer, finishQuiz } = useQuiz();
  const navigate = useNavigate();
  const nextButton = useRef(null);
  const heading = useRef(null);

  const [index, setIndex] = useState(answers.length);
  const [error, setError] = useState(false);

  const needsQuestions = status === 'active' && questions.length === 0;
  const revealed = answers.length > index;

  useEffect(() => {
    if (!needsQuestions) return undefined;
    let ignore = false;

    loadQuestions(settings)
      .then((list) => {
        if (!ignore) setQuestions(list);
      })
      .catch(() => {
        if (!ignore) setError(true);
      });

    return () => {
      ignore = true;
    };
  }, [needsQuestions, settings, setQuestions]);

  // After an answer, move to the Next button so Enter continues the quiz.
  useEffect(() => {
    if (revealed) nextButton.current?.focus();
  }, [revealed]);

  if (status === 'idle') return <Navigate to="/" replace />;
  if (status === 'finished') return <Navigate to="/result" replace />;

  if (error) {
    return (
      <ErrorMessage title="No questions loaded" message="Check your connection, then reload to set up the quiz again.">
        <button type="button" className="button" onClick={() => window.location.reload()}>
          Reload
        </button>
        <Link to="/" className="text-button">
          Change settings
        </Link>
      </ErrorMessage>
    );
  }

  if (needsQuestions) return <Loader text="Loading your questions…" />;

  const question = questions[index];
  const isLast = index === questions.length - 1;
  const isCorrect = revealed && answers[index] === question.correct;

  const goNext = () => {
    if (isLast) {
      finishQuiz();
      navigate('/result');
    } else {
      setIndex(index + 1);
      heading.current.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  };

  let feedback = '';
  if (revealed) {
    if (isCorrect) feedback = 'Correct.';
    else feedback = `Not quite. Correct answer: ${question.correct}`;
  }

  return (
    <div className="quiz">
      <section className="sheet quiz-sheet">
        <div className="quiz-head">
          <h1 ref={heading} tabIndex={-1}>
            Question {index + 1} of {questions.length}
          </h1>
          <p>
            {settings.topicName}, {difficultyLabel(settings.difficulty).toLowerCase()} level
          </p>
        </div>

        <QuestionCard
          key={index}
          question={question}
          answer={answers[index]}
          revealed={revealed}
          onSelect={saveAnswer}
        />

        <div className="quiz-foot">
          <p className={isCorrect ? 'feedback is-correct' : 'feedback is-wrong'} aria-live="polite">
            {feedback}
          </p>
          {revealed && (
            <button type="button" className="button" ref={nextButton} onClick={goNext}>
              {isLast ? 'See results' : 'Next question'}
            </button>
          )}
        </div>
      </section>

      <AnswerSheet questions={questions} answers={answers} current={index} />
    </div>
  );
}
