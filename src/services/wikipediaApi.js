const BASE_URL = 'https://en.wikipedia.org/api/rest_v1/page/summary';

// Gets a short introduction to a topic. No key is needed.
export async function fetchTopicSummary(title, signal) {
  const response = await fetch(`${BASE_URL}/${encodeURIComponent(title)}`, { signal });
  if (!response.ok) throw new Error('The topic introduction could not be loaded.');
  const { extract, content_urls } = await response.json();
  return { extract, url: content_urls.desktop.page };
}
