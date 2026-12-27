import Bubble from './Bubble.jsx';
import { LETTERS } from '../utils/quiz.js';

export default function Loader({ text }) {
  return (
    <div className="sheet notice" role="status">
      <div className="loader-row">
        {LETTERS.map((letter) => (
          <Bubble key={letter} state="filled">
            {letter}
          </Bubble>
        ))}
      </div>
      <p>{text}</p>
    </div>
  );
}
