function grade(answer, step) {
  var levels = [
    { target: [0,1,0,0,1,0,0,0,1,0,1], maxLen: 7, bestLen: 7, first: [[0],[0,1],[0,0]] },
    { target: [1,0,1,0,0,0,1,0,0,1,0], maxLen: 8, bestLen: 7, first: [[0,1],[1,0],[0,0]] },
    { target: [1,0,0,1,1,1,0,1,1,0,1,0,1,1,1,0], maxLen: 8, bestLen: 6, first: [[0,1],[1,1],[0,0]] }
  ];
  var lv = levels[step];
  if (!answer || typeof answer !== 'object') return {right:false,marks:null,message:'Invalid answer.'};
  var seq = answer.sequence;
  var trans = answer.transformation;
  if (!Array.isArray(seq) || !Array.isArray(trans)) return {right:false,marks:null,message:'Invalid answer.'};
  var nbR = lv.first.length;
  if (trans.length < nbR) return {right:false,marks:null,message:'Need ' + nbR + ' transformation rules.'};
  if (step === 0) {
    for (var i = 0; i < nbR; i++) {
      if (!Array.isArray(trans[i]) || trans[i].length !== lv.first[i].length) return {right:false,marks:null,message:'Rules cannot be changed in this version.'};
      for (var j = 0; j < lv.first[i].length; j++) {
        if (trans[i][j] !== lv.first[i][j]) return {right:false,marks:null,message:'Rules cannot be changed in this version.'};
      }
    }
  }
  for (var i = 0; i < nbR; i++) {
    if (!Array.isArray(trans[i]) || trans[i].length < 1 || trans[i].length > 3) return {right:false,marks:null,message:'Each rule must have 1 to 3 shapes.'};
    for (var j = 0; j < trans[i].length; j++) {
      if (trans[i][j] !== 0 && trans[i][j] !== 1) return {right:false,marks:null,message:'Rule shapes must be 0 or 1.'};
    }
  }
  if (seq.length < 1 || seq.length > lv.maxLen) return {right:false,marks:null,message:'Sequence length must be 1 to ' + lv.maxLen + '.'};
  for (var i = 0; i < seq.length; i++) {
    if (seq[i] < 0 || seq[i] >= nbR) return {right:false,marks:null,message:'Sequence values must be 0, 1, or 2.'};
  }
  var result = [];
  for (var i = 0; i < seq.length; i++) {
    var t = trans[seq[i]];
    for (var j = 0; j < t.length; j++) result.push(t[j]);
  }
  for (var i = 0; i < lv.target.length; i++) {
    if (i >= result.length) return {right:false,marks:{index:i,type:'missing'},message:'Shapes are missing in the result.'};
    if (result[i] !== lv.target[i]) return {right:false,marks:{index:i,type:'wrong'},message:'The shapes highlighted in red are different.'};
  }
  if (result.length > lv.target.length) return {right:false,marks:{type:'long',extraStart:lv.target.length},message:'The result is longer than the target.'};
  if (step === 2 && seq.length > lv.bestLen) return {right:false,marks:{type:'toolong'},message:'Your sequence has too many shapes. Use only 6.'};
  return {right:true,marks:null,message:''};
}
