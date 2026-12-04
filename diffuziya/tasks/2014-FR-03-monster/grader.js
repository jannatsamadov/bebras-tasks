function grade(answer, step) {
  var MAX = [14, 30, 126];
  var BEST = [3, 4, 6];
  var NOT_FORM = 'Click to place dams.';
  if (step !== 0 && step !== 1 && step !== 2) return { right: false, score: 0, marks: null, message: NOT_FORM };
  if (!Array.isArray(answer)) return { right: false, score: 0, marks: null, message: NOT_FORM };
  var max = MAX[step];
  var lo = 0;
  var hi = max;
  var seen = {};
  for (var i = 0; i < answer.length; i++) {
    var r = answer[i];
    if (!Number.isInteger(r) || r < 0 || r > max || seen[r]) return { right: false, score: 0, marks: null, message: NOT_FORM };
    seen[r] = true;
    if (r >= lo && r <= hi) {
      if (r - lo >= hi - r) hi = r - 1;
      else lo = r + 1;
    }
  }
  var n = answer.length;
  if (lo < hi) {
    var zone = [];
    for (var z = lo; z <= hi; z++) zone.push(z);
    return { right: false, score: 0, marks: { zone: zone }, message: 'You did not trap the monster.' };
  }
  if (n > BEST[step]) {
    return { right: true, score: 0.5, marks: null, message: 'You caught the monster: ' + n + ' dams, the best is ' + BEST[step] + '.' };
  }
  return { right: true, score: 1, marks: null, message: '' };
}

