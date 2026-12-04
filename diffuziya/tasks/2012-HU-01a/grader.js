function grade(answer, step) {
  var board = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
  var buttons = { A: [0, 0], B: [0, 1], C: [1, 1], D: [1, 0] };
  var presses = ['D', 'C', 'B', 'B'];
  if (!Array.isArray(answer) || answer.length !== 2 || !Number.isInteger(answer[0]) || !Number.isInteger(answer[1]) || answer[0] < 0 || answer[0] > 2 || answer[1] < 0 || answer[1] > 2) {
    return { right: false, marks: null, message: 'Click one square of the grid.' };
  }
  for (var p = 0; p < presses.length; p++) {
    var r = buttons[presses[p]][0];
    var c = buttons[presses[p]][1];
    var tl = board[r][c];
    var tr = board[r][c + 1];
    var br = board[r + 1][c + 1];
    var bl = board[r + 1][c];
    board[r][c] = bl;
    board[r][c + 1] = tl;
    board[r + 1][c + 1] = tr;
    board[r + 1][c] = br;
  }
  var found = [-1, -1];
  for (var i = 0; i < 3; i++) {
    for (var j = 0; j < 3; j++) {
      if (board[i][j] === 4) found = [i, j];
    }
  }
  if (answer[0] === found[0] && answer[1] === found[1]) return { right: true, marks: null, message: '' };
  return { right: false, marks: { cell: [answer[0], answer[1]] }, message: '' };
}

