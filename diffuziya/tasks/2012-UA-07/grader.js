function grade(answer, step) {
  const START = [1, 1, 1, 1, 0];
  const bad = (message, marks) => ({ right: false, marks: marks || null, message: message });
  if (!Array.isArray(answer)) return bad('Turn exactly 3 glasses in each turn.', null);
  const turns = [];
  for (let k = 0; k < answer.length; k++) {
    const t = answer[k];
    const ok = Array.isArray(t) && t.length === 3 && t.every(i => Number.isInteger(i) && i >= 0 && i <= 4) && new Set(t).size === 3;
    if (!ok) return bad('Each turn turns exactly 3 different glasses.', { turn: k });
    turns.push(t.slice().sort((a, b) => a - b));
  }
  const state = START.slice();
  let firstUp = -1;
  turns.forEach((t, k) => {
    t.forEach(i => { state[i] = 1 - state[i]; });
    if (firstUp < 0 && state.every(x => x === 1)) firstUp = k;
  });
  const n = turns.length;
  if (!state.every(x => x === 1)) {
    const down = [];
    state.forEach((x, i) => { if (x === 0) down.push(i); });
    return bad('Not all the glasses are the right way up yet.', { glasses: down });
  }
  if (firstUp < n - 1) return bad(`All the glasses were the right way up after ${firstUp + 1} turns. Stop there.`, { turn: firstUp + 1 });
  if (n === 3) return { right: true, score: 1, marks: null, message: '' };
  return bad(`All the glasses are the right way up in ${n} turns. Try to do it in fewer turns.`, null);
}

