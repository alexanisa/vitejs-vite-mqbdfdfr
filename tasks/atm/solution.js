// Требуется выдать запрошенную сумму купюрами в рублях, начиная от более крупных к более мелким
// В наличии имеются купюры: 50, 100, 500, 1000 и 5000 рублей.
// У каждой купюры есть лимиты на выдачу (количество банкнот данного номинала в наличии)
// Если выдать заданную сумму нельзя - вывести сообщение об ошибке.

let limits = {
  5000: 5,
  1000: 10,
  500: 25,
  100: 10,
  50: 20,
  23: 10,
  15: 5,
};

function atm(sum) {
  let nominals = Object.keys(limits)
    .map(Number)
    .sort((a, b) => b - a);

  let result = {};

  for (const nominal of nominals) {
    const count = Math.min(Math.floor(sum / nominal), limits[nominal]);
    result[nominal] = count;
    sum -= count * nominal;
  }

  if (sum > 0) {
    throw new Error('not enough money');
  }

  Object.keys(result).forEach((nominal) => {
    limits[nominal] -= result[nominal];
  });

  return result;
}

console.log(atm(1000));
