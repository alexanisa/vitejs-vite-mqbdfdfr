// https://www.codewars.com/kata/54bf1c2cd5b56cc47f0007a1?spm=a2ty_o01.29997173.0.0.35515171Q6IJy0

// Напишите функцию, которая будет возвращать количество различных алфавитных символов и цифровых цифр, встречающихся во входной строке более одного раза без учета регистра. Предполагается, что входная строка содержит только алфавиты (как прописные, так и строчные) и числовые цифры.

function duplicateCount(text) {}

console.log(duplicateCount('')); // 0
console.log(duplicateCount('abcde')); //  0
console.log(duplicateCount('aabbcde')); // 2
console.log(duplicateCount('aabBcde')); //  2, should ignore case
console.log(duplicateCount('Indivisibility')); // 1
console.log(duplicateCount('Indivisibilities')); // 2, characters may not be adjacent
