function retry(fn, attempts) {
  return new Promise((resolve, reject) => {
    let left = attempts;

    const run = () => {
      Promise.resolve()
        .then(fn)
        .then(resolve)
        .catch((err) => {
          left -= 1;
          if (left <= 0) reject(err);
          else run();
        });
    };

    run();
  });
}
