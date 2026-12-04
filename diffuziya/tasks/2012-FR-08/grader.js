function grade(answer, step) {
  var START = [[1,0,0,0,0,0,1,0],[0,1,0,0,0,1,0,0],[0,1,0,0,0,1,0,0],[0,1,0,0,0,0,0,1],[1,0,0,0,1,0,0,0],[0,0,1,0,0,0,1,0],[0,0,1,0,0,1,0,0],[0,1,1,0,1,0,0,1]];
  var BEAVER = [[0,0,1,1,1,1,0,0],[0,1,0,0,0,0,1,0],[1,0,0,0,0,0,0,1],[1,0,1,0,0,1,0,1],[1,0,0,0,0,0,0,1],[1,0,0,1,1,0,0,1],[0,1,0,1,1,0,1,0],[0,0,1,1,1,1,0,0]];
  var invalid = {right: false, marks: null, message: 'That is not a valid drawing.'};
  try {
    if (!Array.isArray(answer) || answer.length !== 7) return invalid;
    for (var r = 0; r < 7; r++) {
      var row = answer[r];
      if (!Array.isArray(row) || row.length !== 7) return invalid;
      for (var c = 0; c < 7; c++) {
        if (row[c] !== 0 && row[c] !== 1) return invalid;
      }
    }
    var pic = START.map(function (line) { return line.slice(); });
    for (r = 0; r < 7; r++) {
      for (c = 0; c < 7; c++) {
        if (answer[r][c] === 1) {
          for (var i = r; i < r + 2; i++) {
            for (var j = c; j < c + 2; j++) {
              pic[i][j] = 1 - pic[i][j];
            }
          }
        }
      }
    }
    var cells = [];
    for (var y = 0; y < 8; y++) {
      for (var x = 0; x < 8; x++) {
        if (pic[y][x] !== BEAVER[y][x]) cells.push([y, x]);
      }
    }
    if (cells.length === 0) return {right: true, score: 1, marks: null, message: ''};
    return {right: false, marks: {cells: cells}, message: 'Not the beaver yet: the red squares are wrong.'};
  } catch (err) {
    return invalid;
  }
}

