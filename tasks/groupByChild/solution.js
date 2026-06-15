function groupByChild(list) {
  return list.reduce((acc, { child, gift }) => {
    if (!acc[child]) {
      acc[child] = [];
    }
    acc[child].push(gift);
    return acc;
  }, {});
}
