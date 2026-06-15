function duplicateCount(text) {
  const lower = text.toLowerCase();
  const count = {};

  for (const char of lower) {
    count[char] = (count[char] || 0) + 1;
  }

  return Object.values(count).filter((c) => c > 1).length;
}

console.log(duplicateCount('')); // 0
console.log(duplicateCount('abcde')); //  0
console.log(duplicateCount('aabbcde')); // 2
console.log(duplicateCount('aabBcde')); //  2, should ignore case
console.log(duplicateCount('Indivisibility')); // 1
console.log(duplicateCount('Indivisibilities')); // 2, characters may not be adjacent

// Через Map вместо объекта

function duplicateCount(text) {
  const map = new Map();
  let count = 0;

  for (const char of text.toLowerCase()) {
    map.set(char, (map.get(char) || 0) + 1);
  }

  for (const value of map.values()) {
    if (value > 1) count++;
  }

  return count;
}

// Через reduce

function duplicateCount(text) {
  const counts = [...text.toLowerCase()].reduce((acc, char) => {
    acc[char] = (acc[char] || 0) + 1;
    return acc;
  }, {});

  return Object.values(counts).filter((v) => v > 1).length;
}

// Через Set (для подсчёта уникальных)

function duplicateCount(text) {
  const seen = new Set();
  const duplicates = new Set();

  for (const char of text.toLowerCase()) {
    if (seen.has(char)) duplicates.add(char);
    else seen.add(char);
  }

  return duplicates.size;
}
