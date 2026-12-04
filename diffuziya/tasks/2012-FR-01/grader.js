function grade(answer, step) {
  var WALLS = [[0,0,0,0],[0,1,1,1],[0,0,0,0],[1,0,1,1],[0,0,0,0]];
  var DIRS = {N:[-1,0], S:[1,0], O:[0,-1], E:[0,1]};
  if (!Array.isArray(answer) || answer.length !== 2 || typeof answer[0] !== 'string' || typeof answer[1] !== 'string') {
    return {right:false, marks:null, message:"Give a sequence of moves for each frog."};
  }
  var seqs = [answer[0].toUpperCase(), answer[1].toUpperCase()];
  if (seqs[0].length === 0 || seqs[0].length !== seqs[1].length) {
    return {right:false, marks:null, message:"Give both frogs the same number of moves!"};
  }
  var rows = [0, 4], cols = [3, 3];
  var prevRows, prevCols;
  for (var s = 0; s < seqs[0].length; s++) {
    for (var animal = 0; animal < 2; animal++) {
      var letter = seqs[animal].charAt(s);
      var d = DIRS[letter];
      prevRows = rows[animal];
      prevCols = cols[animal];
      if (d) {
        rows[animal] += d[0];
        cols[animal] += d[1];
      }
      var r = rows[animal], c = cols[animal];
      if (c < 0 || c > 3 || r < 0 || r > 4) {
        var outCell = (r >= 0 && r <= 4 && c >= 0 && c <= 3) ? [r, c] : [prevRows, prevCols];
        return {right:false, marks:{step:s, frog:animal, cell:outCell}, message:"Oops! One of the frogs tries to go onto a wall or out of the grid!"};
      }
      if (WALLS[r][c]) {
        return {right:false, marks:{step:s, frog:animal, cell:[r, c]}, message:"Oops! One of the frogs tries to go onto a wall or out of the grid!"};
      }
    }
    if (rows[0] === rows[1] && cols[0] === cols[1]) {
      return {right:false, marks:{step:s, cell:[rows[0], cols[0]]}, message:"Oops! The two frogs collided!"};
    }
  }
  if (rows[0] !== 4 || rows[1] !== 0 || cols[0] !== 3 || cols[1] !== 3) {
    return {right:false, marks:{end:[[rows[0], cols[0]], [rows[1], cols[1]]]}, message:"The frogs did not swap their positions!"};
  }
  return {right:true, score:1, marks:null, message:""};
}

