function grade(answer, step) {
  var cfgs = [
    { balls: [1, 4, 2, 0, 5], hard: false },
    { balls: [1, 2, 0, 2, 3, 0, 2, 1, 3, 2], hard: false },
    { balls: [4, 3, 5, 2, 4, 5, 1, 2, 0, 5, 4, 1, 3, 2, 5], hard: true, removeFromCorrSeq: [5, 6, 8] }
  ];
  var invalid = { right: false, score: 0, marks: null, message: "This answer is not valid." };
  var cfg = (typeof step === 'number' && cfgs[step]) ? cfgs[step] : null;
  if (!cfg || typeof answer !== 'string' || !/^[LRM]*$/.test(answer)) return invalid;
  if (answer.length > cfg.balls.length) return invalid;
  if (!cfg.hard && answer.indexOf('M') >= 0) return invalid;

  var seq = [];
  var holes = 0;
  for (var i = 0; i < answer.length; i++) {
    var c = answer.charAt(i);
    if (c === 'M') {
      if (holes === 3) {
        return { right: false, score: 0, marks: null, message: "The hole in the middle can only contain 3 balls." };
      }
      holes++;
    } else {
      if (cfg.hard && seq.length >= 12) {
        return { right: false, score: 0, marks: null, message: "You can't put more than 12 balls in the bottom area. You need to place exactly 3 balls in the middle hole." };
      }
      if (c === 'L') seq.unshift(cfg.balls[i]);
      else seq.push(cfg.balls[i]);
    }
  }

  if (seq.length === 0) {
    return { right: false, score: 0, marks: null, message: "To launch a ball, click on one of the arrows at the top." };
  }
  if (seq.length + holes < cfg.balls.length) {
    return { right: false, score: 0, marks: null, message: "There are still balls to launch." };
  }

  var corr = [];
  for (var j = 0; j < cfg.balls.length; j++) {
    var v = cfg.balls[j];
    if (corr.length === 0 || corr[0] <= v) corr.unshift(v);
    else corr.push(v);
  }
  if (cfg.removeFromCorrSeq) {
    for (var r = cfg.removeFromCorrSeq.length - 1; r >= 0; r--) {
      corr.splice(cfg.removeFromCorrSeq[r], 1);
    }
  }

  var nb = seq.join('');
  for (var k = 0; k < corr.length; k++) {
    if (seq[k] !== corr[k]) {
      return { right: false, score: 0, marks: { ball: k }, message: "You obtained the number " + nb + ". It's possible to obtain a larger number. Click on restart." };
    }
  }
  return { right: true, score: 1, marks: null, message: "" };
}

