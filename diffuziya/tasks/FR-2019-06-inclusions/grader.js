function grade(answer, step) {
  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  var TARGETS = [
    [[21, 17, 304, 267], [43, 36, 249, 116], [38, 165, 255, 91]],
    [[21, 17, 304, 267], [43, 36, 249, 116], [38, 165, 255, 91], [57, 52, 94, 81], [179, 55, 87, 78], [496, 21, 225, 260], [530, 40, 150, 220]],
    [[168, 79, 540, 145], [331, 14, 275, 269], [189, 93, 99, 103], [344, 31, 244, 26], [405, 105, 191, 100], [343, 88, 176, 90], [341, 230, 254, 44], [430, 124, 69, 42]]
  ];
  var ERROR = 'The red arrow is not present on both diagrams.';
  function fail(message) {
    return { right: false, score: 0, marks: null, message: message };
  }
  if (step !== 0 && step !== 1 && step !== 2) return fail('Unknown version.');
  var target = TARGETS[step];
  if (!Array.isArray(answer) || answer.length !== target.length) {
    return fail('The answer must have ' + target.length + ' rectangles.');
  }
  for (var i = 0; i < answer.length; i++) {
    var r = answer[i];
    if (!Array.isArray(r) || r.length !== 4) return fail('Each rectangle needs four numbers.');
    for (var k = 0; k < 4; k++) {
      if (typeof r[k] !== 'number' || !isFinite(r[k])) return fail('Each rectangle needs four numbers.');
    }
  }
  function inside(c, p) {
    return c[0] < p[0] && c[1] < p[1] && c[0] + c[2] > p[0] + p[2] && c[1] + c[3] > p[1] + p[3];
  }
  function arrows(rs) {
    var n = rs.length, i, j, a, b, boxes = [], parents = [], levels = [[]], list = [], found, lv;
    for (i = 0; i < n; i++) {
      boxes[i] = [];
      for (j = 0; j < n; j++) {
        if (j !== i && inside(rs[j], rs[i])) boxes[i].push(j);
      }
    }
    for (i = 0; i < n; i++) {
      parents[i] = [];
      for (a = 0; a < boxes[i].length; a++) {
        var above = false;
        for (b = 0; b < boxes[i].length; b++) {
          if (boxes[boxes[i][b]].indexOf(boxes[i][a]) >= 0) {
            above = true;
            break;
          }
        }
        if (!above) parents[i].push(boxes[i][a]);
      }
      if (parents[i].length === 0) levels[0].push(i);
    }
    lv = 0;
    do {
      found = false;
      for (a = 0; a < levels[lv].length; a++) {
        for (j = 0; j < n; j++) {
          if (parents[j].indexOf(levels[lv][a]) >= 0) {
            if (!levels[lv + 1]) levels[lv + 1] = [];
            if (levels[lv + 1].indexOf(j) < 0) levels[lv + 1].push(j);
            found = true;
          }
        }
      }
      lv++;
    } while (found);
    for (i = 1; i < levels.length; i++) {
      for (a = 0; a < levels[i].length; a++) {
        for (b = 0; b < parents[levels[i][a]].length; b++) {
          list.push([levels[i][a], parents[levels[i][a]][b]]);
        }
      }
    }
    return list;
  }
  var have = {};
  arrows(answer).forEach(function (e) {
    have[LETTERS[e[0]] + '_' + LETTERS[e[1]]] = true;
  });
  var need = arrows(target);
  for (i = 0; i < need.length; i++) {
    if (!have[LETTERS[need[i][0]] + '_' + LETTERS[need[i][1]]]) {
      return { right: false, score: 0, marks: { rects: [need[i][0]] }, message: ERROR };
    }
  }
  return { right: true, score: 1, marks: null, message: '' };
}

