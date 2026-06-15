// https://leetcode.com/problems/valid-anagram/description/?spm=a2ty_o01.29997173.0.0.35515171Q6IJy0

// Напишите функцию, которая принимает две строки и возвращает true, если одна строка является анаграммой другой (имеют одинаковые символы, но в разном порядке)

function isAnagram(str1, str2) {}

console.log(isAnagram('listen', 'silent')); // true
console.log(isAnagram('triangle', 'integral')); // true
console.log(isAnagram('', '')); // true

console.log(isAnagram('hello', 'world')); // false
console.log(isAnagram('apple', 'aple')); // false
