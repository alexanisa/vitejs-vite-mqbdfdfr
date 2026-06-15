class SantaTaskQueue {
  constructor() {
    this.tasks = [];
  }

  addTask(task, priority) {
    const item = { task, priority };
    let insertIndex = this.tasks.length;

    for (let i = 0; i < this.tasks.length; i++) {
      if (priority > this.tasks[i].priority) {
        insertIndex = i;
        break;
      }
    }

    this.tasks.splice(insertIndex, 0, item);
  }

  nextTask() {
    return this.isEmpty() ? null : this.tasks.shift().task;
  }

  isEmpty() {
    return this.tasks.length === 0;
  }
}
