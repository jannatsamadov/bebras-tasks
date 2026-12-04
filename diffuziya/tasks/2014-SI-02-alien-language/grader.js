function grade(answer, step) {
  var empty = 'Place the notes in the blue boxes to direct the robot.';
  var lv = step === 0 ? { count: 4, solutions: [[1, 2, 1, 3, 3]] }
    : step === 1 ? { count: 4, solutions: [[3, 2, 2, 1, 0, 1, 2], [1, 0, 1, 2, 2, 3, 2]] }
    : step === 2 ? { count: 3, solutions: [[1, 0, 1, 1, 0, 1, 0, 1, 2, 1, 2, 1]] }
    : null;
  if (!lv || !Array.isArray(answer) || answer.length === 0) {
    return { right: false, marks: null, message: empty };
  }
  for (var i = 0; i < answer.length; i++) {
    var n = answer[i];
    if (typeof n !== 'number' || n % 1 !== 0 || n < 0 || n >= lv.count) {
      return { right: false, marks: null, message: empty };
    }
  }
  for (var s = 0; s < lv.solutions.length; s++) {
    var sol = lv.solutions[s];
    if (sol.length !== answer.length) continue;
    var same = true;
    for (var j = 0; j < sol.length; j++) {
      if (sol[j] !== answer[j]) { same = false; break; }
    }
    if (same) return { right: true, score: 1, marks: null, message: 'Congratulations, you did it.' };
  }
  return {
    right: false,
    marks: null,
    message: 'With these notes, the robot will not arrive at the golden palace. Beaver does not whistle them, and the robot does not move. Retry with other notes.'
  };
}

