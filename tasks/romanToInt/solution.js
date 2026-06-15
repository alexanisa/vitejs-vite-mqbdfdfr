/**
 * Преобразует римское число, заданное строкой, в целое число.
 * @param {string} s - Римское число в виде строки.
 * @return {number} - Эквивалентное целое число.
 */
function romanToInt(s) {
  const romanToIntMap = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let total = 0;

  for (let i = 0; i < s.length; i++) {
    const current = romanToIntMap[s[i]];
    const next = romanToIntMap[s[i + 1]];

    if (next > current) {
      total += next - current;
      i++; // пропускаем следующий символ, он уже учтён
    } else {
      total += current;
    }
  }

  return total;
}

console.log(romanToInt('LVIII')); // 58
console.log(romanToInt('III')); // 3
console.log(romanToInt('IV')); // 4
console.log(romanToInt('IX')); // 9
console.log(romanToInt('LVIII')); // 58 (50 + 5 + 3)
console.log(romanToInt('MCMXCIV')); // 1994 (1000 + (1000-100) + (100-10) + (5-1))
