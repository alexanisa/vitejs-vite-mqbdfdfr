// Реализовать функцию `has`, которая проверяет, существует ли
// значение в объекте по заданному пути.

// Путь передаётся строкой или массивом

function has(obj, path) {}

const obj = {
  a: {
    b: {
      c: 5,
    },
  },
};

console.log(has(obj, 'a.b.c'));
// true

console.log(has(obj, 'a.b'));
// true

console.log(has(obj, 'a.x'));
// false

console.log(has(obj, ['a', 'b', 'c']));
// true

console.log(has(obj, 'a.b.c.d'));
// false
