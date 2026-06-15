// 🔹 Решение 1: Классическое замыкание (наиболее читаемое)
function makeAdder(x) {
  return function (y) {
    return x + y;
  };
}

// 🔹 Решение 2: Использование стрелочной функции
function makeAdder(x) {
  return (y) => x + y;
}

// 🔹 Решение 3: С использованием Function.prototype.bind
function makeAdder(x) {
  return function (y) {
    return this + y;
  }.bind(x);
}

// ✅ Примеры использования:
const add5 = makeAdder(5);
console.log(add5(2)); // 7
console.log(add5(10)); // 15

const add10 = makeAdder(10);
console.log(add10(3)); // 13
