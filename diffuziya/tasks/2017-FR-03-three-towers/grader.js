function grade(answer, step) {
  var levels = [
    {initial:[[0,1,2],[],[]],target:[[],[],[0,1,2]]},
    {initial:[[0,3,1,4,2],[],[],[]],target:[[],[],[],[0,1,2,3,4]]},
    {initial:[[0,4],[2],[1,5],[3,6]],target:[[],[],[],[0,1,2,3,4,5,6]]}
  ];
  var lv = levels[step];
  if (!Array.isArray(answer)) return {right:false,marks:null,message:'Invalid answer.'};
  if (answer.length % 2 !== 0) return {right:false,marks:null,message:'Each step needs a pick and a drop.'};
  var cols = lv.initial.map(function(s){return s.slice();});
  var held = null;
  var colNames = ['A','B','C','D'];
  for (var i = 0; i < answer.length; i++) {
    var act = answer[i];
    var ci = colNames.indexOf(act);
    if (ci === -1 || ci >= cols.length) return {right:false,marks:null,message:'Unknown stack: '+act};
    if (i % 2 === 0) {
      if (cols[ci].length === 0) return {right:false,marks:[{action:i,stack:ci}],message:'Cannot pick from empty stack '+act+'.'};
      held = cols[ci].pop();
    } else {
      cols[ci].push(held);
      held = null;
    }
  }
  if (held !== null) return {right:false,marks:null,message:'Still holding a block.'};
  var ok = true;
  var badStacks = [];
  for (var j = 0; j < lv.target.length; j++) {
    if (cols[j].length !== lv.target[j].length) { ok = false; badStacks.push(j); continue; }
    for (var k = 0; k < cols[j].length; k++) {
      if (cols[j][k] !== lv.target[j][k]) { ok = false; badStacks.push(j); break; }
    }
  }
  if (!ok) {
    var marks = badStacks.map(function(s){return {stack:s};});
    return {right:false,marks:marks,message:'The blocks are not arranged correctly.'};
  }
  return {right:true,marks:null,message:''};
}
