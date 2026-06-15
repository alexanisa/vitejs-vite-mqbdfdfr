const chunk = (array, chunkSize = 1) => {
  const result = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    result.push(array.slice(i, i + chunkSize));
  }
  return result;
};

// Через метод .splice() (мутирует исходный массив)

function chunk1(arr, size = 1) {
  const result = [];
  while (arr.length) {
    result.push(arr.splice(0, size));
  }
  return result;
}

// Через Array.from

const chunk2 = (arr, size = 1) =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, (i + 1) * size)
  );

// Через рекурсию - Может вызвать переполнение стека на очень больших массивах.

const chunk3 = (arr, size = 1) => {
  if (arr.length === 0) return [];
  return [arr.slice(0, size), ...chunk(arr.slice(size), size)];
};

console.log(chunk3(['a', 'b', 'c', 'd'])); // => [['a'], ['b'], ['c'], ['d']]
console.log(chunk3([1, 2, 3, 4], 2)); // => [[1, 2], [3, 4]]
console.log(chunk3([1, 2, 3, 4], 3)); // => [[1, 2, 3], [4]]
