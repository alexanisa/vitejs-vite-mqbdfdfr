function descendingOrder(n) {
  return Number(
    String(n)
      .split('')
      .sort((a, b) => b - a)
      .join('')
  );
}

function descendingOrder(n) {
  const digits = [];

  do {
    digits.push(n % 10);
    n = Math.floor(n / 10);
  } while (n > 0);

  digits.sort((a, b) => b - a);

  return digits.reduce((acc, d) => acc * 10 + d, 0);
}

function descendingOrder(n) {
  const count = Array(10).fill(0);

  do {
    count[n % 10]++;
    n = Math.floor(n / 10);
  } while (n > 0);

  let result = 0;

  for (let d = 9; d >= 0; d--) {
    while (count[d]--) {
      result = result * 10 + d;
    }
  }

  return result;
}
