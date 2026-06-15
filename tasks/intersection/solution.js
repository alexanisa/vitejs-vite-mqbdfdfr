function intersection(a, b) {
  const inB = new Set(b);
  const used = new Set();
  const res = [];

  for (const x of a) {
    if (inB.has(x) && !used.has(x)) {
      used.add(x);
      res.push(x);
    }
  }

  return res;
}
