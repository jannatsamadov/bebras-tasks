function grade(answer, step) {
  var LV = [
    { k: 'L', n: 4, rows: 2, cols: 12, g: [[0, 1, 2, 0, 1, 2, 1, 2, 1, 2, 1, 2], [2, 0, 0, 1, 2, 0, 1, 0, 2, 1, 0, 0]] },
    { k: 'J', n: 5, rows: 6, cols: 6, g: [[1, 2, 2, 1, 2, 2], [2, 1, 0, 2, 1, 0], [1, 0, 2, 2, 0, 2], [0, 2, 2, 1, 0, 2], [2, 1, 1, 0, 2, 1], [0, 2, 0, 2, 2, 0]] },
    { k: 'T', n: 5, rows: 5, cols: 5, g: [[0, 1, 0, 2, 1], [1, 2, 0, 1, 0], [1, 2, 0, 1, 2], [2, 1, 2, 1, 1], [0, 0, 1, 2, 0]] }
  ];
  var BAD = 'The answer is not valid.';
  var L = (step === 0 || step === 1 || step === 2) ? LV[step] : null;
  if (!L) return { right: false, score: 0, marks: null, message: BAD };
  var bad = { right: false, score: 0, marks: null, message: BAD };
  var n = L.n;
  if (!answer || typeof answer !== 'object' || Array.isArray(answer)) return bad;
  var s = answer.s;
  var t = answer.t;
  if (!Array.isArray(s)) return bad;
  if ([0, 90, 180, 270].indexOf(t) < 0) return bad;
  // the original: fewer spots than shapes is "missing" before anything else is looked at
  if (s.length < n) {
    return { right: false, score: 0, marks: null, message: 'You must place the ' + n + ' blue shapes in the grid.' };
  }
  if (s.length > n) return bad;

  // the cells one shape covers when its anchor is (row, col) and it is turned by rot
  function spotOf(row, col, rot) {
    if (L.k === 'L') return [[row, col], [row, col + 1], [row + 1, col + 1]];
    if (L.k === 'J') return [[row, col], [row + 1, col], [row + 2, col], [row + 2, col + 1]];
    if (rot === 0) return [[row, col], [row + 1, col], [row + 1, col - 1], [row + 2, col]];
    if (rot === 90) return [[row + 1, col + 1], [row + 1, col], [row, col], [row + 1, col - 1]];
    if (rot === 180) return [[row + 2, col], [row + 1, col], [row + 1, col + 1], [row, col]];
    return [[row + 1, col - 1], [row + 1, col], [row + 2, col], [row + 1, col + 1]];
  }
  function isInt(x) { return typeof x === 'number' && Math.floor(x) === x; }

  for (var i = 0; i < n; i++) {
    var e = s[i];
    if (e === null || e === undefined) continue;
    if (!Array.isArray(e) || e.length !== 3) return bad;
    var r = e[0], c = e[1], rot = e[2];
    if (!isInt(r) || !isInt(c)) return bad;
    if ([0, 90, 180, 270].indexOf(rot) < 0) return bad;
    if (L.k !== 'T' && rot !== 0) return bad;
    var cells = spotOf(r, c, rot);
    for (var q = 0; q < cells.length; q++) {
      if (cells[q][0] < 0 || cells[q][0] >= L.rows || cells[q][1] < 0 || cells[q][1] >= L.cols) return bad;
    }
  }

  // the original's loop: the first empty spot is "missing"; every other spot must show the same contents as spot 0
  var refCells = null;
  var refVals = null;
  for (var j = 0; j < n; j++) {
    var f = s[j];
    if (f === null || f === undefined) {
      return { right: false, score: 0, marks: null, message: 'You must place the ' + n + ' blue shapes in the grid.' };
    }
    var sc = spotOf(f[0], f[1], f[2]);
    if (j === 0) {
      refCells = sc;
      refVals = [];
      for (var a = 0; a < sc.length; a++) refVals.push(L.g[sc[a][0]][sc[a][1]]);
    } else {
      for (var b = 0; b < sc.length; b++) {
        if (L.g[sc[b][0]][sc[b][1]] !== refVals[b]) {
          return {
            right: false,
            score: 0,
            marks: { cells: [sc[b], refCells[b]] },
            message: 'The content of the two cells highlighted in red is different.'
          };
        }
      }
    }
  }
  return { right: true, score: 1, marks: null, message: '' };
}

