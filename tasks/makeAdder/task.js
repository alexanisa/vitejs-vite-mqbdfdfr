// Реализуйте функцию makeAdder(x), которая возвращает новую функцию. Эта внутренняя функция принимает один аргумент y и возвращает сумму x + y. Иными словами, makeAdder должна создавать замыкание над x

function makeAdder(x) {}

// Примеры использования:
const add5 = makeAdder(5);
console.log(add5(2)); // 7
console.log(add5(10)); // 15

const add10 = makeAdder(10);
console.log(add10(3)); // 13
