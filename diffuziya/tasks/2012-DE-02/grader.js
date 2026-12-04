function grade(answer, step) {
  const names = ['Alice', 'Bob', 'Charlie', 'Dominique', 'Emilie'];
  const links = [
    ['Alice', 'Bob', 1],
    ['Charlie', 'Dominique', 1],
    ['Alice', 'Charlie', 2],
    ['Bob', 'Dominique', 2],
    ['Bob', 'Emilie', 2],
    ['Bob', 'Charlie', 3],
    ['Dominique', 'Emilie', 3]
  ];
  const points = function (a, b) {
    for (const l of links) {
      if ((l[0] === a && l[1] === b) || (l[0] === b && l[1] === a)) return l[2];
    }
    return 0;
  };
  const total = function (order) {
    let t = 0;
    for (let i = 0; i + 1 < order.length; i++) t += points(order[i], order[i + 1]);
    return t;
  };
  const notOnce = { right: false, marks: null, message: 'Put each of the five names in the row once.' };
  if (!Array.isArray(answer) || answer.length !== names.length) return notOnce;
  for (let i = 0; i < answer.length; i++) {
    if (names.indexOf(answer[i]) < 0 || answer.indexOf(answer[i]) !== i) return notOnce;
  }
  let best = 0;
  const walk = function (order) {
    if (order.length === names.length) {
      best = Math.max(best, total(order));
      return;
    }
    for (const n of names) {
      if (order.indexOf(n) < 0) {
        order.push(n);
        walk(order);
        order.pop();
      }
    }
  };
  walk([]);
  const mine = total(answer);
  if (mine === best) return { right: true, score: 1, marks: null, message: '' };
  const pairs = [];
  for (let i = 0; i + 1 < answer.length; i++) {
    if (points(answer[i], answer[i + 1]) === 0) pairs.push([i, i + 1]);
  }
  return {
    right: false,
    marks: { pairs: pairs },
    message: "The group's total is " + mine + ' points. It can be higher.'
  };
}

