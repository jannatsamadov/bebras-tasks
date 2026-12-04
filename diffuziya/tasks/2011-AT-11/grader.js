function grade(answer, step) {
  const ARM = [null,
    ['S', 'B', 3], ['T1', 'B', 3], ['S', 'T1', 2], ['T1', 'T2', 4],
    ['B', 'T2', 2], ['B', 'P', 5], ['P', 'Q', 9], ['T2', 'Q', 11],
    ['T2', 'T3', 7], ['T3', 'H', 8], ['Q', 'H', 3]];
  const malformed = { right: false, score: 0, marks: null, message: 'Choose a path from the island to the home.' };
  if (!Array.isArray(answer) || answer.length === 0 || answer.length > 11) return malformed;
  const chosen = new Set();
  for (const k of answer) {
    if (!Number.isInteger(k) || k < 1 || k > 11 || chosen.has(k)) return malformed;
    chosen.add(k);
  }
  const paths = [];
  const walk = (node, visited, arms) => {
    if (node === 'H') { paths.push(arms); return; }
    for (let k = 1; k <= 11; k++) {
      const [a, b] = ARM[k];
      const next = a === node ? b : b === node ? a : null;
      if (next !== null && !visited.includes(next)) walk(next, visited.concat([next]), arms.concat([k]));
    }
  };
  walk('S', ['S'], []);
  const cost = (arms) => arms.reduce((sum, k) => sum + ARM[k][2], 0);
  const best = Math.min(...paths.map(cost));
  const path = paths.find((arms) => arms.length === answer.length && arms.every((k) => chosen.has(k)));
  if (!path) {
    const reach = new Set(['S']);
    let grew = true;
    while (grew) {
      grew = false;
      for (const k of answer) {
        const [a, b] = ARM[k];
        if (reach.has(a) !== reach.has(b)) { reach.add(a); reach.add(b); grew = true; }
      }
    }
    const stray = answer.filter((k) => !reach.has(ARM[k][0]));
    const message = !reach.has('H') ? 'The path does not reach the home.' : 'The path must be one line, with no branches or loops.';
    return { right: false, score: 0, marks: { arms: stray.length ? stray : answer.slice() }, message };
  }
  const total = cost(path);
  if (total === best) return { right: true, score: 1, marks: null, message: '' };
  return { right: false, score: 0, marks: { arms: path.slice() }, message: 'This path loses ' + total + ' tree trunks. Find one that loses fewer.' };
}

