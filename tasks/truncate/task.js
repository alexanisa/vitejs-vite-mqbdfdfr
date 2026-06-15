// Напиши функцию truncate(str, maxLength), которая обрезает строку до заданной длины.

// Требования:
// если длина строки меньше или равна maxLength, вернуть строку как есть
// если больше — обрезать и добавить ...
// итоговая длина строки включая ... не должна превышать maxLength
// если maxLength <= 3, просто вернуть строку, обрезанную до maxLength (без ...)

function truncate(str, maxLength) {
  // your code here
}

console.log(truncate('Hello world', 20));
// expected: "Hello world"

console.log(truncate('Hello world', 5));
// expected: "He..."

console.log(truncate('Hello world', 8));
// // expected: "Hello..."

console.log(truncate('Hello world', 3));
// expected: "Hel"

console.log(truncate('Hello world', 0));
// expected: ""

// Напиши функцию repeatString(str, count), которая повторяет строку str count раз.

// Требования:

// если count <= 0, вернуть пустую строку
// если count не число → считать это как 0
// результат должен быть одной строкой
// не использовать встроенный String.prototype.repeat
