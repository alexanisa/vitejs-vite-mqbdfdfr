// Реализуйте promiseQueue, которая принимает массив функций, возвращающих промисы, и запускает их строго по очереди, дожидаясь выполнения предыдущего перед запуском следующего.

const tasks = [
  () => wait(1000).then(() => console.log('Task 1 done')),
  () => wait(500).then(() => console.log('Task 2 done')),
  () => wait(200).then(() => console.log('Task 3 done')),
];

promiseQueue(tasks);

function wait(ms) {
  return new Promise((res) => setTimeout(res, ms));
}
