function getCompressedString(str) {
  if (!str) return '';

  const lowerStr = str.toLowerCase();
  let result = '';
  let currentChar = lowerStr[0];
  let count = 1;

  for (let i = 1; i < lowerStr.length; i++) {
    if (lowerStr[i] === currentChar) {
      count++;
    } else {
      result += currentChar + count;
      currentChar = lowerStr[i];
      count = 1;
    }
  }

  result += currentChar + count;
  return result;
}

console.log(getCompressedString('aaAaBbBbDFFFff')); // 'a4b4d1f5
