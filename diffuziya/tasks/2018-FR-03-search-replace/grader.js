function grade(answer, step) {
  var data = [
    { all: ['triangle','rectangle','circle','star','reverseTriangle','diamond'], origin: ['circle','rectangle','diamond','circle'], target: ['star','reverseTriangle','triangle','star'] },
    { all: ['triangle','rectangle','circle','star','reverseTriangle','diamond'], origin: ['circle','star','rectangle','triangle'], target: ['rectangle','triangle','reverseTriangle','star'] },
    { all: ['triangle','rectangle','circle','star','reverseTriangle','diamond','squareStar'], origin: ['triangle','star','circle','diamond','reverseTriangle','rectangle'], target: ['reverseTriangle','rectangle','triangle','star','circle','diamond'] }
  ];
  var d = data[step];
  if (!Array.isArray(answer)) return {right:false, marks:null, message:'Answer must be a list of replacement pairs.'};
  for (var i = 0; i < answer.length; i++) {
    var p = answer[i];
    if (!Array.isArray(p) || p.length !== 2 || typeof p[0] !== 'string' || typeof p[1] !== 'string') {
      return {right:false, marks:null, message:'Each step must be a pair of shape names like ["circle","star"].'};
    }
    if (d.all.indexOf(p[0]) === -1 || d.all.indexOf(p[1]) === -1) {
      return {right:false, marks:null, message:'You can only use shapes from the palette.'};
    }
  }
  var result = d.origin.slice();
  for (var i = 0; i < answer.length; i++) {
    for (var j = 0; j < result.length; j++) {
      if (result[j] === answer[i][0]) result[j] = answer[i][1];
    }
  }
  var ok = result.length === d.target.length;
  if (ok) {
    for (var i = 0; i < d.target.length; i++) {
      if (result[i] !== d.target[i]) { ok = false; break; }
    }
  }
  if (ok) return {right:true, marks:null, message:''};
  var marks = [];
  for (var i = 0; i < d.target.length; i++) {
    if (result[i] !== d.target[i]) marks.push(i);
  }
  return {right:false, marks:marks, message:'The current sequence does not exactly match the target.'};
}
