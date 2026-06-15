// Дан массив уникальных чисел
// Нужно найти пару чисел, сумма которых равна заданному числу target
// Или вернуть undefined, если числа не найдены

function findPair(arr, target) {
  const sortedArr = arr.sort();

  let start = 0;
  let end = sortedArr.length - 1;

  let result = [];

  while (end > start) {
    if (sortedArr[start] + sortedArr[end] === target) {
      result = [sortedArr[start], sortedArr[end]];
      break;
    }

    if (sortedArr[start] + sortedArr[end] > target) {
      end -= 1;
    }

    if (sortedArr[start] + sortedArr[end] < target) {
      start += 1;
    }
  }

  return result.length ? result : undefined;
}

console.log(findPair([1, 2, 3, 4, 5], 9));
