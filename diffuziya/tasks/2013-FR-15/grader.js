function grade(answer, step) {
  var TASKS = [
    { squares: ['', 'tap', '', '', 'flower', '', '', ''], x: 6, hasCan: true,
      actions: [['wait', 3], ['left', 5], ['close', 1], ['pour', 1], ['right', 3], ['open', 1]],
      solutions: [[1, 5, 0, 2, 4, 3]] },
    { squares: ['tap', '', '', '', '', 'flower', '', '', 'can', ''], x: 3, hasCan: false,
      actions: [['left', 8], ['take-can', 1], ['right', 5], ['wait', 3], ['close', 1], ['pour', 1], ['right', 5], ['open', 1]],
      solutions: [[2, 1, 0, 7, 3, 4, 6, 5], [6, 1, 0, 7, 3, 4, 2, 5]] },
    { squares: ['flower', '', '', '', '', '', '', 'tap', '', '', 'can'], x: 3, hasCan: false,
      actions: [['left', 3], ['left', 2], ['take-can', 1], ['right', 9], ['wait', 3], ['close', 1], ['left', 9], ['pour', 1], ['right', 2], ['open', 1]],
      solutions: [[1, 3, 2, 0, 9, 4, 5, 8, 6, 7]] }
  ];

  function result(right, marks, message) {
    return { right: right, score: right ? 1 : 0, marks: marks, message: message };
  }

  var WRONG_MESSAGE = 'That is not the right order.';
  var MALFORMED_MESSAGE = 'The answer must put every instruction in order once.';

  if (step !== 0 && step !== 1 && step !== 2) return result(false, null, MALFORMED_MESSAGE);
  var t = TASKS[step];
  var n = t.actions.length;

  if (!Array.isArray(answer) || answer.length !== n) return result(false, null, MALFORMED_MESSAGE);
  var seen = [];
  for (var i = 0; i < n; i++) {
    var v = answer[i];
    if (!Number.isInteger(v) || v < 0 || v >= n || seen[v]) return result(false, null, MALFORMED_MESSAGE);
    seen[v] = true;
  }

  for (var s = 0; s < t.solutions.length; s++) {
    var sol = t.solutions[s];
    var same = true;
    for (var j = 0; j < n; j++) {
      if (sol[j] !== answer[j]) { same = false; break; }
    }
    if (same) return result(true, null, '');
  }

  function tick(st, op) {
    var sq = st.sq;
    if (op === 'right') { if (st.x === sq.length - 1) return false; st.x++; return true; }
    if (op === 'left') { if (st.x === 0) return false; st.x--; return true; }
    if (op === 'wait') { if (sq[st.x] === 'tap' && st.running && st.hasCan) st.water++; return true; }
    if (op === 'close') { if (sq[st.x] !== 'tap') return false; st.running = false; return true; }
    if (op === 'open') { if (sq[st.x] !== 'tap') return false; st.running = true; return true; }
    if (op === 'pour') {
      if (!st.hasCan || sq[st.x] !== 'flower' || st.water !== 3) return false;
      st.watered = true; st.water = 0; return true;
    }
    if (op === 'take-can') { if (sq[st.x] !== 'can') return false; st.hasCan = true; sq[st.x] = ''; return true; }
    return false;
  }

  var st = { x: t.x, hasCan: t.hasCan, sq: t.squares.slice(), running: false, water: 0, watered: false };
  var errorPos = -1;
  for (var p = 0; p < n && errorPos < 0; p++) {
    var a = t.actions[answer[p]];
    for (var k = 0; k < a[1]; k++) {
      if (!tick(st, a[0])) { errorPos = p; break; }
    }
  }

  var marks = null;
  if (errorPos >= 0) marks = { pos: errorPos };
  else if (!st.watered || st.running) marks = { pos: n - 1 };
  return result(false, marks, WRONG_MESSAGE);
}

