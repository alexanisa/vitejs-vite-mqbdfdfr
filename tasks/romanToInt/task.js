// https://leetcode.com/problems/roman-to-integer/?spm=a2ty_o01.29997173.0.0.35515171Q6IJy0

/**
 * Преобразует римское число, заданное строкой, в целое число.
 * @param {string} s - Римское число в виде строки.
 * @return {number} - Эквивалентное целое число.
 */

function romanToInt(s) {}

console.log(romanToInt('LVIII')); // 58
console.log(romanToInt('III')); // 3
console.log(romanToInt('IV')); // 4
console.log(romanToInt('IX')); // 9
console.log(romanToInt('LVIII')); // 58 (50 + 5 + 3)
console.log(romanToInt('MCMXCIV')); // 1994 (1000 + (1000-100) + (100-10) + (5-1))
