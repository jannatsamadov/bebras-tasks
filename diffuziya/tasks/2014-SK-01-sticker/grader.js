function grade(answer, step) {
  var levels = [
    { n: 4, sols: [[3, 0, 2, 1]] },
    { n: 6, sols: [[2, 3, 0, 5, 1, 4], [2, 3, 0, 1, 5, 4]] },
    { n: 7, arrows: [[4, 0], [0, 2], [0, 5], [5, 6], [6, 1], [6, 3]] }
  ];
  var MISSING_STICKERS = "You haven't placed all the stickers.";
  var WRONG_ORDER = "This is not the right order.";
  var NO_ARROW = "Click on the stickers to link them with arrows.";
  var MISSING_ARROW = "There is not enough arrows.";
  var TOO_MANY_ARROWS = "There are too many arrows.";
  var WRONG_ARROW = "One of the arrows is not at the right place.";
  var lv = levels[step];
  if (!lv) return { right: false, marks: null, message: WRONG_ORDER };

  function okId(x) {
    return typeof x === 'number' && x % 1 === 0 && x >= 0 && x < lv.n;
  }

  if (!lv.arrows) {
    if (!Array.isArray(answer) || answer.length !== lv.n) return { right: false, marks: null, message: WRONG_ORDER };
    var used = {};
    for (var i = 0; i < lv.n; i++) {
      var s = answer[i];
      if (s === null) continue;
      if (!okId(s) || used[s]) return { right: false, marks: null, message: WRONG_ORDER };
      used[s] = true;
    }
    for (i = 0; i < lv.n; i++) {
      if (answer[i] === null) return { right: false, marks: null, message: MISSING_STICKERS };
    }
    var k, j, same;
    for (k = 0; k < lv.sols.length; k++) {
      same = true;
      for (j = 0; j < lv.n; j++) {
        if (answer[j] !== lv.sols[k][j]) { same = false; break; }
      }
      if (same) return { right: true, score: 1, marks: null, message: "" };
    }
    var best = null;
    for (k = 0; k < lv.sols.length; k++) {
      var wrongSlots = [];
      for (j = 0; j < lv.n; j++) {
        if (answer[j] !== lv.sols[k][j]) wrongSlots.push(j);
      }
      if (best === null || wrongSlots.length < best.length) best = wrongSlots;
    }
    return { right: false, marks: { slots: best }, message: WRONG_ORDER };
  }

  if (!Array.isArray(answer)) return { right: false, marks: null, message: NO_ARROW };
  var have = {};
  var mine = [];
  for (i = 0; i < answer.length; i++) {
    var e = answer[i];
    if (!Array.isArray(e) || e.length !== 2) return { right: false, marks: null, message: NO_ARROW };
    var a = e[0];
    var b = e[1];
    if (!okId(a) || !okId(b) || a === b) return { right: false, marks: null, message: NO_ARROW };
    var key = a + ',' + b;
    if (have[key]) return { right: false, marks: null, message: NO_ARROW };
    have[key] = true;
    mine.push([a, b]);
  }
  var solKeys = {};
  for (i = 0; i < lv.arrows.length; i++) solKeys[lv.arrows[i][0] + ',' + lv.arrows[i][1]] = true;
  var wrong = mine.filter(function (x) { return !solKeys[x[0] + ',' + x[1]]; });
  var marks = wrong.length ? { edges: wrong } : null;
  if (mine.length === 0) return { right: false, marks: null, message: NO_ARROW };
  if (mine.length < lv.arrows.length) return { right: false, marks: marks, message: MISSING_ARROW };
  if (mine.length > lv.arrows.length) return { right: false, marks: marks, message: TOO_MANY_ARROWS };
  for (i = 0; i < lv.arrows.length; i++) {
    if (!have[lv.arrows[i][0] + ',' + lv.arrows[i][1]]) return { right: false, marks: marks, message: WRONG_ARROW };
  }
  return { right: true, score: 1, marks: null, message: "" };
}

