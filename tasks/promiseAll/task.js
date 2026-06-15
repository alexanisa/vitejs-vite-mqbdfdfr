// https://www.codewars.com/kata/580e6adffbf2be2e870005c0?spm=a2ty_o01.29997173.0.0.35515171Q6IJy0
// https://leetcode.com/problems/execute-asynchronous-functions-in-parallel/description/?spm=a2ty_o01.29997173.0.0.35515171Q6IJy0

// Реализуйте функцию promiseAll(promises), которая принимает массив значений или промисов и возвращает промис, выполняющийся, когда все промисы из массива успешно завершаются. Результатом должен быть массив их результатов в том же порядке; если любой промис отклоняется, promiseAll должен сразу отклониться с этой ошибкой

function promiseAll(promises) {}

// Пример:
const p1 = Promise.resolve(1);
const p2 = 42;
const p3 = new Promise((r) => setTimeout(() => r('foo'), 100));
promiseAll([p1, p2, p3]).then(console.log).catch(console.error);
// Выведет [1, 42, 'foo'] после ~100 мс.
