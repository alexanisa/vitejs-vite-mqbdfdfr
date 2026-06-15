const obj = {
  a: {
    b: {
      c: 5,
    },
  },
};

// Решение 1: превращаем путь в массив и идём по объекту шаг за шагом.
// На каждом шаге проверяем, что ключ реально существует в текущем объекте.
function has1(obj, path) {
  const keys = Array.isArray(path) ? path : path.split('.');
  let current = obj;

  for (const key of keys) {
    if (
      current === null ||
      current === undefined ||
      !Object.prototype.hasOwnProperty.call(current, key)
    ) {
      return false;
    }

    current = current[key];
  }

  return true;
}

console.log(has1(obj, 'a.b.c')); // true
console.log(has1(obj, 'a.b')); // true
console.log(has1(obj, 'a.x')); // false
console.log(has1(obj, ['a', 'b', 'c'])); // true
console.log(has1(obj, 'a.b.c.d')); // false

// Решение 2: используем reduce, чтобы последовательно пройти по ключам.
// Если на каком-то шаге ключа нет, возвращаем специальное значение.
function has2(obj, path) {
  const keys = Array.isArray(path) ? path : path.split('.');
  const marker = Symbol('not found');

  const result = keys.reduce((current, key) => {
    if (
      current === marker ||
      current === null ||
      current === undefined ||
      !Object.prototype.hasOwnProperty.call(current, key)
    ) {
      return marker;
    }

    return current[key];
  }, obj);

  return result !== marker;
}

console.log(has2(obj, 'a.b.c')); // true
console.log(has2(obj, 'a.b')); // true
console.log(has2(obj, 'a.x')); // false
console.log(has2(obj, ['a', 'b', 'c'])); // true
console.log(has2(obj, 'a.b.c.d')); // false

// Решение 3: рекурсивно проверяем первый ключ пути,
// затем вызываем функцию для оставшейся части пути.
function has3(obj, path) {
  const keys = Array.isArray(path) ? path : path.split('.');

  function check(current, index) {
    if (index === keys.length) {
      return true;
    }

    const key = keys[index];

    if (
      current === null ||
      current === undefined ||
      !Object.prototype.hasOwnProperty.call(current, key)
    ) {
      return false;
    }

    return check(current[key], index + 1);
  }

  return check(obj, 0);
}

console.log(has3(obj, 'a.b.c')); // true
console.log(has3(obj, 'a.b')); // true
console.log(has3(obj, 'a.x')); // false
console.log(has3(obj, ['a', 'b', 'c'])); // true
console.log(has3(obj, 'a.b.c.d')); // false
