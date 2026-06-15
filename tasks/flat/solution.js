function flat(array, depth = 1) {
  return depth > 0
    ? array.reduce(
        (acc, val) =>
          acc.concat(Array.isArray(val) ? flat(val, depth - 1) : val),
        []
      )
    : array.slice();
}

const arr = [1, [2], [3, [4]]];

console.log(flat(arr)); // [1, 2, 3, [4]]
console.log(flat(arr, 1)); // [1, 2, 3, [4]]
console.log(flat(arr, 2)); // [1, 2, 3, 4]

// Через цикл и стек (итеративный подход)

function flat1(array, depth = 1) {
  const stack = [...array];
  const result = [];

  while (stack.length) {
    const item = stack.pop();

    if (Array.isArray(item) && depth > 0) {
      stack.push(...item.map((el) => el));
    } else {
      result.unshift(item);
    }
  }

  return result;
}

function flat2(array, depth = 1) {
  const stack = array.map((item) => ({ item, depth }));
  const result = [];

  while (stack.length) {
    const { item, depth: currentDepth } = stack.pop();

    if (Array.isArray(item) && currentDepth > 0) {
      stack.push(
        ...item.map((subItem) => ({
          item: subItem,
          depth: currentDepth - 1,
        }))
      );
    } else {
      result.push(item);
    }
  }

  return result;
}

// Через Array.prototype.flat

function flat3(array, depth = 1) {
  return array.flat(depth);
}
