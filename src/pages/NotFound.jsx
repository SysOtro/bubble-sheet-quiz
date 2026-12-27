import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="sheet notice">
      <h1>This page does not exist</h1>
      <p>The address may be mistyped.</p>
      <div className="actions">
        <Link to="/" className="button">
          Set up a quiz
        </Link>
      </div>
    </div>
  );
}
