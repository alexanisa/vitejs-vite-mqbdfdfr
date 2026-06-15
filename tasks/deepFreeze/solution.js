// 🔹 Решение 1: Рекурсивный обход + Object.freeze
function deepFreeze(obj) {
  if (typeof obj !== 'object' || obj === null) return obj;

  // Сначала замораживаем сам объект
  Object.freeze(obj);

  // Затем рекурсивно замораживаем все вложенные свойства
  for (const key of Object.keys(obj)) {
    if (
      typeof obj[key] === 'object' &&
      obj[key] !== null &&
      !Object.isFrozen(obj[key])
    ) {
      deepFreeze(obj[key]);
    }
  }

  return obj;
}

// 🔹 Решение 2: Обход с использованием WeakSet для защиты от циклов
function deepFreeze(obj, seen = new WeakSet()) {
  if (typeof obj !== 'object' || obj === null || seen.has(obj)) return obj;

  seen.add(obj);
  Object.freeze(obj);

  for (const key of Object.keys(obj)) {
    deepFreeze(obj[key], seen);
  }

  return obj;
}

// 🔹 Решение 3: Итеративный способ с использованием стека (без рекурсии)
function deepFreeze(obj) {
  const stack = [obj];

  while (stack.length) {
    const current = stack.pop();
    Object.freeze(current);

    for (const key of Object.keys(current)) {
      const value = current[key];
      if (
        typeof value === 'object' &&
        value !== null &&
        !Object.isFrozen(value)
      ) {
        stack.push(value);
      }
    }
  }

  return obj;
}
