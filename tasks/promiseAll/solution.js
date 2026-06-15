function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let count = 0;

    if (!promises.length) {
      // Если массив пустой, сразу возвращаем пустой массив
      resolve([]);
      return;
    }

    promises.forEach((p, index, arr) => {
      // Оборачиваем значение в Promise на случай, если это не промис
      Promise.resolve(p)
        .then((value) => {
          results[index] = value; // сохраняем результат по индексу
          count++;
          if (count === promises.length) {
            // Все промисы завершены успешно
            resolve(results);
          }
        })
        .catch((error) => {
          // Любое первое отклонение отклоняет итоговый промис
          reject(error);
        });
    });
  });
}

// Пример:
const p1 = Promise.resolve(1);
const p2 = 42;
const p3 = new Promise((r) => setTimeout(() => r('foo'), 2000));
const p4 = new Promise((r) => setTimeout(() => r('fu'), 100));
promiseAll([p1, p2, p3, p4]).then(console.log).catch(console.error);
// Выведет [1, 42, 'foo'] после ~100 мс.
