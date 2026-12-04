function grade(answer, step) {
  var VERSIONS = [
    { L: 17, lines: [
      [[0, 3], [2, 3], [1, 4]],
      [[1, 4], [2, 2], [1, 2], [0, 2], [1, 3]]
    ] },
    { L: 10, lines: [
      [[2, 1], [0, 1], [2, 2], [1, 2], [2, 1]],
      [[1, 3], [2, 2], [0, 3]],
      [[0, 1], [1, 1], [0, 1], [1, 1], [0, 1], [1, 2]]
    ] },
    { L: 16, lines: [
      [[1, 5], [2, 2], [0, 2]],
      [[1, 3], [2, 1], [0, 3], [2, 1], [0, 5], [1, 2]],
      [[0, 2], [1, 1], [0, 1], [2, 3], [1, 2], [2, 4]],
      [[2, 1], [0, 1], [2, 1], [1, 3], [2, 1]]
    ] }
  ];
  var TOOLS = ['the hammer', 'the screwdriver', 'the saw'];
  var ORDER = ['first', 'second', 'third', 'fourth'];
  var bad = { right: false, score: 0, marks: null, message: 'That is not a full placement of the tools.' };

  if (step !== 0 && step !== 1 && step !== 2) return bad;
  var V = VERSIONS[step];
  if (!Array.isArray(answer) || answer.length !== V.lines.length) return bad;
  for (var i = 0; i < V.lines.length; i++) {
    var row = answer[i];
    var seq = V.lines[i];
    if (!Array.isArray(row) || row.length !== seq.length) return bad;
    var end = 0;
    for (var b = 0; b < seq.length; b++) {
      var p = row[b];
      if (typeof p !== 'number' || p !== Math.floor(p) || p < end) return bad;
      end = p + seq[b][1];
    }
    if (end > V.L) return bad;
  }

  function toolAt(line, cell) {
    var positions = answer[line];
    var blocks = V.lines[line];
    for (var k = 0; k < blocks.length; k++) {
      if (positions[k] > cell) return -1;
      if (positions[k] + blocks[k][1] > cell) return blocks[k][0];
    }
    return -1;
  }

  for (var cell = 0; cell < V.L; cell++) {
    var usedTools = [];
    for (var line = 0; line < V.lines.length; line++) {
      var tool = toolAt(line, cell);
      if (tool === -1) {
        usedTools[line] = -1;
        continue;
      }
      var other = usedTools.indexOf(tool);
      if (other === -1) {
        usedTools[line] = tool;
        continue;
      }
      var errLine = (cell > 0 && toolAt(line, cell - 1) === tool) ? other : line;
      return {
        right: false,
        score: 0,
        marks: { line: errLine, cell: cell },
        message: 'The beaver of the ' + ORDER[errLine] + ' row can\'t take ' + TOOLS[tool] + ', because another beaver took it.'
      };
    }
  }
  return { right: true, score: 1, marks: null, message: '' };
}

