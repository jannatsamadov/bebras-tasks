function grade(answer, step) {
  var data = [
    { source: [["A","B"],["A","B","C"]], repeats: [5,3], obj: ["A","B","C","A","B"], repeat: 3 },
    { source: [["A","B","C","D"],["A","B","C"],["C","D","E"]], repeats: [3,4,4], obj: ["A","B","C","D","C","E"], repeat: 3 },
    { source: [["A","A","B","C"],["A","B","C"],["A","A","B","C"],["A","A","A","A","B","C"],["A","A","A","C"]], repeats: [4,6,4,3,4], obj: ["A","A","A","A","A","A","A","B","B","C","C","C"], repeat: 2 }
  ];
  if (step < 0 || step > 2) return {right:false, marks:null, message:"Invalid step."};
  var d = data[step];
  var objArray = [];
  for (var p = 0; p < d.repeat; p++) for (var i = 0; i < d.obj.length; i++) objArray.push(d.obj[i]);
  var src = [];
  for (var r = 0; r < d.source.length; r++) {
    src[r] = [];
    for (var rp = 0; rp < d.repeats[r]; rp++) for (var j = 0; j < d.source[r].length; j++) src[r].push(d.source[r][j]);
  }
  if (!Array.isArray(answer)) return {right:false, marks:null, message:"Answer must be a list of button numbers."};
  for (var k = 0; k < answer.length; k++) {
    if (typeof answer[k] !== 'number' || !Number.isInteger(answer[k]) || answer[k] < 0 || answer[k] >= src.length)
      return {right:false, marks:[k], message:"Button " + (answer[k]+1) + " does not exist."};
  }
  if (answer.length < objArray.length) return {right:false, marks:null, message:"Not enough marbles. You need " + objArray.length + " but placed " + answer.length + "."};
  if (answer.length > objArray.length) return {right:false, marks:null, message:"Too many marbles. You need exactly " + objArray.length + "."};
  var cs = src.map(function(s){return s.slice();});
  var bottom = [];
  var wrongIdx = -1;
  for (var m = 0; m < answer.length; m++) {
    if (cs[answer[m]].length === 0) return {right:false, marks:[m], message:"Ramp " + (answer[m]+1) + " is empty at move " + (m+1) + "."};
    bottom.push(cs[answer[m]].shift());
    if (bottom[m] !== objArray[m]) { wrongIdx = m; break; }
  }
  if (wrongIdx >= 0) return {right:false, marks:[wrongIdx], message:"Marble " + (wrongIdx+1) + " is " + bottom[wrongIdx] + " but should be " + objArray[wrongIdx] + "."};
  return {right:true, score:1, marks:null, message:""};
}
