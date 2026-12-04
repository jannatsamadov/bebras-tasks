function grade(answer, step) {
  const SIZE = 6;
  const SOLUTION = [[1, 1], [3, 2], [3, 4], [4, 0], [5, 3]];
  const ASK = 'Click the squares where the 5 beavers are.';
  const bad = (message, marks) => ({ right: false, score: 0, marks: marks || null, message: message });
  if (!Array.isArray(answer) || answer.length === 0) return bad(ASK);
  const seen = {};
  const cells = [];
  for (const c of answer) {
    if (!Array.isArray(c) || c.length !== 2 || !Number.isInteger(c[0]) || !Number.isInteger(c[1]) ||
        c[0] < 0 || c[0] >= SIZE || c[1] < 0 || c[1] >= SIZE) return bad(ASK);
    const k = c[0] * SIZE + c[1];
    if (seen[k]) return bad(ASK);
    seen[k] = true;
    cells.push([c[0], c[1]]);
  }
  if (cells.length !== SOLUTION.length) return bad('You must place exactly 5 beavers.');
  const wrong = cells.filter(([x, y]) => !SOLUTION.some(([a, b]) => a === x && b === y));
  if (wrong.length === 0) return { right: true, score: 1, marks: null, message: '' };
  return bad('The beavers are not in the right place. Try again.', { cells: wrong });
}

