function getMiddle(str) {
  const mid = Math.floor(str.length / 2);
  return str.length % 2 === 0 ? str.slice(mid - 1, mid + 1) : str[mid];
}

console.log(getMiddle('test')); // "es"
console.log(getMiddle('testing')); // "t"
console.log(getMiddle('middle')); // "dd"
console.log(getMiddle('A')); // "A"
