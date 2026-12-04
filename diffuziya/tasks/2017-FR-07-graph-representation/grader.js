function grade(answer, step) {
  var GRIDS = [
    ['B..', 'O..', '.OO'],
    ['BO.', 'OO.', '.O.'],
    ['BO.', 'B..', 'O..']
  ];
  var MISSING_PHOTOS = 'There are missing photos. Move the red ball to other cells, then click the button to add a photo.';
  var MISSING_LINES = 'There are missing black lines between some photos. Click on two photos to link them.';
  var NO_LINES = 'Now click on the photos to link them by lines, as explained in the statement.';
  var WRONG_LINE = 'At least one black line is incorrect. Click on it to remove it.';

  var rows = GRIDS[step];
  var cells = [];
  var balls = 0;
  for (var r = 0; r < rows.length; r++) {
    for (var c = 0; c < rows[r].length; c++) {
      var ch = rows[r].charAt(c);
      if (ch !== '.') cells.push({row: r, col: c});
      if (ch === 'B') balls++;
    }
  }

  function adjacent(a, b) {
    if (a.row === b.row) return Math.abs(a.col - b.col) === 1;
    if (Math.abs(a.row - b.row) !== 1) return false;
    if (a.col === b.col) return true;
    if (a.row % 2 === 0) return b.col === a.col - 1;
    return b.col === a.col + 1;
  }

  function keyOf(list) {
    return list.map(function (p) { return p.row + ',' + p.col; }).sort().join('_');
  }

  function pairOf(a, b) {
    return a < b ? [a, b] : [b, a];
  }

  function pairId(a, b) {
    return a < b ? a + '|' + b : b + '|' + a;
  }

  var configs = [];
  (function choose(start, chosen) {
    if (chosen.length === balls) {
      configs.push(chosen.slice());
      return;
    }
    for (var i = start; i < cells.length; i++) {
      chosen.push(cells[i]);
      choose(i + 1, chosen);
      chosen.pop();
    }
  })(0, []);

  var vertexList = configs.map(keyOf);
  var vertexSet = Object.create(null);
  vertexList.forEach(function (k) { vertexSet[k] = true; });

  var edgeList = [];
  var edgeSet = Object.create(null);
  configs.forEach(function (config) {
    config.forEach(function (from, j) {
      cells.forEach(function (to) {
        var taken = config.some(function (p) { return p.row === to.row && p.col === to.col; });
        if (taken || !adjacent(from, to)) return;
        var moved = config.slice();
        moved[j] = to;
        var pair = pairOf(keyOf(config), keyOf(moved));
        var id = pairId(pair[0], pair[1]);
        if (!edgeSet[id]) {
          edgeSet[id] = true;
          edgeList.push(pair);
        }
      });
    });
  });

  function bad(message, marks) {
    return {right: false, score: 0, marks: marks, message: message};
  }

  if (answer === null || typeof answer !== 'object' || Array.isArray(answer) || !Array.isArray(answer.v) || !Array.isArray(answer.e)) {
    return bad(MISSING_PHOTOS, null);
  }

  var photoKeys = [];
  var photoSet = Object.create(null);
  for (var a = 0; a < answer.v.length; a++) {
    var key = answer.v[a];
    if (typeof key !== 'string') return bad(MISSING_PHOTOS, null);
    if (!photoSet[key]) {
      photoSet[key] = true;
      photoKeys.push(key);
    }
  }

  var lineList = [];
  var lineSet = Object.create(null);
  for (var b = 0; b < answer.e.length; b++) {
    var pr = answer.e[b];
    if (!Array.isArray(pr) || pr.length !== 2 || typeof pr[0] !== 'string' || typeof pr[1] !== 'string') {
      return bad(MISSING_PHOTOS, null);
    }
    var lid = pairId(pr[0], pr[1]);
    if (!lineSet[lid]) {
      lineSet[lid] = true;
      lineList.push(pairOf(pr[0], pr[1]));
    }
  }

  var wrongPhotos = photoKeys.filter(function (k) { return !vertexSet[k]; });
  var missingPhotos = vertexList.filter(function (k) { return !photoSet[k]; });
  var wrongLines = lineList.filter(function (p) { return !edgeSet[pairId(p[0], p[1])]; });
  var missingLines = edgeList.filter(function (p) { return !lineSet[pairId(p[0], p[1])]; });
  var marks = {v: wrongPhotos, e: wrongLines};

  if (wrongPhotos.length > 0 || missingPhotos.length > 0) return bad(MISSING_PHOTOS, marks);
  if (lineList.length === 0) return bad(NO_LINES, marks);
  if (wrongLines.length > 0) return bad(WRONG_LINE, marks);
  if (missingLines.length > 0) return bad(MISSING_LINES, marks);
  return {right: true, score: 1, marks: null, message: ''};
}

