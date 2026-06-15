function omit(obj, keys) {
  const remove = new Set(keys);
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => !remove.has(key))
  );
}
