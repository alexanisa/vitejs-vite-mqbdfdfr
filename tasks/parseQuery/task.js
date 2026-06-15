// https://www.codewars.com/kata/5286d92ec6b5a9045c000087?spm=a2ty_o01.29997173.0.0.35515171Q6IJy0

// Реализовать функцию `parseQuery`, которая парсит query-строку URL и возвращает объект параметров. Предполагаем, что ключи не повторяются.

function parseQuery(query) {
  // TODO: преобразовать query-строку в объект
}

// Пример
parseQuery('?a=1&b=2');
// { a: '1', b: '2' }

parseQuery('page=3&sort=asc');
// { page: '3', sort: 'asc' }

parseQuery('');
// {}
