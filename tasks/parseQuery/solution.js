function parseQuery(query) {
  if (!query) return {};

  const q = query.startsWith('?') ? query.slice(1) : query;
  if (!q) return {};

  return Object.fromEntries(new URLSearchParams(q));
}
