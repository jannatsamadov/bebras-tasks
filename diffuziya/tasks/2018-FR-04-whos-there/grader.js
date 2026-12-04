function grade(answer, step) {
  var SEQ = [
    [0, 1, 3, 3, 3, 0, 2, 4, 4, 4, 1, 1, 2, 1, 0, 3, 2, 2, 0, 2, 1, 3, 0, 4, 4],
    [2, 3, 1, 0, 2, 0, 1, 3, -101, -101, -103, -100, 0, -102, 2, 3, 0, 3, 2, 1, 1, 2, 3, 3, 2],
    [2, 0, 3, 5, 4, 1, 0, 0, 0, 2, 5, 1, 4, 4, 3, 5, 2, 3, 1, 0, 4, 1, 3, 5, 1, 2, 2, 3, 4, 5]
  ];
  var NOPE = { right: false, score: 0, marks: null, message: 'That is not an answer to this task.' };
  if (!Number.isInteger(step) || step < 0 || step > 2) return NOPE;
  if (!Array.isArray(answer)) return NOPE;
  if (answer.length === 0) return { right: false, score: 0, marks: null, message: 'You receive no points.' };
  var S = SEQ[step];
  var n = S.length;
  var pair = step === 2;
  var k = answer[0];
  if (!Number.isInteger(k) || k < 0 || k > n) return NOPE;
  var clicks = answer.slice(1);
  var lim = Math.min(k, n - 1);
  var last = 0;
  for (var c = 0; c < clicks.length; c++) {
    var w = clicks[c];
    if (!Number.isInteger(w) || w < last || w > lim) return NOPE;
    last = w;
  }

  var house = [];
  var prev = 0;
  var cur = 0;
  var groups = 0;
  var nClicks = 0;
  var p = 0;
  var err = null;
  var finished = false;
  var i, j, q, m, got;

  function count(x, list) {
    var t = 0;
    for (var a = 0; a < list.length; a++) if (list[a] === x) t++;
    return t;
  }

  for (i = 0; i <= lim && !finished; i++) {
    var s = S[i];
    if (s >= 0) {
      prev = cur;
      cur = s;
      house.push(s);
    } else {
      q = house.indexOf(-s - 100);
      if (q >= 0) house.splice(q, 1);
    }
    while (p < clicks.length && clicks[p] === i) {
      p++;
      nClicks++;
      got = -1;
      if (count(prev, house) >= 3) got = prev;
      else if (count(cur, house) >= 3) got = cur;
      if (got >= 0) {
        for (j = 0; j < 3; j++) house.splice(house.indexOf(got), 1);
        groups++;
      } else if (!err) {
        err = { at: i, kind: 'click', first: nClicks === 1 };
      }
      if (groups === 3) {
        finished = true;
        break;
      }
    }
    if (finished) break;
    if (i < k && !err) {
      m = count(prev, house.slice(0, house.length - 1));
      if (m >= 3) err = { at: i, kind: 'missed', shape: prev, first: nClicks === 0 };
    }
  }

  if (err) {
    var sg = '3 ' + (err.first ? '' : 'new identical ') + (pair ? 'pairs of ' : '') + 'shapes';
    if (err.kind === 'click') {
      return { right: false, score: 0, marks: { at: err.at, kind: 'click' }, message: "The house doesn't contain " + sg + '.' };
    }
    return { right: false, score: 0, marks: { at: err.at, kind: 'missed', shape: err.shape }, message: 'You missed a group of ' + sg + '.' };
  }
  if (groups === 3) return { right: true, score: 1, marks: null, message: '' };
  if (groups === 2) return { right: true, score: 0.5, marks: null, message: 'You receive some of the points.' };
  if (groups === 1 && step === 0) return { right: true, score: 0.3, marks: null, message: 'You receive some of the points.' };
  return { right: false, score: 0, marks: null, message: 'You receive no points.' };
}

