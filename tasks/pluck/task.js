// https://www.codewars.com/kata/530017aac7c0f49926000084?spm=a2ty_o01.29997173.0.0.35515171Q6IJy0

// Реализовать функцию `pluck`, которая извлекает значения указанного поля из массива объектов. Если поля нет — значение `undefined`.

function pluck(arr, key) {
  // TODO: вернуть массив значений поля key
}

// Пример
pluck(
  [
    { id: 1, name: 'Ivan' },
    { id: 2, name: 'Anna' },
  ],
  'name'
);
// ['Ivan', 'Anna']

pluck([{ id: 1 }, { id: 2, name: 'Olga' }], 'name');
// [undefined, 'Olga']
