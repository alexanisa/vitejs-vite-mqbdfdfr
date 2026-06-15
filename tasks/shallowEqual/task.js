// Реализуйте функцию `isEqual`, которая проверяет два значения на **поверхностное (shallow) равенство**.

function isEqual(obj1, obj2) {}

console.log(isEqual({ a: 1 }, { a: 1 })); // true
console.log(isEqual({ a: 1 }, { a: 2 })); // false
console.log(isEqual({ a: 1 }, { a: 1, b: 2 })); // false
console.log(isEqual({ a: { b: 1 } }, { a: { b: 1 } })); // false
console.log(isEqual(null, null)); // true
console.log(isEqual(null, {})); // false
