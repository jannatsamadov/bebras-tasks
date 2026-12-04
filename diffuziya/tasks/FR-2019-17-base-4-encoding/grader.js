function grade(answer, step) {
  var levels = [
    { nSliders: 2, nGrad: 8, target: ['R'] },
    { nSliders: 6, nGrad: 4, target: ['Z','h'] },
    { nSliders: 18, nGrad: 2, target: ['H','w','b'] }
  ];
  var symbols = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyz#@';
  var lv = levels[step];
  if (!Array.isArray(answer) || answer.length !== lv.nSliders) {
    return { right: false, marks: null, message: 'Set all sliders.' };
  }
  for (var i = 0; i < answer.length; i++) {
    if (typeof answer[i] !== 'number' || !Number.isInteger(answer[i]) || answer[i] < 0 || answer[i] >= lv.nGrad) {
      return { right: false, marks: [i], message: 'Each slider must be between 0 and ' + (lv.nGrad - 1) + '.' };
    }
  }
  var nSym = lv.target.length;
  var perSym = lv.nSliders / nSym;
  var wrongIdx = [];
  for (var s = 0; s < nSym; s++) {
    var val = 0;
    for (var j = 0; j < perSym; j++) {
      val += answer[s * perSym + j] * Math.pow(lv.nGrad, perSym - 1 - j);
    }
    if (val < 0 || val >= symbols.length || symbols[val] !== lv.target[s]) {
      wrongIdx.push(s);
    }
  }
  if (wrongIdx.length > 0) {
    var marks = [];
    for (var w = 0; w < wrongIdx.length; w++) {
      for (var k = 0; k < perSym; k++) {
        marks.push(wrongIdx[w] * perSym + k);
      }
    }
    var wi = wrongIdx[0];
    var vWrong = 0;
    for (var j2 = 0; j2 < perSym; j2++) vWrong += answer[wi * perSym + j2] * Math.pow(lv.nGrad, perSym - 1 - j2);
    var rWrong = (vWrong >= 0 && vWrong < symbols.length) ? symbols[vWrong] : '?';
    var msg = (rWrong.toLowerCase() === lv.target[wi].toLowerCase() && rWrong !== lv.target[wi])
      ? 'One of the symbols underlined in red is in uppercase while the other is in lowercase'
      : 'The symbols underlined in red are different';
    return { right: false, marks: marks, message: msg };
  }
  return { right: true, marks: null, message: '' };
}
