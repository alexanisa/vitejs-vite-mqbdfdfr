function mostFrequent(arr) {
  const freq = new Map();
  let best = arr[0];
  let bestCount = 0;

  for (const x of arr) {
    const count = (freq.get(x) ?? 0) + 1;
    freq.set(x, count);

    if (count > bestCount) {
      bestCount = count;
      best = x;
    }
  }

  return best;
}
