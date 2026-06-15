
// Вернуть объект с количеством элементов каждого типа.

function countByType(arr) {
  // TODO
}

// Пример
console.log(countByType([1, 'a', true]));
// { number: 1, string: 1, boolean: 1 }

console.log(countByType([1, 2, '3', null]));
// { number: 2, string: 1, object: 1 }

console.log(countByType([[], {}, () => {}, undefined]));
// { object: 2, function: 1, undefined: 1 }
