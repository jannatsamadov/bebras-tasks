function grade(answer, step) {
  var CFG = [
    { n: 3, nt: 2, easy: true, T: 1 },
    { n: 4, nt: 2, easy: false, T: 2 },
    { n: 8, nt: 3, easy: false, T: 5 }
  ];
  var L = ["A", "B", "C", "D", "E", "F", "G", "H"];
  function bad(m, marks) {
    return { right: false, score: 0, marks: marks || null, message: m };
  }
  if (!Number.isInteger(step) || step < 0 || step > 2) return bad("Your answer is not valid.");
  var c = CFG[step];
  if (!Array.isArray(answer) || answer.length !== 3) return bad("Your answer is not valid.");
  var tube = answer[0], pours = answer[1], sent = answer[2];
  function okIndex(x) { return Number.isInteger(x) && x >= 0 && x < c.n; }
  if (tube !== null && !okIndex(tube)) return bad("Your answer is not valid.");
  if (!Array.isArray(pours) || pours.length !== c.nt) return bad("Your answer is not valid.");
  for (var k = 0; k < pours.length; k++) {
    if (!Array.isArray(pours[k])) return bad("Your answer is not valid.");
    for (var m = 0; m < pours[k].length; m++) {
      if (!okIndex(pours[k][m])) return bad("Your answer is not valid.");
    }
  }
  if (typeof sent !== "boolean") return bad("Your answer is not valid.");

  if (tube === null) return bad("Select the polluted tube before validating.");
  if (!sent) return bad("You can't guess which tube is polluted. Start by pouring some water in all the numbered tubes, then analyse them.");

  function pattern(used, s) {
    return used.map(function (t) { return t.indexOf(s) >= 0; });
  }
  function polluted(used) {
    var i, j, s;
    for (i = 0; i < c.n; i++) {
      var pi = pattern(used, i);
      for (j = i + 1; j < c.n; j++) {
        var pj = pattern(used, j);
        if (pi.every(function (x, q) { return x === pj[q]; })) return [i, j];
      }
    }
    if (!c.easy) return [c.T];
    for (s = 0; s < c.n; s++) {
      if (!used.some(function (t) { return t.indexOf(s) >= 0; })) return [s];
    }
    return [c.T];
  }

  var found = polluted(pours);
  var truth = found.length > 1 ? (found[0] === tube ? found[1] : found[0]) : found[0];
  if (truth === tube) return { right: true, score: 1, marks: null, message: "" };
  return bad("The tube that was polluted was tube " + L[truth] + ", not tube " + L[tube] + ".", { tube: tube });
}

