// Напишите функцию deepFreeze(obj), которая делает объект и все вложенные объекты полностью неизменяемыми.

const person = {
  name: 'Alice',
  address: {
    city: 'London',
  },
};

deepFreeze(person);

person.address.city = 'Paris'; // Не должно измениться
console.log(person.address.city); // 'London'
