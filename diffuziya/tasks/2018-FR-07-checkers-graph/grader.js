function grade(answer, step) {
  var LETTERS = 'ABCDEFGH';
  var LEVELS = [
    { n: 4, edges: ['AB', 'BC', 'CD'] },
    { n: 5, edges: ['AB', 'AC', 'BC', 'BD', 'CE', 'DE'] },
    { n: 8, edges: ['AD', 'AG', 'DG', 'DF', 'CD', 'CF', 'CH', 'EH', 'CE', 'EB', 'BF'] }
  ];
  function bad(message) {
    return { right: false, marks: null, message: message };
  }
  function pairKey(e) {
    return e.charAt(0) < e.charAt(1) ? e : e.charAt(1) + e.charAt(0);
  }
  var lv = typeof step === 'number' ? LEVELS[step] : undefined;
  if (!lv) return bad('The answer is not valid.');
  if (!Array.isArray(answer) || answer.length !== lv.n) return bad('The answer is not valid.');
  var taken = {};
  for (var i = 0; i < lv.n; i++) {
    var p = answer[i];
    if (!Array.isArray(p) || p.length !== 2) return bad('The answer is not valid.');
    var c = p[0];
    var r = p[1];
    if (typeof c !== 'number' || typeof r !== 'number' || c % 1 !== 0 || r % 1 !== 0 || c < 0 || c > 6 || r < 0 || r > 6) {
      return bad('The answer is not valid.');
    }
    if (taken[c + ',' + r]) return bad('Two tokens cannot be on the same square.');
    taken[c + ',' + r] = true;
  }
  var mine = [];
  for (var a = 0; a < lv.n; a++) {
    for (var b = a + 1; b < lv.n; b++) {
      if (answer[a][0] === answer[b][0] || answer[a][1] === answer[b][1]) {
        mine.push(LETTERS.charAt(a) + LETTERS.charAt(b));
      }
    }
  }
  var goal = {};
  var have = {};
  lv.edges.forEach(function (e) {
    goal[pairKey(e)] = true;
  });
  mine.forEach(function (k) {
    have[k] = true;
  });
  for (var m = 0; m < mine.length; m++) {
    if (!goal[mine[m]]) {
      return { right: false, marks: { edges: [mine[m]] }, message: 'The connexion marked in red should not be there.' };
    }
  }
  for (var g = 0; g < lv.edges.length; g++) {
    if (!have[pairKey(lv.edges[g])]) {
      return { right: false, marks: { edges: [] }, message: 'A connexion of the objective is missing from your diagram.' };
    }
  }
  return { right: true, marks: null, message: '' };
}

