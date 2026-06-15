// Реализуйте функцию `retry`, которая повторяет выполнение асинхронной функции `fn` при ошибке.
function retry(fn, attempts) {}

retry(() => fetch('/data'), 3)
  .then(console.log)
  .catch(console.error);
