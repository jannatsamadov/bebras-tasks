function grade(answer, step) {
  var CFG = [
    { n: 5, k: 2 },
    { n: 7, k: 2 },
    { n: 15, k: 3 }
  ];
  var notValid = { right: false, marks: null, message: 'The bamboos are not in a valid order.' };
  var cfg = typeof step === 'number' && Number.isInteger(step) ? CFG[step] : undefined;
  if (!cfg) return notValid;
  var n = cfg.n;
  if (!Array.isArray(answer) || answer.length !== n) return notValid;
  var seen = [];
  for (var i = 0; i < n; i++) {
    var x = answer[i];
    if (typeof x !== 'number' || !Number.isInteger(x) || x < 0 || x >= n || seen[x]) return notValid;
    seen[x] = true;
  }
  var a = answer;
  var path = [];
  var find = function (index, current) {
    var iMin = 0;
    var iMax = n - 1;
    for (var j = index - 1; j >= 0; j--) {
      if (a[j] < a[index]) {
        iMin = j;
        break;
      }
    }
    for (var k = index + 1; k < n; k++) {
      if (a[k] < a[index]) {
        iMax = k;
        break;
      }
    }
    for (var m = iMin; m <= iMax; m++) {
      var cur = current.slice();
      if (a[m] > a[index]) {
        cur.push(m);
        find(m, cur);
      } else if (cur.length > path.length) {
        path = cur.slice();
      }
    }
  };
  var start = a.indexOf(0);
  find(start, [start]);
  var jumps = path.length - 1;
  if (jumps <= cfg.k) return { right: true, score: 1, marks: null, message: '' };
  return {
    right: false,
    marks: { bad: path.slice(cfg.k + 1) },
    message: 'Beaver was able to jump down ' + jumps + ' times. Beaver should be stuck after ' + cfg.k + ' jumps.'
  };
}

