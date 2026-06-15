class EventEmitter {
  constructor() {
    this.events = {};
  }

  // Подписка на событие
  on(eventName, listener) {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }
    this.events[eventName].push(listener);
    return this; // для чейнинга
  }

  // Отписка от события
  off(eventName, listener) {
    if (!this.events[eventName]) return this;

    this.events[eventName] = this.events[eventName].filter(
      (fn) => fn !== listener
    );
    return this;
  }

  // Единоразовая подписка
  once(eventName, listener) {
    const onceWrapper = (...args) => {
      listener.apply(this, args);
      this.off(eventName, onceWrapper);
    };
    this.on(eventName, onceWrapper);
    return this;
  }

  // Вызов события
  emit(eventName, ...args) {
    if (!this.events[eventName]) return false;

    this.events[eventName].forEach((listener) => {
      listener.apply(this, args);
    });
    return true;
  }

  // Количество подписчиков на событие
  listenerCount(eventName) {
    if (!this.events[eventName]) return 0;
    return this.events[eventName].length;
  }

  // Получение всех подписчиков события
  listeners(eventName) {
    return this.events[eventName] || [];
  }
}
