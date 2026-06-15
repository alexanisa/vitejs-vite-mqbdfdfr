function getCount(str) {
  const vowels = ['a', 'e', 'i', 'o', 'u'];
  let count = 0;

  for (const char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
}

console.log(getCount('abracadabra')); // 5
console.log(getCount('              abe')); // 2
console.log(getCount('qqqqqqqqqqqqqq')); // 0
console.log(getCount('aeiou')); // 5
