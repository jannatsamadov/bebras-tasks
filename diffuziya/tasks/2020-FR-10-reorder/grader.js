function grade(answer, step) {
  var NOT_WELL = "The answer is not well formed.";
  var ERR = "The two shapes circled in red have another type of shape between them.";
  var TOO_MANY = "Now, try to do it using fewer operations.";
  var DATA = [
    { seq: [0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0], best: 3, easy: true },
    { seq: [0, 3, 0, 1, 1, 0, 0, 3, 1, 0, 1, 1], best: 3, easy: false },
    { seq: [0, 2, 1, 0, 3, 0, 2, 3, 1, 2, 1, 1, 3, 0, 3], best: 5, easy: false }
  ];
  var bad = { right: false, score: 0, marks: null, message: NOT_WELL };
  if (step !== 0 && step !== 1 && step !== 2) {
    return bad;
  }
  var d = DATA[step];
  var n = d.seq.length;
  if (!Array.isArray(answer)) {
    return bad;
  }
  var seq = d.seq.slice();
  for (var k = 0; k < answer.length; k++) {
    var mv = answer[k];
    if (!Array.isArray(mv) || mv.length !== 2) {
      return bad;
    }
    var a = mv[0];
    var b = mv[1];
    if (typeof a !== "number" || typeof b !== "number" || a % 1 !== 0 || b % 1 !== 0 ||
        a < 0 || b > n - 1 || a >= b) {
      return bad;
    }
    for (var i = a, j = b; i < j; i++, j--) {
      var tmp = seq[i];
      seq[i] = seq[j];
      seq[j] = tmp;
    }
  }
  // Each shape must form one block: the same check as the original's checkResult.
  var found = {};
  var last = null;
  for (var c = 0; c < n; c++) {
    var cur = seq[c];
    if (last !== cur) {
      if (found[cur]) {
        var prev = null;
        for (var p = c - 1; p >= 0; p--) {
          if (seq[p] === cur) {
            prev = p;
            break;
          }
        }
        return { right: false, score: 0, marks: { cells: [c, prev] }, message: ERR };
      }
      found[cur] = true;
      last = cur;
    }
  }
  var moves = answer.length;
  if (moves <= d.best) {
    return { right: true, score: 1, marks: null, message: "" };
  }
  var score = (moves === d.best + 1) ? (d.easy ? 0.5 : 0.2) : (d.easy ? 0.25 : 0);
  if (score > 0) {
    return {
      right: true,
      score: score,
      marks: null,
      message: TOO_MANY
    };
  }
  return { right: false, score: 0, marks: null, message: TOO_MANY };
}

