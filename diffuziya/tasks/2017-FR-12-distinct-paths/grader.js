function grade(answer, step) {
  var grids = [
    [['.','.','.','.'],['.','X','.','.'],['.','S','.','.']],
    [['S','.','.','.'],['.','.','.','.'],['.','.','X','X']],
    [['.','.','.','.','X','X'],['.','X','.','.','.','.'],['.','.','.','.','.','S']]
  ];
  var targets = [3, 5, 6];
  var g = grids[step];
  var rows = g.length;
  var cols = g[0].length;
  var sr = -1, sc = -1, numW = 0;
  for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
    if (g[r][c] === 'S') { sr = r; sc = c; numW++; }
    else if (g[r][c] === '.') numW++;
  }
  var target = targets[step];
  if (!Array.isArray(answer)) return {right:false, marks:null, message:'Answer must be a list of paths.'};
  if (answer.length !== target) return {right:false, marks:null, message:'You found ' + answer.length + ' paths, but there are ' + target + ' to find.'};
  var seen = [];
  for (var i = 0; i < answer.length; i++) {
    var p = answer[i];
    if (!Array.isArray(p)) return {right:false, marks:[i], message:'Path ' + (i+1) + ' is not valid.'};
    if (p.length !== numW) return {right:false, marks:[[i,0]], message:'Path ' + (i+1) + ' must visit all ' + numW + ' white boxes.'};
    var key = p.join('|');
    if (seen.indexOf(key) >= 0) return {right:false, marks:[i], message:'Path ' + (i+1) + ' is a duplicate.'};
    seen.push(key);
    var parts = String(p[0]).split(',');
    if (parts.length !== 2 || parseInt(parts[0]) !== sr || parseInt(parts[1]) !== sc)
      return {right:false, marks:[[i,0]], message:'Path ' + (i+1) + ' must start at the black circle.'};
    var visited = {};
    visited[sr+','+sc] = true;
    for (var j = 1; j < p.length; j++) {
      var pj = String(p[j]).split(',');
      if (pj.length !== 2) return {right:false, marks:[[i,j]], message:'Bad cell in path ' + (i+1) + '.'};
      var cr = parseInt(pj[0]), cc = parseInt(pj[1]);
      if (cr < 0 || cr >= rows || cc < 0 || cc >= cols || g[cr][cc] === 'X')
        return {right:false, marks:[[i,j]], message:'Path ' + (i+1) + ' goes through a blocked box.'};
      var vk = cr+','+cc;
      if (visited[vk]) return {right:false, marks:[[i,j]], message:'Path ' + (i+1) + ' visits a box twice.'};
      visited[vk] = true;
      var pp = String(p[j-1]).split(',');
      var pr = parseInt(pp[0]), pc = parseInt(pp[1]);
      if (Math.abs(cr-pr) + Math.abs(cc-pc) !== 1)
        return {right:false, marks:[[i,j-1],[i,j]], message:'Path ' + (i+1) + ' jumps between non-adjacent boxes.'};
    }
  }
  return {right:true, marks:null, message:''};
}
