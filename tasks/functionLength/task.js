// Реализуй функцию `functionLength(fn)` для возврата количества параметров, ожидаемых функцией.

// Обрати внимание, что это статическое значение, определяемое самой функцией,а не количество аргументов, с которыми вызывается функция (`arguments.length`).

function foo() {}
function bar(a) {}
function baz(a, b) {}

const functionLength = (fn) => {};

functionLength(foo); // => 0
functionLength(bar); // => 1
functionLength(baz); // => 2s
