import Bubble from './Bubble.jsx';

export default function OptionButton({ letter, text, state, locked, onSelect }) {
  const note = { correct: 'Correct', missed: 'Correct answer', wrong: 'Your answer' }[state];

  return (
    <button type="button" className={`option is-${state}`} disabled={locked} onClick={() => onSelect(text)}>
      <Bubble state={state}>{letter}</Bubble>
      <span className="option-text">{text}</span>
      {note && <span className="option-note">{note}</span>}
    </button>
  );
}
