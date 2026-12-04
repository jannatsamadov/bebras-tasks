function grade(answer, step) {
  var NOT_PLACED = 'Place all beavers in the grid boxes.';
  var NOT_RIGHT = 'Beavers are not placed right.';
  var SIZE = [3, 4, 5];
  var RULES = [
    [
      function (a) { return a.back === 2; },
      function (a) { return a.up === 0 && a.back >= 1; },
      function (a) { return a.up === 1 && a.down === 1; }
    ],
    [
      function (a) { return a.up === 2 && a.down === 1; },
      function (a) { return a.front === 0; },
      function (a) { return a.down === 3 && a.downFront === 1 && a.downBack === 2; },
      function (a) { return a.front === 3 && a.down === 0; }
    ],
    [
      function (a) { return a.up === 3 && a.upFront === 1 && a.upBack === 2; },
      function (a) { return a.up === 4 && a.upFront === 3 && a.upBack === 1; },
      function (a) { return a.up === 1 && a.upFront === 1; },
      function (a) { return a.up === 0; },
      function (a) { return a.up === 2 && a.upFront === 2; }
    ]
  ];
  if (step !== 0 && step !== 1 && step !== 2) return { right: false, score: 0, marks: null, message: NOT_PLACED };
  var n = SIZE[step];
  if (!Array.isArray(answer) || answer.length !== n) return { right: false, score: 0, marks: null, message: NOT_PLACED };
  var taken = [];
  var missing = [];
  var i;
  for (i = 0; i < n * n; i++) taken.push(false);
  for (i = 0; i < n; i++) {
    var cell = answer[i];
    if (cell === null) {
      missing.push(i);
      continue;
    }
    if (typeof cell !== 'number' || cell % 1 !== 0 || cell < 0 || cell >= n * n || taken[cell]) {
      return { right: false, score: 0, marks: null, message: NOT_PLACED };
    }
    taken[cell] = true;
  }
  if (missing.length > 0) return { right: false, score: 0, marks: { missing: missing }, message: NOT_PLACED };
  var row = [];
  var col = [];
  for (i = 0; i < n; i++) {
    row.push(Math.floor(answer[i] / n));
    col.push(answer[i] % n);
  }
  var wrong = [];
  var a = { up: 0, down: 0, front: 0, back: 0, upFront: 0, upBack: 0, downFront: 0, downBack: 0 };
  for (i = 0; i < n; i++) {
    a.up = 0; a.down = 0; a.front = 0; a.back = 0;
    a.upFront = 0; a.upBack = 0; a.downFront = 0; a.downBack = 0;
    for (var j = 0; j < n; j++) {
      if (j === i) continue;
      var inFront = col[j] > col[i];
      var behind = col[j] < col[i];
      if (row[j] < row[i]) {
        a.up++;
        if (inFront) a.upFront++;
        if (behind) a.upBack++;
      } else if (row[j] > row[i]) {
        a.down++;
        if (inFront) a.downFront++;
        if (behind) a.downBack++;
      }
      if (inFront) a.front++;
      if (behind) a.back++;
    }
    if (!RULES[step][i](a)) wrong.push(i);
  }
  if (wrong.length > 0) return { right: false, score: 0, marks: { beavers: wrong }, message: NOT_RIGHT };
  return { right: true, score: 1, marks: null, message: '' };
}

