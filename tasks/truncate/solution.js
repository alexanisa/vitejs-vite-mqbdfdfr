// ===============================
// truncate
// ===============================

// Решение 1: сначала обрабатываем короткие maxLength, затем добавляем "..."
// Срезаем строку так, чтобы итоговая длина не превышала maxLength.
function truncate1(str, maxLength) {
  if (str.length <= maxLength) {
    return str;
  }

  if (maxLength <= 3) {
    return str.slice(0, maxLength);
  }

  return str.slice(0, maxLength - 3) + '...';
}

console.log(truncate1('Hello world', 20)); // "Hello world"
console.log(truncate1('Hello world', 5)); // "He..."
console.log(truncate1('Hello world', 8)); // "Hello..."
console.log(truncate1('Hello world', 3)); // "Hel"
console.log(truncate1('Hello world', 0)); // ""

// Решение 2: вычисляем, сколько символов можно оставить перед "..."
// Если maxLength маленький, возвращаем обычный slice без троеточия.
function truncate2(str, maxLength) {
  if (str.length <= maxLength) return str;

  const dots = '...';

  if (maxLength <= dots.length) {
    return str.slice(0, maxLength);
  }

  const visibleLength = maxLength - dots.length;

  return str.slice(0, visibleLength) + dots;
}

console.log(truncate2('Hello world', 20)); // "Hello world"
console.log(truncate2('Hello world', 5)); // "He..."
console.log(truncate2('Hello world', 8)); // "Hello..."
console.log(truncate2('Hello world', 3)); // "Hel"
console.log(truncate2('Hello world', 0)); // ""

// Решение 3: через тернарные операторы.
// Логика та же, но записана компактнее.
function truncate3(str, maxLength) {
  return str.length <= maxLength
    ? str
    : maxLength <= 3
    ? str.slice(0, maxLength)
    : str.slice(0, maxLength - 3) + '...';
}

console.log(truncate3('Hello world', 20)); // "Hello world"
console.log(truncate3('Hello world', 5)); // "He..."
console.log(truncate3('Hello world', 8)); // "Hello..."
console.log(truncate3('Hello world', 3)); // "Hel"
console.log(truncate3('Hello world', 0)); // ""

// ===============================
// repeatString
// ===============================

// Решение 1: используем обычный цикл for.
// На каждой итерации добавляем str к итоговой строке.
function repeatString1(str, count) {
  if (typeof count !== 'number' || count <= 0) {
    return '';
  }

  let result = '';

  for (let i = 0; i < count; i++) {
    result += str;
  }

  return result;
}

console.log(repeatString1('abc', 3)); // "abcabcabc"
console.log(repeatString1('abc', 0)); // ""
console.log(repeatString1('abc', -2)); // ""
console.log(repeatString1('abc', '3')); // ""

// Решение 2: используем while.
// Уменьшаем count, пока не соберём нужное количество повторений.
function repeatString2(str, count) {
  if (typeof count !== 'number' || count <= 0) {
    return '';
  }

  let result = '';

  while (count > 0) {
    result += str;
    count--;
  }

  return result;
}

console.log(repeatString2('abc', 3)); // "abcabcabc"
console.log(repeatString2('abc', 0)); // ""
console.log(repeatString2('abc', -2)); // ""
console.log(repeatString2('abc', '3')); // ""

// Решение 3: создаём массив нужной длины и соединяем элементы.
// Метод repeat не используется, результат всё равно получается одной строкой.
function repeatString3(str, count) {
  if (typeof count !== 'number' || count <= 0) {
    return '';
  }

  return Array(count + 1).join(str);
}

console.log(repeatString3('abc', 3)); // "abcabcabc"
console.log(repeatString3('abc', 0)); // ""
console.log(repeatString3('abc', -2)); // ""
console.log(repeatString3('abc', '3')); // ""
