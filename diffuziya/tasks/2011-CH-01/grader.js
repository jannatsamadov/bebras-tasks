function grade(answer, step) {
  var NROWS = 5, NCOLS = 8;
  var STATES = [
    [0, 2, 3, 4, 5, 6, 7, 0],
    [0, 1, 0, 1, 8, 9, 1, 1],
    [1, 1, 0, 1, 1, 1, 0, 1],
    [0, 1, 0, 0, 0, 1, 0, 1],
    [1, 1, 1, 0, 1, 1, 0, 1]
  ];
  var RULE = [0, 1, 1, 0, 1, 0, 1, 0];
  if (typeof answer !== 'string' || !/^[01?]{8}$/.test(answer)) {
    return { right: false, marks: null, message: 'The mosaic is not in a valid form.' };
  }
  function value(r, c) {
    if (r < 0 || c < 0 || r >= NROWS || c >= NCOLS) return '0';
    var s = STATES[r][c];
    return s >= 2 ? answer.charAt(s - 2) : String(s);
  }
  var cells = [];
  var unknown = false;
  var r, c;
  for (r = 0; r < NROWS; r++) {
    for (c = 0; c < NCOLS; c++) {
      if (value(r, c) === '?') {
        cells.push([r, c]);
        unknown = true;
      }
    }
  }
  for (r = 1; r < NROWS; r++) {
    for (c = 0; c < NCOLS; c++) {
      var cur = value(r, c);
      var left = value(r - 1, c - 1);
      var mid = value(r - 1, c);
      var right = value(r - 1, c + 1);
      if (cur === '?' || left === '?' || mid === '?' || right === '?') continue;
      var index = (+left) * 4 + (+mid) * 2 + (+right);
      if (RULE[index] !== +cur) cells.push([r, c]);
    }
  }
  if (!cells.length) return { right: true, marks: null, message: '' };
  return {
    right: false,
    marks: { cells: cells },
    message: unknown ? 'Some tiles still have a question mark.' : 'A tile breaks the rule of the three tiles above it.'
  };
}

