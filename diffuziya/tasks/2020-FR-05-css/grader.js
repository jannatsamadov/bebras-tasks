function grade(answer, step) {
  var ATTR_TEXT = ['centered', 'bold', 'underlined', 'in italic', 'in uppercase', 'in small letters', 'in big letters', 'colored'];
  var LEVELS = [
    { rows: 3, checked: 2, styles: 2, perStyle: 3, rowCap: 3, objective: [[0, 1], [3]] },
    { rows: 4, checked: 4, styles: 3, perStyle: 3, rowCap: 1, objective: [[0, 1], [3], [0, 1], [3]] },
    { rows: 5, checked: 5, styles: 3, perStyle: 3, rowCap: 3, objective: [[0, 4, 2], [1, 3], [7], [0, 4, 2, 7], [1, 3, 7]] }
  ];
  var L = LEVELS[step];
  var bad = function (message) {
    return { right: false, score: 0, marks: null, message: message };
  };
  if (!L) return bad('This version does not exist.');
  var isId = function (x, max) {
    return typeof x === 'number' && x % 1 === 0 && x >= 0 && x < max;
  };
  var isList = function (x, max, cap) {
    if (!Array.isArray(x) || x.length > cap) return false;
    for (var i = 0; i < x.length; i++) if (!isId(x[i], max)) return false;
    return true;
  };
  if (!Array.isArray(answer) || answer.length !== 2) return bad('The answer is not complete.');
  var zones = answer[0];
  var rowStyles = answer[1];
  var rowSets = [];
  if (step === 0) {
    if (!isList(answer[0], 4, 3) || !isList(answer[1], 4, 3)) return bad('The answer is not complete.');
    rowSets = [answer[0], answer[1], answer[1]];
  } else {
    if (!Array.isArray(zones) || zones.length !== L.styles) return bad('The answer is not complete.');
    for (var s = 0; s < L.styles; s++) if (!isList(zones[s], 8, L.perStyle)) return bad('The answer is not complete.');
    if (!Array.isArray(rowStyles) || rowStyles.length !== L.rows) return bad('The answer is not complete.');
    for (var r = 0; r < L.rows; r++) if (!isList(rowStyles[r], L.styles, L.rowCap)) return bad('The answer is not complete.');
    for (var r2 = 0; r2 < L.rows; r2++) {
      var attrs = [];
      for (var k = 0; k < rowStyles[r2].length; k++) {
        var list = zones[rowStyles[r2][k]];
        for (var m = 0; m < list.length; m++) if (attrs.indexOf(list[m]) < 0) attrs.push(list[m]);
      }
      rowSets.push(attrs);
    }
  }
  var has = function (list, x) {
    return list.indexOf(x) >= 0;
  };
  for (var row = 0; row < L.checked; row++) {
    var target = L.objective[step === 0 ? Math.min(row, 1) : row];
    var cur = rowSets[row];
    var error = null;
    for (var i = 0; i < cur.length; i++) {
      if (!has(target, cur[i])) {
        error = 'The text in area ' + (row + 1) + ' is ' + ATTR_TEXT[cur[i]] + " but shouldn't.";
        break;
      }
    }
    for (var j = 0; j < target.length; j++) {
      if (!has(cur, target[j])) {
        error = 'The text in area ' + (row + 1) + ' should be ' + ATTR_TEXT[target[j]] + ' but is not.';
        break;
      }
    }
    if (error) return { right: false, score: 0, marks: { row: row }, message: error };
  }
  return { right: true, score: 1, marks: null, message: '' };
}

