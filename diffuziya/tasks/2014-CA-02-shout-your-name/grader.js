function grade(answer, step) {
  var solution = [1, 5, 6, 3, 4, 2, 0];
  var initial = [3, 2, 4, 0, 1, 5, 6];
  var failure = "That is not the right order. Try another sequence.";
  var moveNames = "Move the names into the right order.";

  function same(a, b) {
    for (var i = 0; i < 7; i++) {
      if (a[i] !== b[i]) return false;
    }
    return true;
  }

  if (!Array.isArray(answer) || answer.length !== 7) {
    return { right: false, score: 0, marks: null, message: failure };
  }
  var seen = {};
  for (var i = 0; i < 7; i++) {
    var v = answer[i];
    if (typeof v !== "number" || v % 1 !== 0 || v < 0 || v > 6 || seen[v]) {
      return { right: false, score: 0, marks: null, message: failure };
    }
    seen[v] = true;
  }
  if (same(answer, initial)) {
    return { right: false, score: 0, marks: null, message: moveNames };
  }
  if (same(answer, solution)) {
    return { right: true, score: 1, marks: null, message: "" };
  }
  return { right: false, score: 0, marks: null, message: failure };
}

