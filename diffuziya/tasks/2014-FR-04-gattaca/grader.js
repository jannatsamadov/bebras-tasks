function grade(answer, step) {
  var versions = [
    { cols: 20, lines: 1, target: 'CATS', full: 10 },
    { cols: 30, lines: 1, target: 'CATS', full: 14 },
    { cols: 30, lines: 2, target: 'SATTACA', full: 20 }
  ];
  var bad = function (message) {
    return { right: false, score: 0, marks: null, message: message };
  };
  var v = versions[step];
  if (!v || !answer || typeof answer !== 'object' || Array.isArray(answer)) {
    return bad('Your answer is not well formed.');
  }
  var seed = answer.seed;
  var cells = answer.cells;
  if (!Number.isInteger(seed) || seed < 0 || seed > 999 || !Array.isArray(cells) || cells.length > v.cols * v.lines) {
    return bad('Your answer is not well formed.');
  }
  var seen = {};
  for (var k = 0; k < cells.length; k++) {
    var cell = cells[k];
    if (!Array.isArray(cell) || cell.length !== 2 || !Number.isInteger(cell[0]) || !Number.isInteger(cell[1]) ||
        cell[0] < 0 || cell[0] >= v.lines || cell[1] < 0 || cell[1] >= v.cols || seen[cell[0] * v.cols + cell[1]]) {
      return bad('Your answer is not well formed.');
    }
    seen[cell[0] * v.cols + cell[1]] = true;
  }

  var a = seed;
  var random = function () {
    a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  var letters = 'ACTS';
  var len = v.target.length;
  var possible = v.lines * (v.cols - len + 1);
  var grid = [];
  var imp = [];
  for (var l = 0; l < v.lines; l++) {
    grid.push([]);
    imp.push([]);
  }
  var reveal = function (line, col) {
    var removed = [0, 0, 0, 0];
    var from = Math.max(0, col - len - 1);
    var to = Math.min(col, v.cols - len);
    for (var s = from; s <= to; s++) {
      if (imp[line][s]) continue;
      for (var i = 0; i < 4; i++) {
        if (letters[i] !== v.target.charAt(col - s)) removed[i]++;
      }
    }
    var order = [0, 1, 2, 3].sort(function (x, y) { return removed[y] - removed[x]; });
    var m = 0;
    while (possible <= removed[order[m]] && m < 3) m++;
    if (possible === 1) m = 3;
    var letter = letters[order[Math.min(3, Math.floor(random() * 3) + m)]];
    grid[line][col] = letter;
    if (possible !== 1) {
      for (var s2 = Math.max(0, col - (len - 1)); s2 <= Math.min(col, v.cols - len); s2++) {
        if (!imp[line][s2] && letter !== v.target.charAt(col - s2)) {
          imp[line][s2] = true;
          possible--;
        }
      }
    }
    return letter;
  };
  var found = function (line, col) {
    for (var s = Math.max(0, col - len - 1); s <= Math.min(col, v.cols - len); s++) {
      var ok = true;
      for (var i = 0; i < len; i++) {
        if (grid[line][s + i] !== v.target.charAt(i)) {
          ok = false;
          break;
        }
      }
      if (ok) return true;
    }
    return false;
  };

  var solved = false;
  for (var j = 0; j < cells.length; j++) {
    reveal(cells[j][0], cells[j][1]);
    if (found(cells[j][0], cells[j][1])) solved = true;
  }
  if (!solved) {
    return { right: false, score: 0, marks: { cells: [] }, message: 'You did not find the word « ' + v.target + ' ».' };
  }
  var n = cells.length;
  var points = Math.max(1, Math.min(40, 40 - (n - v.full)));
  return {
    right: true,
    score: points / 40,
    marks: null,
    message: points === 40
      ? 'Congratulations, you found the word by asking ' + n + ' letters only!'
      : 'You found the word by asking ' + n + ' Letters. You can do it better. Try again.'
  };
}

