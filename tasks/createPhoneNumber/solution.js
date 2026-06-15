// Напишите функцию, которая принимает массив из 10 целых чисел (от 0 до 9) и возвращает строку из этих чисел в виде номера телефона.

function createPhoneNumber(numbers) {
  let format = '(xxx) xxx-xxxx';

  for (let i = 0; i < numbers.length; i++) {
    format = format.replace('x', numbers[i]);
  }

  return format;
}

// Через методы строк и деструктуризации (ES6)

function createPhoneNumber1(numbers) {
  const [a, b, c, d, e, f, g, h, i, j] = numbers;
  return `(${a}${b}${c}) ${d}${e}${f}-${g}${h}${i}${j}`;
}

// Через slice

function createPhoneNumber2(numbers) {
  const part1 = numbers.slice(0, 3).join('');
  const part2 = numbers.slice(3, 6).join('');
  const part3 = numbers.slice(6, 10).join('');

  return `(${part1}) ${part2}-${part3}`;
}

// Через регулярное выражение (replace + регулярка)

function createPhoneNumber3(numbers) {
  let index = 0;
  return '(xxx) xxx-xxxx'.replace(/x/g, () => numbers[index++]);
}

console.log(createPhoneNumber3([1, 2, 3, 4, 5, 6, 7, 8, 9, 0])); // => returns "(123) 456-7890"
