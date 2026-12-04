function grade(answer, step) {
  var LEVELS = [
    { target: [[255,0,0],[255,0,255],[0,0,255],[0,255,0],[255,255,0],[255,0,0]], nbRows: 2, nShades: 1, minSpots: 4 },
    { target: [[0,0,255],[255,0,255],[255,0,0],[255,255,255],[0,255,0],[0,255,0],[0,255,255],[0,255,0]], nbRows: 3, nShades: 1, minSpots: 6 },
    { target: [[127,0,255],[255,0,0],[127,0,0],[127,127,127],[127,0,127],[0,255,127],[0,255,255],[255,255,255],[255,255,0],[255,127,0]], nbRows: 4, nShades: 2, minSpots: 9 }
  ];
  var NOT_WELL_FORMED = "The answer is not well formed.";
  function bad(message) {
    return { right: false, score: 0, marks: null, message: message };
  }
  var L = LEVELS[step];
  if (!L) return bad(NOT_WELL_FORMED);
  if (!Array.isArray(answer)) return bad(NOT_WELL_FORMED);
  var T = L.target.length;
  var seen = {};
  var cur = [];
  for (var j = 0; j < T; j++) cur.push([0, 0, 0]);
  for (var i = 0; i < answer.length; i++) {
    var lamp = answer[i];
    if (!Array.isArray(lamp) || lamp.length !== 4) return bad(NOT_WELL_FORMED);
    var r = lamp[0], c = lamp[1], k = lamp[2], s = lamp[3];
    if (!Number.isInteger(r) || r < 0 || r >= L.nbRows) return bad(NOT_WELL_FORMED);
    if (!Number.isInteger(c) || c < 0 || c >= T - r) return bad(NOT_WELL_FORMED);
    if (!Number.isInteger(k) || k < 0 || k > 2) return bad(NOT_WELL_FORMED);
    if (!Number.isInteger(s) || s < 0 || s >= L.nShades) return bad(NOT_WELL_FORMED);
    var key = r + "," + c;
    if (seen[key]) return bad(NOT_WELL_FORMED);
    seen[key] = true;
    for (var x = c; x <= c + r; x++) {
      cur[x][k] = Math.min(cur[x][k] + 255 / (s + 1), 255);
    }
  }
  var wrongCols = [];
  for (var col = 0; col < T; col++) {
    for (var color = 0; color < 3; color++) {
      if (L.target[col][color] !== Math.floor(cur[col][color])) {
        wrongCols.push(col);
        break;
      }
    }
  }
  if (wrongCols.length > 0) {
    return { right: false, score: 0, marks: { cols: wrongCols }, message: "Your current lighting is different from the objective." };
  }
  var nbExtraSpots = answer.length - L.minSpots;
  if (step !== 0 && nbExtraSpots > 0) {
    var score = Math.max(0.5, 0.8 - nbExtraSpots * 0.1);
    return { right: true, score: score, marks: null, message: "Your lighting matches the objective, but it is possible to do it with fewer lamps." };
  }
  return { right: true, score: 1, marks: null, message: "" };
}

