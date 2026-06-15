// https://www.codewars.com/kata/52449b062fb80683ec000024?spm=a2ty_o01.29997173.0.0.35515171Q6IJy0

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
  // code here
}

console.log(generateHashtag('Kurayami no naka'));
console.log(generateHashtag('Hello World'));
console.log(generateHashtag(''));
console.log(
  generateHashtag(
    "This string actually contains a lot more characters than 140, you can't even try to generate a hashtag from it through this function, it won't work. Stop, don't try, just go write this function and fall to rest, it's useless. =)"
  )
);
