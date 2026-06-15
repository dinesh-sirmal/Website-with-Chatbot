export function retrieveContext(query, chunks, topK = 3) {
  const queryWords = tokenize(query);

  if (queryWords.length === 0) {
    return chunks.filter(c => c.id === 'overview');
  }

  const scored = chunks.map(chunk => ({
    chunk,
    score: overlapScore(queryWords, tokenize(chunk.title + ' ' + chunk.content)),
  }));

  scored.sort((a, b) => b.score - a.score);

  const relevant = scored.filter(s => s.score > 0).slice(0, topK);

  const hasOverview = relevant.some(r => r.chunk.id === 'overview');
  const overviewChunk = chunks.find(c => c.id === 'overview');

  if (!hasOverview && overviewChunk && relevant.length < topK) {
    relevant.push({ chunk: overviewChunk, score: 0 });
  }

  if (relevant.length === 0) {
    return chunks.filter(c => c.id === 'overview' || c.id === 'travel-tips');
  }

  return relevant.map(r => r.chunk);
}

function tokenize(text) {
  return (text.toLowerCase().match(/[a-z0-9]+/g) || []);
}

function overlapScore(queryWords, chunkWords) {
  const chunkSet = new Set(chunkWords);
  let score = 0;
  for (const word of queryWords) {
    if (chunkSet.has(word)) score++;
  }
  return score;
}
