function grade(answer, step) {
  var LEVELS = [
    { tunnels: [1, 0], n: 4 },
    { tunnels: [0, 1, 0], n: 4 },
    { tunnels: [1, 0, 2, 1], n: 5 }
  ];
  var WRONG = 'That is not the right answer.';
  var level = typeof step === 'number' && LEVELS[step] ? LEVELS[step] : null;
  if (!level) return { right: false, score: 0, marks: null, message: WRONG };
  var n = level.n;
  if (!Array.isArray(answer) || answer.length !== n) {
    return { right: false, score: 0, marks: null, message: WRONG };
  }
  var missing = [];
  for (var i = 0; i < n; i++) {
    var v = answer[i];
    if (v === null) {
      missing.push(i);
    } else if (!Number.isInteger(v) || v < 0 || v >= n) {
      return { right: false, score: 0, marks: null, message: WRONG };
    }
  }
  if (missing.length > 0) {
    return {
      right: false,
      score: 0,
      marks: { slots: missing },
      message: 'Not all the beavers have gone to the other side.'
    };
  }
  var beavers = [];
  for (var b = 0; b < n; b++) beavers.push(b);
  for (var t = 0; t < level.tunnels.length; t++) {
    var kind = level.tunnels[t];
    if (kind === 0) {
      beavers.reverse();
    } else if (kind === 1) {
      var first = beavers[0];
      beavers[0] = beavers[n - 1];
      beavers[n - 1] = first;
    } else if (kind === 2) {
      var third = beavers[2];
      beavers[2] = beavers[1];
      beavers[1] = third;
    }
  }
  var wrong = [];
  for (var k = 0; k < n; k++) {
    if (answer[k] !== beavers[k]) wrong.push(k);
  }
  if (wrong.length > 0) {
    return { right: false, score: 0, marks: { slots: wrong }, message: WRONG };
  }
  return { right: true, score: 1, marks: null, message: 'Well done, you succeeded!' };
}

