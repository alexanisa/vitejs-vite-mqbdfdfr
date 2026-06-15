// https://leetcode.com/problems/debounce/description/?spm=a2ty_o01.29997173.0.0.35515171Q6IJy0

// Реализуйте функцию `debounce`, которая ограничивает частоту вызова переданной функции `fn`.
// - `fn` вызывается только после того, как с момента последнего вызова обёртки прошло не менее `delay` миллисекунд.

function debounce(fn, delay) {}

const log = debounce(console.log, 300);

log('a');
log('b');
log('c');

// Через 300мс → "c"
