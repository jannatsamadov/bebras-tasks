function grade(answer, step) {
  var levels = [
    { dirs: [[4,2,6],[0,2,4],[2,6,0]], aim: [1,1] },
    { dirs: [[2,3,5,6],[0,6,4,6],[1,2,6,0]], aim: [1,1] },
    { dirs: [[4,4,5,4],[3,3,5,6],[2,0,0,0],[1,2,6,7]], aim: [2,1] }
  ];
  var lv = levels[step];
  if (!lv) return {right:false, marks:null, message:'Invalid step.'};
  var nR = lv.dirs.length;
  var nC = lv.dirs[0].length;
  if (!Array.isArray(answer) || answer.length !== nR) return {right:false, marks:null, message:'Invalid answer format.'};
  for (var r = 0; r < nR; r++) {
    if (!Array.isArray(answer[r]) || answer[r].length !== nC) return {right:false, marks:null, message:'Invalid answer format.'};
    for (var c = 0; c < nC; c++) {
      if (answer[r][c] !== 0 && answer[r][c] !== 1) return {right:false, marks:[[r,c]], message:'Every arrow must be colored blue or yellow.'};
    }
  }
  var drs = [-1,-1,0,1,1,1,0,-1];
  var dcs = [0,1,1,1,0,-1,-1,-1];
  for (var r = 0; r < nR; r++) {
    for (var c = 0; c < nC; c++) {
      var col = answer[r][c];
      var d = lv.dirs[r][c];
      var cnt = 0;
      var cr = r + drs[d];
      var cc = c + dcs[d];
      while (cr >= 0 && cr < nR && cc >= 0 && cc < nC) {
        if (answer[cr][cc] === col) cnt++;
        cr += drs[d];
        cc += dcs[d];
      }
      if (cnt !== lv.aim[col]) {
        var name = col === 0 ? 'blue' : 'yellow';
        return {right:false, marks:[[r,c]], message:'The ' + name + ' arrow at row ' + (r+1) + ', column ' + (c+1) + ' should point to ' + lv.aim[col] + ' ' + name + ' arrow(s), but points to ' + cnt + '.'};
      }
    }
  }
  return {right:true, marks:null, message:''};
}
