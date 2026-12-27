// Four large bubbles with a pencil filling one in.
export default function HeroArt() {
  const letters = ['A', 'B', 'C', 'D'];

  return (
    <svg className="hero-art" viewBox="0 0 560 250" aria-hidden="true">
      {letters.map((letter, i) => (
        <g key={letter}>
          <circle cx={70 + i * 132} cy="172" r="54" className="art-ring" />
          <text x={70 + i * 132} y="188" textAnchor="middle" className="art-letter">
            {letter}
          </text>
        </g>
      ))}
      <path
        className="art-scribble"
        d="M160 158 L192 128 L158 182 L216 124 L160 200 L234 134 L172 214 L246 150 L188 220 L250 172 L212 222 L246 194"
      />
      <g className="art-pencil">
        <g transform="translate(246 194) rotate(-38)">
          <path d="M0 0 L40 -17 L40 17 Z" fill="#f3cfa4" />
          <path d="M0 0 L15 -6.4 L15 6.4 Z" fill="#2a2c3b" />
          <rect x="40" y="-17" width="190" height="34" fill="#ffc22e" />
          <rect x="40" y="-17" width="190" height="11" fill="#ffd566" />
          <rect x="40" y="7" width="190" height="10" fill="#eba612" />
          <rect x="230" y="-17" width="20" height="34" fill="#b9bdca" />
          <path d="M250 -17 h16 a12 12 0 0 1 12 12 v10 a12 12 0 0 1 -12 12 h-16 Z" fill="#e0527f" />
        </g>
      </g>
    </svg>
  );
}
