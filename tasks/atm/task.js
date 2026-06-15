// https://leetcode.com/problems/design-an-atm-machine/description/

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
  let nominal = Object.keys(limits).map(Number);
  nominal.sort((a, b) => b - a);
  let result = {};
  let remaining = sum;

  for (let i of nominal) {
    let count = Math.min(Math.floor(remaining / i), limits[i]);
    result[i] = count;
    remaining = remaining - count * i;
  }
  if (remaining === 0) {
    Object.keys(result).forEach((nominal) => {
      limits[nominal] -= result[nominal];
    });
    return result;
  } else {
    throw new Error('not enough money');
  }
}

console.log(atm(1000));
