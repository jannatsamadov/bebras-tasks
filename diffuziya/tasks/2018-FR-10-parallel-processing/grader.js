function grade(answer, step) {
  const VERS = [
    { start: [[0, 1], [0, 3]], or: [2, 2], goals: [], ctl: [[0, 0, 1, 0, 0, 0, 0, 7], [0, 0, 0, 2, 0, 0, 0, 7]] },
    { start: [[0, 2], [3, 0]], or: [2, 1], goals: [[5, 2], [3, 5]], ctl: [[4, 0, 6, 7]] },
    { start: [[0, 1], [3, 0], [5, 2], [2, 5]], or: [2, 1, 0, 3], goals: [[5, 1], [3, 5], [0, 2], [2, 0]], ctl: [[5, 3, 6, 7]] }
  ];
  const NOT_FORM = "The answer is not in the right form.";
  const bad = { right: false, score: 0, marks: null, message: NOT_FORM };
  if (!Number.isInteger(step) || step < 0 || step > 2) return bad;
  if (!Array.isArray(answer)) return bad;
  const v = VERS[step];
  const n = v.start.length;
  for (const r of answer) {
    if (!Number.isInteger(r) || r < 0 || r >= n) return bad;
  }
  const DIR = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  const pos = v.start.map((p) => [p[0], p[1]]);
  const ori = v.or.slice();
  const pc = v.start.map(() => 0);
  const ctl = (r) => v.ctl[step === 0 ? r : 0];
  const isGoal = (p) => v.goals.some((g) => g[0] === p[0] && g[1] === p[1]);
  const isEmpty = (c) => pos.every((p) => p[0] !== c[0] || p[1] !== c[1]);
  const ended = (r) => pc[r] === ctl(r).length - 1;
  const crashed = () => pos[0][0] === pos[1][0] && pos[0][1] === pos[1][1];
  const clear = (r, k) => {
    if (isGoal(pos[r])) return false;
    const d = DIR[ori[r]];
    for (let i = 1; i <= k; i++) {
      const c = [pos[r][0] + d[0] * i, pos[r][1] + d[1] * i];
      if (c[0] >= 0 && c[1] >= 0 && c[0] < 6 && c[1] < 6 && !isEmpty(c)) return false;
    }
    return true;
  };
  const forward = (r) => {
    const d = DIR[ori[r]];
    const c = [pos[r][0] + d[0], pos[r][1] + d[1]];
    if (c[0] >= 0 && c[1] >= 0 && c[0] < 6 && c[1] < 6) pos[r] = c;
    if (pc[r] < ctl(r).length - 1) pc[r]++;
  };
  const act = (r, code) => {
    if (code === 0) forward(r);
    else if (code === 1 || code === 2) {
      ori[r] = (ori[r] + (code === 1 ? -1 : 1)) % 4;
      if (pc[r] < ctl(r).length - 1) pc[r]++;
    } else if (code === 3) {
      if (clear(r, 1)) forward(r);
    } else if (code === 4 || code === 5) {
      if (!clear(r, code - 3)) pc[r] = 2;
      else pc[r]++;
    } else if (code === 6) {
      if (!isGoal(pos[r])) pc[r] = 0;
      else pc[r]++;
    }
  };
  for (const r of answer) act(r, ctl(r)[pc[r]]);

  const SUCCESS = "Congratulations, you have succeeded!";
  const last = answer.length ? answer[answer.length - 1] : undefined;
  let allDone = true;
  for (let r = 0; r < n; r++) if (!ended(r)) allDone = false;
  let success = false;
  let message = "";
  let marks = null;
  if (allDone) {
    message = step !== 2
      ? "All the robots have finished, but robot 1 didn't crash into robot 2. Try again."
      : "All the robots have finished, but we want them to be stuck. Try again.";
  } else if (step !== 2) {
    if (crashed()) {
      if (last === 0) {
        success = true;
        message = SUCCESS;
      } else {
        message = "Robot 2 crashed into robot 1, but we want the other way round. Try again.";
        marks = { robots: [1] };
      }
    } else {
      message = "Robot 1 didn't crash into robot 2. Try a different way.";
      marks = { robots: [0] };
    }
  } else {
    let notStuck = 0;
    for (let r = 0; r < n; r++) {
      if (clear(r, 2)) {
        notStuck++;
        message = "Robot " + (r + 1) + " can still move.";
        marks = { robots: [r] };
        break;
      }
      if (isGoal(pos[r])) {
        notStuck++;
        message = "All the robots have finished, but we want them to be stuck. Try again.";
        marks = { robots: [r] };
        break;
      }
    }
    if (notStuck === 0) {
      success = true;
      message = SUCCESS;
    }
  }
  if (success) return { right: true, score: 1, marks: null, message: "" };
  return { right: false, score: 0, marks: marks, message: message };
}

