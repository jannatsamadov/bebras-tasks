function grade(answer, step) {
  var LEVELS = [
    { target: 4, nbMax: 6 },
    { target: 3, nbMax: 6 },
    { target: 5, nbMax: 5 }
  ];
  var PATTERNS = [
    [[0, 0, 0], [0, 1, 0], [0, 0, 0]],
    [[0, 0, 1], [0, 0, 0], [1, 0, 0]],
    [[0, 0, 0], [1, 0, 1], [0, 0, 0]],
    [[1, 0, 1], [1, 0, 1], [1, 0, 1]],
    [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
    [[1, 1, 1], [1, 0, 1], [1, 1, 1]]
  ];
  function malformed() {
    return { right: false, score: 0, marks: null, message: 'The answer is not a sequence of commands.' };
  }
  function empty() {
    return [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  }
  function add(a, b) {
    var n = empty();
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 3; c++) {
        n[r][c] = a[r][c] | b[r][c];
      }
    }
    return n;
  }
  function rotate(p) {
    var n = empty();
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 3; c++) {
        n[r][c] = p[c][2 - r];
      }
    }
    return n;
  }

  var level = (step === 0 || step === 1 || step === 2) ? LEVELS[step] : null;
  if (!level || !Array.isArray(answer) || answer.length > level.nbMax) return malformed();

  var pattern = empty();
  for (var i = 0; i < answer.length; i++) {
    var cmd = answer[i];
    if (cmd !== 0 && cmd !== 1 && cmd !== 2 && cmd !== 3) return malformed();
    pattern = cmd === 3 ? rotate(pattern) : add(pattern, PATTERNS[cmd]);
  }

  var target = PATTERNS[level.target];
  var same = true;
  var extra = [];
  for (var r = 0; r < 3; r++) {
    for (var c = 0; c < 3; c++) {
      if (pattern[r][c] !== target[r][c]) same = false;
      if (pattern[r][c] === 1 && target[r][c] === 0) extra.push([r, c]);
    }
  }
  if (same) return { right: true, score: 1, marks: null, message: '' };
  return { right: false, score: 0, marks: { dots: extra }, message: 'That is not the expected arrangement.' };
}

