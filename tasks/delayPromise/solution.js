function delayPromise(promise, delay) {
  return promise.then(
    (value) =>
      new Promise((resolve) => {
        setTimeout(() => resolve(value), delay);
      })
  );
}

function delayPromise(promise, delay) {
  return (async () => {
    const value = await promise;
    await new Promise((r) => setTimeout(r, delay));
    return value;
  })();
}

function delayPromise(promise, delay) {
  return new Promise((resolve, reject) => {
    promise.then(
      (value) => setTimeout(() => resolve(value), delay),
      (error) => setTimeout(() => reject(error), delay)
    );
  });
}
