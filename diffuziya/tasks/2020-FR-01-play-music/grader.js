function grade(answer, step) {
  var LEVELS = [
    { cells: 2, max: 6, score: [1, 0, 0, 1, 4, 1, 3, 4, 1, 0, 3], double: false },
    { cells: 3, max: 9, score: [3, 4, 1, 0, 4, 0, 2, 3, 1, 0, 4, 1, 2, 3, 0, 3], double: false },
    { cells: 3, max: 5, score: [1, 3, 2, 3, 4, 0, 4, 1, 2, 0, 2, 3, 0, 3, 0, 4], double: true }
  ];
  var NO_MOVE = 'Move instruments in front of Beaver.';

  function fail(message) {
    return { right: false, score: 0, marks: null, message: message };
  }
  function isSlot(x) {
    return x === null || (typeof x === 'number' && x % 1 === 0 && x >= 0 && x <= 4);
  }
  function isState(st, cells) {
    if (!Array.isArray(st) || st.length !== cells) return false;
    for (var c = 0; c < cells; c++) {
      if (!isSlot(st[c])) return false;
      for (var d = 0; d < c; d++) {
        if (st[c] !== null && st[c] === st[d]) return false;
      }
    }
    return true;
  }
  function legalMove(prev, next, double) {
    var changed = [];
    for (var c = 0; c < next.length; c++) {
      if (next[c] !== prev[c]) changed.push(c);
    }
    if (changed.length === 1) {
      var k = next[changed[0]];
      return k !== null && prev.indexOf(k) < 0;
    }
    if (double && changed.length === 2 && changed[1] === changed[0] + 1 && changed[0] <= 1) {
      var a = next[changed[0]];
      var b = next[changed[1]];
      return a !== null && b === a + 1 && prev.indexOf(a) < 0 && prev.indexOf(b) < 0;
    }
    return false;
  }

  var lv = LEVELS[step];
  if (!lv || !Array.isArray(answer) || answer.length === 0) return fail(NO_MOVE);

  var prev = [];
  for (var c0 = 0; c0 < lv.cells; c0++) prev.push(null);
  for (var i = 0; i < answer.length; i++) {
    if (!isState(answer[i], lv.cells) || !legalMove(prev, answer[i], lv.double)) return fail(NO_MOVE);
    prev = answer[i];
  }

  var progress = 0;
  for (var j = 0; j < answer.length; j++) {
    while (progress < lv.score.length && answer[j].indexOf(lv.score[progress]) >= 0) progress++;
  }
  if (progress < lv.score.length) {
    return {
      right: false,
      score: 0,
      marks: { next: progress },
      message: 'This is not over. Beaver now needs to play the instrument circled in blue.'
    };
  }

  var tooMany = 'Now try to succeed in only ' + lv.max + ' moves. At each step, be careful about which instrument you are replacing.';
  if (answer.length <= lv.max) return { right: true, score: 1, marks: null, message: '' };
  if (answer.length === lv.max + 1) return { right: true, score: 0.5, marks: null, message: tooMany };
  return { right: false, score: 0, marks: { over: true }, message: tooMany };
}

