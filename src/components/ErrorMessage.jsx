export default function ErrorMessage({ title, message, children }) {
  return (
    <div className="sheet notice" role="alert">
      <h1>{title}</h1>
      <p>{message}</p>
      <div className="actions">{children}</div>
    </div>
  );
}
