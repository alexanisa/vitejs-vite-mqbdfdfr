async function promiseQueue(tasks) {
  for (const task of tasks) {
    await task(); // дожидаемся завершения каждой задачи
  }
}

function promiseQueue(tasks) {
  return tasks.reduce(
    (prev, task) => prev.then(() => task()),
    Promise.resolve()
  );
}

function promiseQueue(tasks) {
  function run(index) {
    if (index >= tasks.length) return Promise.resolve();
    return tasks[index]().then(() => run(index + 1));
  }

  return run(0);
}
