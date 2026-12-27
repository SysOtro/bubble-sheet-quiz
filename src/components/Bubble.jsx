// The answer-sheet bubble used across the app.
// state: empty | filled | correct | wrong | missed
export default function Bubble({ children, state = 'empty', size = 'md' }) {
  return (
    <span className={`bubble bubble-${size} is-${state}`} aria-hidden="true">
      <span className="bubble-text">{children}</span>
      {state !== 'empty' && state !== 'missed' && (
        <svg viewBox="0 0 40 40" className="scribble">
          <path d="M7 15 L17 5 L6 23 L25 5 L7 30 L32 8 L11 35 L36 14 L18 37 L36 23 L26 36" />
        </svg>
      )}
    </span>
  );
}
