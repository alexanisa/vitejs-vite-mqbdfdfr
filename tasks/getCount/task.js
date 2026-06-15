// https://www.codewars.com/kata/54ff3102c1bad923760001f3?spm=a2ty_o01.29997173.0.0.35515171Q6IJy0

// Напишите функцию, которая будет возвращать количество (count) гласных в строке.
// Гласными считаются ТОЛЬКО буквы: a, e, i, o, u
// Переданная строка будет состоять только из английских строчных букв и возможно пробелов.

function getCount(str) {
  return 0;
}

console.log(getCount('abracadabra')); // 5
console.log(getCount('              abe')); // 2
console.log(getCount('qqqqqqqqqqqqqq')); // 0
console.log(getCount('aeiou')); // 5
