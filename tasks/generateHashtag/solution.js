// Напишите "генератор хештегов"

// Условия
// Все слова должны начинаться с хэштега (#).
// Все слова должны быть написаны с заглавной буквы.
// Если конечный результат длиннее 140 символов, он должен вернуть false.
// Если входные данные или результат - пустая строка, он должен вернуть false.

// Примеры
// "kurayami no naka" => »#KurayamiNoNaka»
// "Hello World" => »#HelloWorld»
// "" => false

function generateHashtag(str) {
  if (str === '') {
    return false;
  }
  str = '# ' + str;
  let result = str
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
  if (result === '' || result === '#' || result.length > 140) {
    return false;
  }
  return result;
}
console.log(generateHashtag('code' + ' '.repeat(140) + 'wars'));
