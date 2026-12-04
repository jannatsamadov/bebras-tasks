function grade(answer, step) {
  var eventsList = [
    [0,0,1,0,0,0,1,0,1,0,1],
    [0,0,0,1,0,0,0,0,2,1,2,1,0,0,0,1,2,1],
    [0,0,0,0,0,1,2,1,0,0,0,0,0,2,1,2,1,0,0,0,0,1,0,2,1]
  ];
  var events = eventsList[step];
  if (!answer || typeof answer !== 'object' || Array.isArray(answer)) {
    return {right:false, marks:null, message:'Invalid answer.'};
  }
  var pl = answer.placements;
  var rm = answer.removals;
  if (!Array.isArray(pl) || !Array.isArray(rm)) {
    return {right:false, marks:null, message:'Invalid answer.'};
  }
  var expectedPlacements = 0;
  var expectedRemovals = 0;
  for (var k = 0; k < events.length; k++) {
    if (events[k] === 0) expectedPlacements++;
    else expectedRemovals++;
  }
  if (pl.length !== expectedPlacements || rm.length !== expectedRemovals) {
    return {right:false, marks:null, message:'Not finished.'};
  }
  var grid = [[null,null,null],[null,null,null],[null,null,null]];
  var beaverId = 0;
  var pIdx = 0;
  var rIdx = 0;
  for (var i = 0; i < events.length; i++) {
    var ev = events[i];
    if (ev === 0) {
      var pos = pl[pIdx];
      if (!Array.isArray(pos) || pos.length !== 2) {
        return {right:false, marks:{placementIndex:pIdx}, message:'Bad placement.'};
      }
      var r = pos[0]; var c = pos[1];
      if (r < 0 || r > 2 || c < 0 || c > 2 || !Number.isInteger(r) || !Number.isInteger(c)) {
        return {right:false, marks:{placementIndex:pIdx}, message:'Cell out of range.'};
      }
      if (grid[r][c] !== null) {
        return {right:false, marks:{cell:r+','+c}, message:'This cell is already occupied.'};
      }
      grid[r][c] = beaverId;
      beaverId++;
      pIdx++;
    } else {
      var minId = Infinity; var maxId = -Infinity;
      for (var rr = 0; rr < 3; rr++) {
        for (var cc = 0; cc < 3; cc++) {
          if (grid[rr][cc] !== null) {
            if (grid[rr][cc] < minId) minId = grid[rr][cc];
            if (grid[rr][cc] > maxId) maxId = grid[rr][cc];
          }
        }
      }
      var wanted = (ev === 1) ? minId : maxId;
      var removed = rm[rIdx];
      if (typeof removed !== 'number' || !Number.isInteger(removed)) {
        return {right:false, marks:{removalIndex:rIdx}, message:'Bad removal.'};
      }
      if (removed !== wanted) {
        return {right:false, marks:{beaverId:removed, removalIndex:rIdx}, message:(ev===1)?'This is not the beaver that entered first.':'This is not the beaver that entered last.'};
      }
      var found = false;
      for (var rr2 = 0; rr2 < 3; rr2++) {
        for (var cc2 = 0; cc2 < 3; cc2++) {
          if (grid[rr2][cc2] === removed) {
            grid[rr2][cc2] = null;
            found = true;
          }
        }
      }
      if (!found) {
        return {right:false, marks:{removalIndex:rIdx}, message:'Beaver not in room.'};
      }
      rIdx++;
    }
  }
  return {right:true, marks:null, message:''};
}
