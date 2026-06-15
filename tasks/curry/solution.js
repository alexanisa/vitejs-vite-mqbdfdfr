function sum(a, b, c) {
  return a + b + c;
}

// Решение 1: накапливаем аргументы в замыкании.
// Когда аргументов стало достаточно, вызываем исходную функцию.
function curry1(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }

    return function (...nextArgs) {
      return curried(...args, ...nextArgs);
    };
  };
}

// Решение 2: то же самое, но короче через тернарный оператор.
// Подходит для большинства стандартных задач на curry.
function curry2(fn) {
  return function curried(...args) {
    return args.length >= fn.length
      ? fn(...args)
      : (...nextArgs) => curried(...args, ...nextArgs);
  };
}

// Решение 3: рекурсивно возвращаем новую функцию,
// пока количество собранных аргументов меньше ожидаемого.
function curry3(fn) {
  const curried = (...args) => {
    if (args.length >= fn.length) {
      return fn(...args);
    }

    return (...nextArgs) => curried(...args.concat(nextArgs));
  };

  return curried;
}

const curried1 = curry1(sum);
console.log(curried1(1)(2)(3)); // 6
console.log(curried1(1, 2)(3)); // 6
console.log(curried1(1)(2, 3)); // 6

const curried2 = curry2(sum);
console.log(curried2(1)(2)(3)); // 6
console.log(curried2(1, 2)(3)); // 6
console.log(curried2(1)(2, 3)); // 6

const curried3 = curry3(sum);
console.log(curried3(1)(2)(3)); // 6
console.log(curried3(1, 2)(3)); // 6
console.log(curried3(1)(2, 3)); // 6
