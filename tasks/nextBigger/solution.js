// Создайте функцию, которая принимает положительное целое число и возвращает следующее большее число, которое можно получить путем перестановки его цифр. Например:
// 12 ==> 21
// 513 ==> 531
// 2017 ==> 2071

// Если цифры нельзя переставить, чтобы получить большее число, верните -1

function nextBigger(n) {
  const sortedDigits = (n) => ('' + n).split('').sort((a, b) => b - a);

  const max = +sortedDigits(n).join('');

  for (let i = n + 1; i <= max; i++) {
    if (max === +sortedDigits(i).join('')) return i;
  }

  return -1;
}

console.log(nextBigger(12));
console.log(nextBigger(513));
console.log(nextBigger(2017));
