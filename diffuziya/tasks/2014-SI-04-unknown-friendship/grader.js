function grade(answer, step) {
  var sizes = [6, 8, 12];
  var n = sizes[step];
  var malformed = { right: false, score: 0, marks: null, message: 'The answer is not well formed.' };
  if (n === undefined || !Array.isArray(answer) || answer.length !== n) return malformed;
  var taken = {};
  for (var c = 0; c < n; c++) {
    var v = answer[c];
    if (v === -1) continue;
    if (typeof v !== 'number' || v % 1 !== 0 || v < 0 || v >= n || taken[v]) return malformed;
    taken[v] = true;
  }
  var unplaced = [];
  var wrong = [];
  for (var i = 0; i < n; i++) {
    if (answer[i] === -1) unplaced.push(i);
    else if (answer[i] !== i) wrong.push(i);
  }
  if (unplaced.length) {
    return { right: false, score: 0, marks: { bad: unplaced }, message: 'Place all names in rectangles.' };
  }
  if (wrong.length) {
    return { right: false, score: 0, marks: { bad: wrong }, message: 'Friends are not in the right place. Try again.' };
  }
  return { right: true, score: 1, marks: null, message: '' };
}

