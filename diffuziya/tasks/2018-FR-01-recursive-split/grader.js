function grade(answer, step) {
  var goals = [
    [[1,2,2,1],[2,0,0,2],[1,2,2,1],[2,0,0,2]],
    [[1,2,2,1],[2,1,1,2],[2,1,1,2],[1,2,2,1]],
    [[2,0,2,2,2,0,2,2],[0,1,1,0,0,1,1,0],[2,2,2,1,2,2,2,1],[1,0,0,0,1,0,0,0],[2,0,2,1,2,0,2,0],[0,1,0,0,0,1,0,1],[2,2,2,2,2,1,2,2],[1,0,1,0,0,0,1,0]]
  ];
  function ok(a) {
    if (!Array.isArray(a) || a.length !== 3) return false;
    for (var i = 0; i < 3; i++) {
      if (!Array.isArray(a[i]) || a[i].length !== 2) return false;
      for (var j = 0; j < 2; j++) {
        if (!Array.isArray(a[i][j]) || a[i][j].length !== 2) return false;
        for (var k = 0; k < 2; k++) {
          if (a[i][j][k] !== 0 && a[i][j][k] !== 1 && a[i][j][k] !== 2) return false;
        }
      }
    }
    return true;
  }
  if (!ok(answer)) return {right:false, marks:null, message:'Answer must be 3 rules, each a 2x2 grid of colors 0, 1, or 2.'};
  if (step === 0) {
    var r0 = answer[0];
    if (r0[0][0]!==2||r0[0][1]!==1||r0[1][0]!==2||r0[1][1]!==1) {
      return {right:false, marks:[[0,0,0],[0,0,1],[0,1,0],[0,1,1]], message:'The rule for white cannot be changed.'};
    }
  }
  function expand(arr, rules) {
    var res = [];
    for (var r = 0; r < arr.length; r++) {
      var row0 = [], row1 = [];
      for (var c = 0; c < arr[r].length; c++) {
        var cl = arr[r][c];
        row0.push(rules[cl][0][0], rules[cl][0][1]);
        row1.push(rules[cl][1][0], rules[cl][1][1]);
      }
      res.push(row0, row1);
    }
    return res;
  }
  var g1 = expand([[0]], answer);
  var g2 = expand(g1, answer);
  var gf = (step === 2) ? expand(g2, answer) : g2;
  var goal = goals[step];
  var total = 0, correct = 0;
  var wrongRules = {};
  for (var r = 0; r < goal.length; r++) {
    for (var c = 0; c < goal[r].length; c++) {
      total++;
      if (gf[r][c] === goal[r][c]) correct++;
    }
  }
  if (correct < total) {
    for (var ri = 0; ri < 3; ri++) {
      for (var rr = 0; rr < 2; rr++) {
        for (var cc = 0; cc < 2; cc++) {
          var test = JSON.parse(JSON.stringify(answer));
          var orig = test[ri][rr][cc];
          for (var v = 0; v < 3; v++) {
            if (v === orig) continue;
            test[ri][rr][cc] = v;
            var t1 = expand([[0]], test);
            var t2 = expand(t1, test);
            var tf = step === 2 ? expand(t2, test) : t2;
            var tc = 0;
            for (var tr = 0; tr < goal.length; tr++)
              for (var tcc = 0; tcc < goal[tr].length; tcc++)
                if (tf[tr][tcc] === goal[tr][tcc]) tc++;
            if (tc > correct) { wrongRules[ri+','+rr+','+cc] = true; }
          }
          test[ri][rr][cc] = orig;
        }
      }
    }
  }
  var marks = Object.keys(wrongRules).map(function(k){return k.split(',').map(Number);});
  var ratio = correct / total;
  if (ratio === 1) return {right:true, score:1, marks:null, message:''};
  if (step === 2 && ratio >= 0.75) return {right:true, score:0.5, marks:marks.length?marks:null, message:correct+' of '+total+' cells match — almost!'};
  return {right:false, marks:marks.length?marks:null, message:correct+' of '+total+' cells match the objective.'};
}
