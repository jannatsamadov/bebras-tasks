function grade(answer, step) {
  var SOLUTIONS = [
    [0, 2, 1, 3, 6],
    [1, 4, 0, 2, 5, 2, 5, 2, 5, 2],
    [2, 6, 2, 5, 0, 2, 1, 5, 2, 6, 2, 6]
  ];
  var SIDE = 6;
  var MAX_LENGTH = 12;
  var RED = '#ff0000';
  var BLACK = '#000000';
  var GREY = '#808080';
  var FAILURE = 'This sequence does not produce the right design. Try again.';
  var DIRS = [[1, 0], [0, -1], [-1, 0], [0, 1]];

  function run(seq) {
    var colors = [];
    for (var x = 0; x < SIDE; x++) {
      colors.push([]);
      for (var y = 0; y < SIDE; y++) colors[x].push([GREY, GREY]);
    }
    var rx = 1, ry = 1, dir = 0, pen = BLACK, crash = -1;
    var total = 4 * seq.length;
    for (var s = 0; s < total && crash < 0; s++) {
      var i = s % seq.length;
      var ins = seq[i];
      if (ins === 0) {
        pen = RED;
      } else if (ins === 1) {
        pen = BLACK;
      } else if (ins >= 2 && ins <= 4) {
        for (var k = 0; k < ins - 1; k++) {
          var nx = rx + DIRS[dir][0];
          var ny = ry + DIRS[dir][1];
          if (nx < 0 || ny < 0 || nx >= SIDE || ny >= SIDE) {
            crash = i;
            break;
          }
          var cx = dir === 2 ? rx - 1 : rx;
          var cy = dir === 1 ? ry - 1 : ry;
          var cd = dir === 0 || dir === 2 ? 0 : 1;
          colors[cx][cy][cd] = pen;
          rx = nx;
          ry = ny;
        }
      } else if (ins === 5) {
        dir = (dir + 1) % 4;
      } else if (ins === 6) {
        dir = (dir + 3) % 4;
      }
    }
    return { colors: colors, crash: crash };
  }

  function wellFormed(a) {
    if (!Array.isArray(a) || a.length > MAX_LENGTH) return false;
    for (var i = 0; i < a.length; i++) {
      var v = a[i];
      if (typeof v !== 'number' || !Number.isInteger(v) || v < 0 || v > 6) return false;
    }
    return true;
  }

  if (step !== 0 && step !== 1 && step !== 2) return { right: false, score: 0, marks: null, message: FAILURE };
  if (!wellFormed(answer)) return { right: false, score: 0, marks: null, message: FAILURE };

  var target = run(SOLUTIONS[step]).colors;
  var mine = run(answer);
  var same = true;
  var lines = [];
  for (var x2 = 0; x2 < SIDE; x2++) {
    for (var y2 = 0; y2 < SIDE; y2++) {
      for (var d = 0; d < 2; d++) {
        var c = mine.colors[x2][y2][d];
        if (c !== target[x2][y2][d]) same = false;
        if (c !== GREY && c !== target[x2][y2][d]) lines.push([x2, y2, d]);
      }
    }
  }
  if (same) return { right: true, score: 1, marks: null, message: '' };
  return {
    right: false,
    score: 0,
    marks: { lines: lines, instr: mine.crash >= 0 ? mine.crash : null },
    message: FAILURE
  };
}

