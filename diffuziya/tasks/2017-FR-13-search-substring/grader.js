function grade(answer, step) {
  var LEVELS = [
    { n: 6, easy: true, optimal: 100 },
    { n: 8, easy: false, optimal: 100 },
    { n: 12, easy: false, optimal: 12 }
  ];
  var MSG = {
    empty: 'Select a piece to search for in the library.',
    partial: 'You can find the longest piece with fewer tries.',
    wrong: 'You have not found the longest piece that exists in the library, keep going.',
    bad: 'Your answer is not well formed.'
  };
  function fail(message) {
    return { right: false, score: 0, marks: null, message: message };
  }
  try {
    var lv = LEVELS[step];
    if (!lv || !answer || typeof answer !== 'object' || Array.isArray(answer)) return fail(MSG.bad);
    var seed = answer.seed;
    var list = answer.searches;
    if (typeof seed !== 'number' || Math.floor(seed) !== seed || !Array.isArray(list)) return fail(MSG.bad);
    if (list.length === 0) return fail(MSG.empty);
    if (list.length > 500) return fail(MSG.bad);
    var n = lv.n;
    var S = [];
    for (var i = 0; i < list.length; i++) {
      var q = list[i];
      if (!Array.isArray(q) || q.length !== 2) return fail(MSG.bad);
      var a = q[0];
      var b = q[1];
      if (typeof a !== 'number' || typeof b !== 'number' || Math.floor(a) !== a || Math.floor(b) !== b || a < 0 || b > n - 1 || a > b) {
        return fail(MSG.bad);
      }
      S.push([a, b]);
    }

    var a32 = seed >>> 0;
    function rnd() {
      a32 = (a32 + 0x6d2b79f5) >>> 0;
      var t = a32;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    var T = [];
    for (var r = 0; r < n; r++) {
      T.push([]);
      for (var c = 0; c < n; c++) T[r].push(null);
    }
    var minLen = lv.easy ? 3 : 2;
    var maxLen = lv.easy ? 3 : n;
    for (var col = 0; col < n; col++) {
      for (var row = 0; row <= col; row++) {
        var len0 = col - row + 1;
        if (len0 < minLen) T[row][col] = 1;
        if (len0 > maxLen) T[row][col] = 0;
      }
    }

    function visit(row, col, down, left, fn) {
      var r0 = down ? row : 0;
      var r1 = down ? n - 1 : row;
      var c0 = left ? 0 : col;
      var c1 = left ? col : n - 1;
      for (var y = r0; y <= r1; y++) {
        for (var x = Math.max(c0, y); x <= c1; x++) fn(y, x);
      }
    }
    function countNulls(row, col, down, left, limit) {
      var k = 0;
      visit(row, col, down, left, function (y, x) {
        if (T[y][x] === null && x - y + 1 > limit) k++;
      });
      return k;
    }

    var best = 0;
    function process(row, col) {
      if (T[row][col] !== null) return T[row][col];
      var allWinners = countNulls(0, 0, true, false, best);
      var removed = countNulls(row, col, false, false, best);
      var rem0 = allWinners - removed;
      var rem1 = countNulls(0, 0, true, false, col - row + 1);
      var v;
      if (rem0 > rem1) v = 0;
      else if (rem0 < rem1 || rem0 === 0) v = 1;
      else v = Math.floor(rnd() * 2);
      if (v === 0) {
        visit(row, col, false, false, function (y, x) { T[y][x] = 0; });
      } else {
        best = Math.max(best, col - row + 1);
        visit(row, col, true, true, function (y, x) { T[y][x] = 1; });
      }
      return v;
    }

    for (var k = 0; k < S.length; k++) process(S[k][0], S[k][1]);

    var bestLen = 0;
    var bestIdx = -1;
    for (var m = 0; m < S.length; m++) {
      var l = S[m][1] - S[m][0] + 1;
      if (T[S[m][0]][S[m][1]] === 1 && l > bestLen) {
        bestLen = l;
        bestIdx = m;
      }
    }
    if (bestIdx < 0) return fail(MSG.wrong);

    for (var y = 0; y < n; y++) {
      for (var x = y; x < n; x++) {
        if (x - y + 1 > bestLen && T[y][x] !== 0) {
          return { right: false, score: 0, marks: { piece: S[bestIdx] }, message: MSG.wrong };
        }
      }
    }

    var count = 0;
    for (var p = 0; p < S.length; p++) {
      var s0 = S[p][0];
      var e0 = S[p][1];
      if (lv.easy && e0 - s0 + 1 !== 3) continue;
      var again = false;
      for (var j = p + 1; j < S.length; j++) {
        if (S[j][0] === s0 && S[j][1] === e0) again = true;
      }
      if (!again) count++;
    }

    if (count <= lv.optimal) return { right: true, score: 1, marks: null, message: '' };
    var score = Math.max(0, 1 - (count - lv.optimal) * 0.25);
    if (score > 0) return { right: true, score: score, marks: null, message: MSG.partial };
    return { right: false, score: 0, marks: null, message: MSG.partial };
  } catch (err) {
    return fail(MSG.bad);
  }
}

