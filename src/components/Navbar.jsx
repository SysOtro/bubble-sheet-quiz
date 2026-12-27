import { Link, NavLink } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext.jsx';

export default function Navbar() {
  const { history } = useQuiz();

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-dot" aria-hidden="true" />
        Bubble Sheet
      </Link>
      <nav className="nav-links" aria-label="Main">
        <NavLink to="/" end>
          New quiz
        </NavLink>
        <NavLink to="/history">
          History
          {history.length > 0 && <span className="nav-count">{history.length}</span>}
        </NavLink>
      </nav>
    </header>
  );
}
