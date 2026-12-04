function grade(answer, step) {
  var names = 'ABCD';
  var time = { A: 12, B: 3, C: 5, D: 6 };
  var accepted = ['BCDA'];
  var notAll = { right: false, marks: null, message: 'Put all four names in order.' };
  if (typeof answer !== 'string' || answer.length !== 4) return notAll;
  for (var i = 0; i < 4; i++) {
    var c = answer.charAt(i);
    if (names.indexOf(c) < 0 || answer.indexOf(c) !== answer.lastIndexOf(c)) return notAll;
  }
  if (accepted.indexOf(answer) >= 0) return { right: true, marks: null, message: '' };
  var marked = [];
  for (var a = 0; a < 4; a++) {
    for (var b = a + 1; b < 4; b++) {
      var x = answer.charAt(a);
      if (time[x] > time[answer.charAt(b)] && marked.indexOf(x) < 0) marked.push(x);
    }
  }
  return {
    right: false,
    marks: { castors: marked },
    message: 'Not the best order: a long talk comes before a shorter one.'
  };
}

