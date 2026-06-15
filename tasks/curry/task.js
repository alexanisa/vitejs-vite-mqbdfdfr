// Реализовать функцию `curry`,
// которая превращает функцию f(a,b,c) в f(a)(b)(c)

function curry(fn) {}

function sum(a, b, c) {
  return a + b + c;
}

const curried = curry(sum);

console.log(curried(1)(2)(3));
// 6

console.log(curried(1, 2)(3));
// 6

console.log(curried(1)(2, 3));
// 6
