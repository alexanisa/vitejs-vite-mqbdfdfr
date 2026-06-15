// Необходимо реализовать очередь задач

class SantaTaskQueue {
  constructor() {
    // TODO: инициализация
  }

  addTask(task, priority) {
    // TODO: добавить задачу с приоритетом
  }

  nextTask() {
    // TODO: вернуть следующую задачу с наивысшим приоритетом
  }

  isEmpty() {
    // TODO: проверить, пуста ли очередь
  }
}

// Пример использования
const queue = new SantaTaskQueue();

queue.addTask({ name: 'Подарок для Маши' }, 2);
queue.addTask({ name: 'Подарок для Пети' }, 5);
queue.addTask({ name: 'Подарок для Вани' }, 1);

while (!queue.isEmpty()) {
  const task = queue.nextTask();
  console.log('Выполняем:', task.name);
}
