function grade(answer, step) {
  var LEVELS = [[[1,2,3,4,5,6,7,8],[0,2,8,9,10],[0,1,3,9],[0,2,4,9,10],[0,3,5,10],[0,4,6,10],[0,5,7,8,10],[0,6,8],[0,1,6,7,10],[1,2,3,10],[1,3,4,5,6,8,9]],[[1,2,3,4,5,6],[0,2,6,7,10],[0,1,3,8,10],[0,2,4,8,10],[0,3,5,9,10],[0,4,6,9,10],[0,1,5,7,10],[1,6,10],[2,3,10,16,17],[4,5,10],[1,2,3,4,5,6,7,8,9,11,12,13,14,15,16,17,18],[10,14,15],[10,13,18],[10,12,14,18,19],[10,11,13,15,19],[10,11,14,16,19],[8,10,15,17,19],[8,10,16,18,19],[10,12,13,17,19],[13,14,15,16,17,18]],[[1,16,15,3,18,2,5,4],[0,16,17,13,12,3,2,9,8,4],[0,5,6,10,9,1,3,18],[0,18,2,1,12,11,15],[0,1,8,7,5],[0,4,7,6,2],[5,7,10,2],[4,8,10,6,5],[1,9,10,7,4],[1,2,10,8],[2,6,7,8,9],[3,12,13,14,15],[1,13,11,3],[1,17,14,11,12],[11,13,17,16,15],[0,3,11,14,16],[0,15,14,17,1],[1,16,14,13],[0,2,3]]];
  var nb = LEVELS[step];
  var WHITE_MSG = "You have not coloured all the pieces.";
  var SAME_MSG = "Pieces that touch have the same colour!";
  var FORM_MSG = "Colour every piece with Y, R, G or B.";
  if (!nb || typeof answer !== "string" || answer.length !== nb.length) return { right: false, marks: null, message: FORM_MSG };
  var COLOURS = ".YRGB";
  var col = [];
  for (var i = 0; i < nb.length; i++) {
    var k = COLOURS.indexOf(answer.charAt(i));
    if (k < 0) return { right: false, marks: null, message: FORM_MSG };
    col.push(k);
  }
  var white = [];
  var same = [];
  var seen = {};
  for (i = 0; i < nb.length; i++) {
    if (col[i] === 0) white.push(i);
  }
  for (i = 0; i < nb.length; i++) {
    for (var m = 0; m < nb[i].length; m++) {
      var j = nb[i][m];
      if (col[i] !== 0 && col[i] === col[j]) {
        var a = Math.min(i, j);
        var b = Math.max(i, j);
        var key = a + "," + b;
        if (!seen[key]) {
          seen[key] = true;
          same.push([a, b]);
        }
      }
    }
  }
  if (white.length === 0 && same.length === 0) return { right: true, marks: null, message: "" };
  return { right: false, marks: { white: white, same: same }, message: white.length ? WHITE_MSG : SAME_MSG };
}

