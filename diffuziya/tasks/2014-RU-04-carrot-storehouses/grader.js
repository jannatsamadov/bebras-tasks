function grade(answer, step) {
  var LEVELS = [
    { n: 16, lines: 5, start: 0, end: 10, min: 2 },
    { n: 16, lines: 5, start: 1, end: 15, min: 3 },
    { n: 32, lines: 6, start: 13, end: 31, min: 4 }
  ];
  var NOT_SELECTED = 'Click on the boxes to select.';
  var lv = LEVELS[step];
  if (!lv || !Array.isArray(answer) || answer.length === 0) {
    return { right: false, marks: null, message: NOT_SELECTED };
  }
  var maxId = (1 << lv.lines) - 1;
  var seen = {};
  var spans = [];
  var i;
  for (i = 0; i < answer.length; i++) {
    var id = answer[i];
    if (typeof id !== 'number' || id % 1 !== 0 || id < 1 || id > maxId || seen[id]) {
      return { right: false, marks: null, message: NOT_SELECTED };
    }
    seen[id] = true;
    var row = 0;
    while ((1 << (row + 1)) <= id) row++;
    var width = lv.n >> row;
    var k = id - (1 << row);
    spans.push([k * width, (k + 1) * width]);
  }

  var inStart = {};
  inStart[lv.start] = true;
  var grew = true;
  while (grew) {
    grew = false;
    for (i = 0; i < spans.length; i++) {
      var a = spans[i][0];
      var b = spans[i][1];
      if (!!inStart[a] !== !!inStart[b]) {
        inStart[a] = true;
        inStart[b] = true;
        grew = true;
      }
    }
  }

  var count = answer.length;
  if (!inStart[lv.end]) {
    var stray = [];
    for (i = 0; i < count; i++) {
      if (!inStart[spans[i][0]]) stray.push(answer[i]);
    }
    return {
      right: false,
      marks: { cells: stray },
      message: 'The selected boxes do not let you find the number of pieces in the black frame.'
    };
  }
  if (count <= lv.min) {
    return { right: true, score: 1, marks: null, message: '' };
  }

  var via = {};
  via[lv.start] = -1;
  var queue = [lv.start];
  for (var q = 0; q < queue.length; q++) {
    for (i = 0; i < spans.length; i++) {
      var from = queue[q];
      var other = spans[i][0] === from ? spans[i][1] : spans[i][1] === from ? spans[i][0] : null;
      if (other !== null && !(other in via)) {
        via[other] = i;
        queue.push(other);
      }
    }
  }
  var onPath = {};
  var v = lv.end;
  while (v !== lv.start) {
    var bi = via[v];
    onPath[bi] = true;
    v = spans[bi][0] === v ? spans[bi][1] : spans[bi][0];
  }
  var extra = [];
  for (i = 0; i < count; i++) {
    if (!onPath[i]) extra.push(answer[i]);
  }
  return {
    right: false,
    marks: { cells: extra.length ? extra : answer.slice() },
    message: 'You have selected ' + count + ' boxes. Try selecting fewer boxes.'
  };
}

