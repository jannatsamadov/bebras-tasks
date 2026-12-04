function grade(answer, step) {
  var empty = { right: false, marks: null, message: "Please fill in all gray circles", score: 0 };
  var bad = { right: false, marks: null, message: "", score: 0 };
  try {
    if (step !== 0 && step !== 1 && step !== 2) return bad;
    var n = [3, 4, 6][step];
    var maxc = [100, 100, 16][step];
    var nW = step === 0 ? n : 2 * n;
    if (answer === null || typeof answer !== "object" || Array.isArray(answer)) return empty;
    var o = answer.o, w = answer.w, sq = answer.sq;
    if (!Array.isArray(o) || o.length !== n) return empty;
    for (var s = 0; s < n; s++) {
      if (o[s] === null || o[s] === undefined) return empty;
      if (!Number.isInteger(o[s]) || o[s] < 0 || o[s] >= n) return bad;
    }
    if (!Array.isArray(w)) return bad;
    if (nW > n) {
      if (!Array.isArray(sq) || sq.length !== nW - n) return bad;
      for (var k = 0; k < sq.length; k++) {
        if (!Number.isInteger(sq[k]) || sq[k] < 0 || sq[k] >= n) return bad;
      }
    }
    for (var j = 0; j < w.length; j++) {
      var c = w[j];
      if (!Array.isArray(c) || c.length !== 3) return bad;
      if (!Number.isInteger(c[0]) || c[0] < 0 || c[0] >= n) return bad;
      if (!Number.isInteger(c[1]) || c[1] < 0 || c[1] >= nW) return bad;
      if (c[2] !== -1 && c[2] !== 0 && c[2] !== 1) return bad;
    }
    var toC = function (id) { return id < n ? id : sq[id - n]; };
    var g = [];
    for (var i = 0; i < n; i++) g.push([]);
    for (var j2 = 0; j2 < w.length; j2++) {
      var l = toC(w[j2][0]), r = toC(w[j2][1]);
      if (l === r) continue;
      if (w[j2][2] < 0) g[l].push(r);
      else if (w[j2][2] > 0) g[r].push(l);
    }
    var np = [];
    for (var a = 0; a < n; a++) np.push(0);
    for (var a2 = 0; a2 < n; a2++) {
      for (var x = 0; x < g[a2].length; x++) np[g[a2][x]]++;
    }
    var alt = [];
    for (var st = 0; st < n; st++) {
      var best = -1;
      for (var cc = 0; cc < n; cc++) {
        if (np[cc] === 0 && (best === -1 || cc !== o[st])) best = cc;
      }
      if (best === -1) return bad;
      for (var y = 0; y < g[best].length; y++) np[g[best][y]]--;
      np[best] = -1;
      alt.push(best);
    }
    for (var s2 = 0; s2 < n; s2++) {
      if (alt[s2] !== o[s2]) {
        return { right: false, marks: { slot: s2 }, message: "They are in the wrong order. Use the scale again to find the right order.", score: 0 };
      }
    }
    var extra = w.length - maxc;
    if (step === 2 && extra > 0) {
      return { right: true, marks: null, message: "That's good, you found the correct order. Try using the scale fewer times.", score: Math.max(0.2, 1 - extra / 5) };
    }
    return { right: true, marks: null, message: "", score: 1 };
  } catch (e) {
    return bad;
  }
}

