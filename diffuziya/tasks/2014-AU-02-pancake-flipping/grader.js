function grade(answer, step) {
  var VERSIONS = [
    { start: [1, 2, 0, 4, 3], max: 4 },
    { start: [2, 1, 3, 0, 5, 4], max: 5 },
    { start: [2, 5, 10, 1, 7, 9, 0, 6, 11, 3, 8, 4], max: 15 }
  ];
  var fail = function (message) {
    return { right: false, score: 0, marks: null, message: message };
  };
  var v = VERSIONS[step];
  if (!v) return fail("This version does not exist.");
  if (!Array.isArray(answer)) return fail("The answer is not a list of flips.");
  var n = v.start.length;
  var i, p;
  for (i = 0; i < answer.length; i++) {
    p = answer[i];
    if (typeof p !== "number" || p % 1 !== 0 || p < 0 || p >= n) {
      return fail("Each flip must be on a pancake of the pile.");
    }
  }
  var s = v.start.slice();
  for (i = 0; i < answer.length; i++) {
    p = answer[i];
    for (var a = 0, b = p; a < b; a++, b--) {
      var x = s[a];
      s[a] = s[b];
      s[b] = x;
    }
  }
  var wrong = [];
  for (i = 0; i < n; i++) {
    if (s[i] !== i) wrong.push(i);
  }
  if (wrong.length > 0) {
    return { right: false, score: 0, marks: { pancakes: wrong }, message: "The pancakes are not in the right order." };
  }
  var k = answer.length;
  if (k <= v.max) return { right: true, score: 1, marks: null, message: "" };
  return {
    right: true,
    score: 0.5,
    marks: null,
    message: "You solved it in " + k + " flips. It is possible to do better" + (k <= 2 * v.max ? " (but it is not easy)" : "")
  };
}

