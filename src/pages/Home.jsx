import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BubblePicker from '../components/BubblePicker.jsx';
import HeroArt from '../components/HeroArt.jsx';
import { useQuiz } from '../context/QuizContext.jsx';
import topics from '../data/topics.js';
import { DIFFICULTIES } from '../utils/quiz.js';

const AMOUNTS = [5, 10, 15, 20, 25, 30];

export default function Home() {
  const { settings, startQuiz } = useQuiz();
  const navigate = useNavigate();

  const [form, setForm] = useState(settings);

  const updateField = (field, value) => setForm({ ...form, [field]: value });

  const handleSubmit = (event) => {
    event.preventDefault();
    const topic = topics.find(({ id }) => id === form.topicId);
    startQuiz({ ...form, topicName: topic.name });
    navigate('/quiz');
  };

  return (
    <div className="home">
      <section className="hero">
        <h1>Pick a topic. Fill in the bubbles.</h1>
        <p>
          Practise {topics.length} computer science subjects with quick multiple-choice quizzes. Each answer is marked
          the moment you choose it, and every score is saved.
        </p>
        <HeroArt />
      </section>

      <form className="sheet setup" onSubmit={handleSubmit}>
        <h2>Set up your quiz</h2>

        <div className="field">
          <label htmlFor="topic">Topic</label>
          <select id="topic" value={form.topicId} onChange={(event) => updateField('topicId', event.target.value)}>
            {topics.map(({ id, short, name }) => (
              <option key={id} value={id}>
                {short}: {name}
              </option>
            ))}
          </select>
        </div>

        <BubblePicker
          legend="Level"
          name="difficulty"
          options={DIFFICULTIES}
          value={form.difficulty}
          onChange={(value) => updateField('difficulty', value)}
        />

        <BubblePicker
          legend="Questions"
          name="amount"
          options={AMOUNTS.map((value) => ({ value, label: value }))}
          value={form.amount}
          onChange={(value) => updateField('amount', value)}
        />

        <button type="submit" className="button">
          Start quiz
        </button>
      </form>
    </div>
  );
}
