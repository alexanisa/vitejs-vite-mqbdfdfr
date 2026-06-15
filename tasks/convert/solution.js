// Напишите функцию, которая будет принимать строку в camelCase нотации и переводить ее в snake_case

function convert(text) {
  const arr = text.split('');
  let result = '';
  for (let i = 0; i < arr.length; i++) {
    let char = arr[i];
    if (i >= 1 && char === char.toUpperCase()) {
      result += '_' + char.toLowerCase();
    } else {
      result += char.toLowerCase();
    }
  }
  return result;
}

// Через регулярные выражения (RegExp)

function convert1(text) {
  return text.replace(/(?<!^)([A-Z])/g, '_$1').toLowerCase();
}

function convert12(text) {
  return text
    .replace(/([A-Z])/g, '_$1')
    .replace(/^_/, '') // убираем подчеркивание в начале
    .toLowerCase();
}

// Через split и map

function convert2(str) {
  return str
    .split('')
    .map((char, index) => {
      if (index > 0 && char !== char.toLowerCase()) {
        return '_' + char.toLowerCase();
      }
      return char.toLowerCase();
    })
    .join('');
}

// Через replace и стрелочную функцию

function convert3(str) {
  return str.replace(/(?<!^)([A-Z])/g, (letter) => `_${letter.toLowerCase()}`);
}

console.log(convert2('updatedAt')); // updated_ad
console.log(convert2('XmlHttpRequest')); // xml_http_request
