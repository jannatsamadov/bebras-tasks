function grade(answer, step) {
  var levels = ['easy','medium','hard'];
  var lv = levels[step];
  if (!lv) return {right:false, marks:null, message:'Invalid step.'};
  if (!Array.isArray(answer)) return {right:false, marks:null, message:'Answer must be a list of cards.'};
  var data = {
    easy: {initial:[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,null,null,0]],target:[[0,1,1,0],[0,1,1,0],[1,1,1,1],[1,1,1,1],[0,1,1,0],[0,1,1,0],[0,null,null,0]],allowInvert:false,numSlots:4},
    medium: {initial:[[1,1,1,1],[1,1,1,1],[1,1,1,1],[1,1,1,1],[1,1,1,1],[1,1,1,1],[1,null,null,1]],target:[[1,0,0,1],[0,0,0,0],[1,0,0,1],[1,0,0,1],[0,0,0,0],[1,0,0,1],[1,null,null,1]],allowInvert:true,numSlots:8},
    hard: {initial:[[0,0,0,0],[0,1,0,0],[0,0,0,0],[0,1,1,0],[0,0,1,0],[0,0,0,0],[0,null,null,0]],target:[[0,0,0,0],[1,1,1,1],[1,0,0,1],[1,1,1,1],[1,0,0,1],[0,0,0,0],[0,null,null,0]],allowInvert:true,numSlots:15}
  };
  var d = data[lv];
  var rows = d.initial.length, cols = d.initial[0].length;
  if (answer.length !== d.numSlots) return {right:false, marks:null, message:'Wrong number of slots.'};
  if (answer[0] === null) return {right:false, marks:[0], message:'Drag the grey cards into the white boxes.'};
  var config = [];
  for (var r = 0; r < rows; r++) { config[r] = []; for (var c = 0; c < cols; c++) config[r][c] = d.initial[r][c]; }
  var wrongSlots = [];
  for (var i = 0; i < d.numSlots; i++) {
    var entry = answer[i];
    if (entry === null) continue;
    if (typeof entry !== 'string') return {right:false, marks:null, message:'Invalid card.'};
    if (entry === 'invert') {
      if (!d.allowInvert) { wrongSlots.push(i); continue; }
      for (var r2 = 0; r2 < rows; r2++) for (var c2 = 0; c2 < cols; c2++) if (config[r2][c2] !== null) config[r2][c2] ^= 1;
    } else {
      var parts = entry.split('_');
      if (parts.length !== 2) { wrongSlots.push(i); continue; }
      var type = parts[0];
      var label = parts[1];
      if (type === 'row') {
        var dispRow = parseInt(label);
        if (isNaN(dispRow) || dispRow < 0 || dispRow >= rows) { wrongSlots.push(i); continue; }
        var intRow = (rows - 1) - dispRow;
        for (var c3 = 0; c3 < cols; c3++) if (config[intRow][c3] !== null) config[intRow][c3] = 1;
      } else if (type === 'col') {
        var colIdx = label.charCodeAt(0) - 65;
        if (colIdx < 0 || colIdx >= cols) { wrongSlots.push(i); continue; }
        for (var r3 = 0; r3 < rows; r3++) if (config[r3][colIdx] !== null) config[r3][colIdx] = 1;
      } else { wrongSlots.push(i); }
    }
  }
  if (wrongSlots.length > 0) return {right:false, marks:wrongSlots, message:'Some cards are not valid here.'};
  var mismatch = [];
  for (var r4 = 0; r4 < rows; r4++) for (var c4 = 0; c4 < cols; c4++) {
    if (d.target[r4][c4] === null) continue;
    if (config[r4][c4] !== d.target[r4][c4]) mismatch.push([r4,c4]);
  }
  if (mismatch.length > 0) return {right:false, marks:mismatch, message:'The lights do not match, think carefully and try again.'};
  return {right:true, marks:null, message:''};
}
