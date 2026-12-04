function grade(answer, step) {
  var WEIGHTS = [[2, 3, 1], [3, 1, 4, 2], [3, 5, 4, 2, 6, 1]];
  var w = WEIGHTS[step];
  var bad = { right: false, marks: null, message: "The frisbees are not in a full order." };
  if (!w || !Array.isArray(answer) || answer.length !== w.length) return bad;
  var seen = {};
  for (var i = 0; i < answer.length; i++) {
    var x = answer[i];
    if (typeof x !== "number" || x % 1 !== 0 || x < 0 || x >= w.length || seen[x]) return bad;
    seen[x] = true;
  }
  var pairs = [];
  for (var p = 0; p + 1 < answer.length; p++) {
    if (w[answer[p]] > w[answer[p + 1]]) pairs.push(p);
  }
  if (pairs.length === 0) return { right: true, score: 1, marks: null, message: "" };
  return { right: false, marks: { pairs: pairs }, message: "That is not the right answer." };
}

