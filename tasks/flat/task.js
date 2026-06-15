// https://leetcode.com/problems/flatten-deeply-nested-array/description/?spm=a2ty_o01.29997173.0.0.35515171Q6IJy0

// Нативный метод flat() экземпляров Array возвращает новый массив, в котором все элементы вложенных подмассивов рекурсивно "подняты" на указанный уровень.
// Ваша задача - реализовать

function flat(array, depth = 1) {}

const arr = [1, [2], [3, [4]]];

console.log(flat(arr));
// [1, 2, 3, [4]]
console.log(flat(arr, 1));
// [1, 2, 3, [4]]
console.log(flat(arr, 2));
// [1, 2, 3, 4]
