function grade(answer, step) {
  var PLACE = 'Click on the squares where the 5 beavers are.';
  var FAIL = 'The beavers are not in the right place. Try again.';
  var DATA = [
    [{x: 2, s: 1}, {x: 4, s: 1}, {x: 10, s: 1}, {x: 11, s: 1}, {x: 16, s: 1}],
    [{x: 2, s: 1}, {x: 4, s: 1}, {x: 10, s: -1}, {x: 11, s: 1}, {x: 16, s: -1}],
    [{x: 1, y: 1}, {x: 3, y: 4}, {x: 3, y: 2}, {x: 4, y: 0}, {x: 5, y: 3}]
  ];
  function bad(message, marks) {
    return { right: false, marks: marks, message: message };
  }
  function missing(nb, size) {
    return 'You must place exactly ' + nb + (size ? ' ' + size : '') + ' beavers.';
  }
  if (step !== 0 && step !== 1 && step !== 2) return bad(PLACE, null);
  var hard = step === 2;
  var n = hard ? 6 : 18;
  var total = hard ? n * n : n;
  var items = DATA[step];

  function isCell(v) {
    return v === 0 || v === 1 || (step === 1 && v === -1);
  }
  var ok = Array.isArray(answer) && answer.length === n;
  for (var x = 0; ok && x < n; x++) {
    if (hard) {
      ok = Array.isArray(answer[x]) && answer[x].length === n;
      for (var y0 = 0; ok && y0 < n; y0++) ok = isCell(answer[x][y0]);
    } else {
      ok = isCell(answer[x]);
    }
  }
  if (!ok) return bad(PLACE, null);

  var expected = [];
  for (var ex = 0; ex < n; ex++) {
    if (hard) {
      var col = [];
      for (var ey = 0; ey < n; ey++) col.push(0);
      expected.push(col);
    } else {
      expected.push(0);
    }
  }
  for (var i = 0; i < items.length; i++) {
    if (hard) expected[items[i].x][items[i].y] = 1;
    else expected[items[i].x] = items[i].s;
  }

  function valueAt(a, b) {
    return hard ? answer[a][b] : answer[a];
  }
  function expectedAt(a, b) {
    return hard ? expected[a][b] : expected[a];
  }
  function count(source, v) {
    var c = 0;
    for (var a = 0; a < n; a++) {
      if (hard) {
        for (var b = 0; b < n; b++) if (source(a, b) === v) c++;
      } else {
        if (source(a) === v) c++;
      }
    }
    return c;
  }
  function studentAt(a, b) { return valueAt(a, b); }
  function expectedCell(a, b) { return expectedAt(a, b); }
  function oneD(f) { return function (a) { return f(a, 0); }; }

  var placedCount = hard ? count(function (a, b) { return answer[a][b]; }, 0) : count(oneD(studentAt), 0);
  if (placedCount === total) return bad(PLACE, null);

  var nbSmall = hard ? 0 : count(oneD(expectedCell), -1);
  var nbBig = hard ? count(function (a, b) { return expected[a][b]; }, 1) : count(oneD(expectedCell), 1);

  function wrongCells() {
    var cells = [];
    for (var a = 0; a < n; a++) {
      if (hard) {
        for (var b = 0; b < n; b++) {
          if (answer[a][b] === 1 && expected[a][b] !== 1) cells.push([a, b]);
        }
      } else if (answer[a] !== 0 && answer[a] !== expected[a]) {
        cells.push(a);
      }
    }
    return cells.length ? { cells: cells } : null;
  }

  if (!hard) {
    if (count(oneD(studentAt), -1) !== nbSmall) return bad(missing(nbSmall, 'small'), wrongCells());
    if (count(oneD(studentAt), 1) !== nbBig) return bad(missing(nbBig, 'big'), wrongCells());
  } else if (count(function (a, b) { return answer[a][b]; }, 1) !== nbBig) {
    return bad(missing(nbBig), wrongCells());
  }

  var equal = true;
  for (var p = 0; equal && p < n; p++) {
    if (hard) {
      for (var q = 0; equal && q < n; q++) equal = answer[p][q] === expected[p][q];
    } else {
      equal = answer[p] === expected[p];
    }
  }
  if (equal) return { right: true, score: 1, marks: null, message: '' };
  return bad(FAIL, wrongCells());
}

