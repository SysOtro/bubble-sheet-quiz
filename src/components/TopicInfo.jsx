import { useEffect, useState } from 'react';
import { fetchTopicSummary } from '../services/wikipediaApi.js';

// A short introduction to the quiz topic, from the Wikipedia API.
export default function TopicInfo({ name, wiki }) {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetchTopicSummary(wiki, controller.signal)
      .then(setSummary)
      .catch((problem) => {
        if (problem.name !== 'AbortError') setError(true);
      });

    return () => controller.abort();
  }, [wiki, attempt]);

  const retry = () => {
    setError(false);
    setAttempt(attempt + 1);
  };

  return (
    <section className="topic-info">
      <h2>Revise this topic</h2>
      {error && (
        <p>
          The introduction could not be loaded.{' '}
          <button type="button" className="text-button" onClick={retry}>
            Load it again
          </button>
        </p>
      )}
      {!error && !summary && <p>Loading introduction…</p>}
      {!error && summary && (
        <>
          <p className="topic-extract">{summary.extract}</p>
          <a href={summary.url} target="_blank" rel="noreferrer" aria-label={`Read about ${name} on Wikipedia`}>
            Read more on Wikipedia
          </a>
        </>
      )}
    </section>
  );
}
