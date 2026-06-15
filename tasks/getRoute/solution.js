/*
У нас есть набор билетов вида:

[
    { from: 'London', to: 'Moscow' },
    { from: 'NY', to: 'London' },
    { from: 'Moscow', to: 'SPb' },
    ...
]

Из этих билетов можно построить единственный, неразрывный маршрут.
Петель и повторов в маршруте нет.

Нужно написать программу, которая возвращает эти же объекты билетов
в порядке следования по маршруту. Начало маршрута известно.
*/

function getRoute(tickets = [], start) {
  const routesMap = {};

  tickets.forEach((item) => {
    const { from, to } = item;
    routesMap[from] = to;
  });

  let currentCity = start;
  const result = [];

  while (currentCity && routesMap[currentCity]) {
    result.push({ from: currentCity, to: routesMap[currentCity] });
    currentCity = routesMap[currentCity];
  }

  return result;
}
