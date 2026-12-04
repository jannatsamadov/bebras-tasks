function grade(answer, step) {
  try {
    if (!Array.isArray(answer)) return {right:false, marks:null, message:'Invalid answer.'};
    var levels = ['easy','medium','hard'];
    var level = levels[step];
    var data = {
      easy: {walls:{horizontal:[[3,0,0,0],[1,0,0,0],[2,0,0,0]],vertical:[[0,0,0,0,0],[0,0,0,0,0]]},rooms:[[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0]],maxThickness:3},
      medium: {walls:{horizontal:[[3,0,0],[0,0,0],[0,0,0]],vertical:[[2,0,0,0],[0,0,0,0]]},rooms:[[1,0,0,0],[0,0,0,0],[0,0,0,0]],maxThickness:3},
      hard: {walls:{horizontal:[[12,0,0],[0,0,0],[0,0,0],[0,0,0]],vertical:[[8,0,0,0],[0,0,0,0],[0,0,0,0]]},rooms:[[1,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],maxThickness:19}
    };
    var rngState = 1;
    function nextInt(min, max) {
      rngState = (rngState * 1103515245 + 12345) & 0x7fffffff;
      return min + (rngState % (max - min + 1));
    }
    var d = data[level];
    var numRows = d.rooms.length;
    var numCols = d.rooms[0].length;
    var walls = { horizontal: [], vertical: [] };
    for (var r = 0; r < d.walls.horizontal.length; r++) {
      walls.horizontal.push([]);
      for (var c = 0; c < d.walls.horizontal[r].length; c++) {
        var th = d.walls.horizontal[r][c];
        if (!(r === 0 && c === 0)) {
          var mn = (level === 'hard') ? 8 : ((level === 'easy' && c === 2) ? 2 : 1);
          th = nextInt(mn, d.maxThickness);
        }
        walls.horizontal[r].push({ thickness: th, broken: false });
      }
    }
    for (var r = 0; r < d.walls.vertical.length; r++) {
      walls.vertical.push([]);
      for (var c = 0; c < d.walls.vertical[r].length; c++) {
        var th = d.walls.vertical[r][c];
        if (!(r === 0 && c === 0)) {
          var mn = (level === 'hard') ? 8 : 1;
          th = nextInt(mn, d.maxThickness);
        }
        walls.vertical[r].push({ thickness: th, broken: false });
      }
    }
    var rooms = [];
    for (var r = 0; r < numRows; r++) {
      rooms.push([]);
      for (var c = 0; c < numCols; c++) rooms[r].push(d.rooms[r][c]);
    }
    function wallDiscRooms(type, row, col) {
      var n = 0;
      if (row < 0 || row >= numRows || col < 0 || col >= numCols) return 0;
      if (rooms[row][col] === 1) n++;
      if (type === 'horizontal' && col + 1 < numCols && rooms[row][col + 1] === 1) n++;
      if (type === 'vertical' && row + 1 < numRows && rooms[row + 1][col] === 1) n++;
      return n;
    }
    function getRoomWalls(row, col) {
      var deltas = [
        {type:'horizontal',row:0,col:0},{type:'horizontal',row:0,col:-1},
        {type:'vertical',row:0,col:0},{type:'vertical',row:-1,col:0}
      ];
      var res = [];
      for (var i = 0; i < deltas.length; i++) {
        var nr = row + deltas[i].row, nc = col + deltas[i].col;
        if (nr >= 0 && walls[deltas[i].type][nr] !== undefined && walls[deltas[i].type][nr][nc] !== undefined) {
          res.push({type:deltas[i].type,row:nr,col:nc});
        }
      }
      return res;
    }
    function minThicknessOfDiscoveredWall(sr, sc) {
      var minT = 1000;
      var explored = [];
      for (var r = 0; r < numRows; r++) { explored.push([]); for (var c = 0; c < numCols; c++) explored[r].push(false); }
      function explore(row, col) {
        if (col < 0 || row < 0 || row >= numRows || col >= numCols) return;
        if (rooms[row][col] === 1 || explored[row][col]) return;
        explored[row][col] = true;
        var rw = getRoomWalls(row, col);
        for (var i = 0; i < rw.length; i++) {
          var w = walls[rw[i].type][rw[i].row][rw[i].col];
          if (!w.broken) {
            if (wallDiscRooms(rw[i].type, rw[i].row, rw[i].col) === 1) minT = Math.min(minT, w.thickness);
            if (rw[i].type === 'vertical') { explore(rw[i].row, rw[i].col); explore(rw[i].row+1, rw[i].col); }
            else { explore(rw[i].row, rw[i].col); explore(rw[i].row, rw[i].col+1); }
          }
        }
      }
      explore(sr, sc);
      return minT;
    }
    function roomHasHiddenOrThinnerWall(row, col, thickness) {
      var rw = getRoomWalls(row, col);
      for (var i = 0; i < rw.length; i++) {
        var w = walls[rw[i].type][rw[i].row][rw[i].col];
        if (w.thickness < thickness) return true;
        if (wallDiscRooms(rw[i].type, rw[i].row, rw[i].col) < 2) return true;
      }
      return false;
    }
    function fillUndiscoveredWalls(thickness) {
      ['vertical','horizontal'].forEach(function(type) {
        for (var r = 0; r < walls[type].length; r++)
          for (var c = 0; c < walls[type][r].length; c++)
            if (wallDiscRooms(type,r,c)===0 && walls[type][r][c].thickness > thickness)
              walls[type][r][c].thickness = thickness;
      });
    }
    function allDiscovered() {
      for (var r = 0; r < numRows; r++) for (var c = 0; c < numCols; c++) if (rooms[r][c]===0) return false;
      return true;
    }
    var playedOptimally = true;
    var totalCost = 0;
    var badMoves = [];
    for (var i = 0; i < answer.length; i++) {
      if (allDiscovered()) break;
      var move = answer[i];
      if (!Array.isArray(move) || move.length !== 3) { badMoves.push(i); continue; }
      var type = move[0], row = move[1], col = move[2];
      if (!walls[type] || !walls[type][row] || !walls[type][row][col]) { badMoves.push(i); continue; }
      if (walls[type][row][col].broken) continue;
      var discRow, discCol;
      if (type === 'horizontal') {
        discRow = row;
        if (rooms[row][col] === 1) discCol = col + 1;
        else if (col + 1 < numCols && rooms[row][col+1] === 1) discCol = col;
        else { badMoves.push(i); continue; }
      } else {
        discCol = col;
        if (rooms[row][col] === 1) discRow = row + 1;
        else if (row + 1 < numRows && rooms[row+1][col] === 1) discRow = row;
        else { badMoves.push(i); continue; }
      }
      if (discCol >= numCols || discRow >= numRows) { badMoves.push(i); continue; }
      var thickness = walls[type][row][col].thickness;
      if (wallDiscRooms(type, row, col) === 2) {
        playedOptimally = false; badMoves.push(i);
      } else {
        var minT = minThicknessOfDiscoveredWall(discRow, discCol);
        if (thickness > minT) {
          playedOptimally = false; badMoves.push(i);
          if (roomHasHiddenOrThinnerWall(discRow, discCol, thickness)) fillUndiscoveredWalls(thickness - 1);
        }
      }
      if (level === 'easy') { for (var rr = 0; rr < numRows; rr++) rooms[rr][discCol] = 1; }
      else { rooms[discRow][discCol] = 1; }
      walls[type][row][col].broken = true;
      totalCost += thickness;
    }
    if (!allDiscovered()) return {right:false, marks:badMoves.length?badMoves:null, message:"You haven't found the treasure yet!"};
    if (!playedOptimally) {
      var msg = level==='hard' ? 'You found the treasure, but it was possible to do it with a lower total broken thickness of walls.' : 'You found the treasure, but it was possible to do it with fewer broken walls.';
      return {right:false, marks:badMoves, message:msg};
    }
    return {right:true, score:1, marks:null, message:''};
  } catch(e) { return {right:false, marks:null, message:'Error processing answer.'}; }
}
