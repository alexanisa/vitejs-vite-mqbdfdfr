// Функция должна принимать неотрицательное целое число. Если оно равно нулю, она просто возвращает "now". В противном случае длительность выражается как комбинация years, days, hours, minutes и seconds.

// Гораздо проще понять это на примере:
// * For seconds = 62, your function should return
// "1 minute and 2 seconds"
// * For seconds = 3662, your function should return
// "1 hour, 1 minute and 2 seconds"

function formatDuration(seconds) {
  let time = { year: 31536000, day: 86400, hour: 3600, minute: 60, second: 1 };
  const res = [];

  if (seconds === 0) return 'now';

  for (let key in time) {
    if (seconds >= time[key]) {
      let val = Math.floor(seconds / time[key]);
      res.push((val += val > 1 ? ' ' + key + 's' : ' ' + key));
      seconds = seconds % time[key];
    }
  }

  return res.length > 1
    ? res.join(', ').replace(/,([^,]*)$/, ' and' + '$1')
    : res[0];
}

console.log(formatDuration(0));
console.log(formatDuration(62));
console.log(formatDuration(3662));
