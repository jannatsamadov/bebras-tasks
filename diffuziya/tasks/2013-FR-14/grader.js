function grade(answer, step) {
  var SHAPES = [[1,1,1,2,2,1,1,2],[2,2,0,1,0,0,0,2],[1,2,1,2,1,0,0,0],[2,1,0,2,1,0,1,1],[1,1,2,0,1,0,2,1],[0,1,2,0,2,2,2,0],[0,0,0,2,1,1,1,0],[2,1,1,2,0,1,1,2]];
  var COLORS = [[1,2,2,1,1,1,2,2],[1,1,0,1,0,0,0,1],[2,2,2,1,2,0,0,0],[2,2,0,1,2,0,1,2],[1,2,1,0,2,0,1,1],[0,2,2,0,1,2,1,0],[0,0,0,1,2,1,2,0],[1,1,2,1,0,2,1,1]];
  function fail(message) {
    return { right: false, score: 0, marks: null, message: message };
  }
  if (!Array.isArray(answer)) return fail('That is not a valid answer.');
  var board = COLORS.map(function (row) { return row.slice(); });
  for (var i = 0; i < answer.length; i++) {
    var move = answer[i];
    if (!Array.isArray(move) || move.length !== 2 || !Number.isInteger(move[0]) || !Number.isInteger(move[1]) ||
        move[0] < 0 || move[0] > 7 || move[1] < 0 || move[1] > 7) {
      return fail('That is not a valid answer.');
    }
    if (SHAPES[move[0]][move[1]] !== 2) return fail('You can only flip square pieces!');
    board[move[0]][move[1]] = 3 - board[move[0]][move[1]];
  }
  var oddRows = [];
  var oddCols = [];
  for (var r = 0; r < 8; r++) {
    var blackInRow = 0;
    for (var c = 0; c < 8; c++) if (board[r][c] === 2) blackInRow++;
    if (blackInRow % 2) oddRows.push(r);
  }
  for (var col = 0; col < 8; col++) {
    var blackInCol = 0;
    for (var row = 0; row < 8; row++) if (board[row][col] === 2) blackInCol++;
    if (blackInCol % 2) oddCols.push(col);
  }
  if (!oddRows.length && !oddCols.length) return { right: true, score: 1, marks: null, message: '' };
  var parts = [];
  if (oddRows.length) parts.push(oddRows.length + (oddRows.length > 1 ? ' rows' : ' row'));
  if (oddCols.length) parts.push(oddCols.length + (oddCols.length > 1 ? ' columns' : ' column'));
  return {
    right: false,
    score: 0,
    marks: { rows: oddRows, cols: oddCols },
    message: 'Not yet: an odd number of black pieces in ' + parts.join(' and ') + '.'
  };
}

