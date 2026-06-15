// Необходимо написать функцию, которая на вход принимает урл
// Асинхронно ходит по этому урлу GET-запросом и возвращает данные (JSON)
// Для поулчения данных использовать fetch
// Можно использовать только PromiseAPI
// Если во время запроса возникла ошибка, то попробовать запросить еще 5 раз
// Если в итоге информацюи получить не удалось - вернуть ошибку "Заданный URL недоступен"

function get(url) {
  let counter = 0;

  const fetchData = () => {
    const data = fetch(url);

    data.catch(() => {
      if (counter === 5) {
        throw new Error('Заданный URL недоступен');
      } else {
        counter += 1;
        fetchData();
      }
    });
    return data;
  };

  return fetchData.then((data) => data.json());
}
fetch(url).json();
const a = get('url');

get(url)
  .then((res) => console.log(res))
  .catch((err) => console.error(err));
