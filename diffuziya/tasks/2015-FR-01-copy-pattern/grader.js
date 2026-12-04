function grade(answer, step) {
  var LV = [
    {
      loops: 6, max: 6, codes: [0, 1, 2, 3], start: [7, 0],
      target: [
        "0000000000000000000000000",
        "0000000000000000000000000",
        "0000000000000000000000000",
        "0000000000000000000000000",
        "0000000000000000000000000",
        "0000000000000000000000000",
        "0011101110111011101110111",
        "1110111011101110111011101",
        "0000000000000000000000000",
        "0000000000000000000000000",
        "0000000000000000000000000"
      ]
    },
    {
      loops: 5, max: 8, codes: [8, 4, 5, 6, 7], start: [10, 10],
      target: [
        "10000000000000000000",
        "10000000000000000000",
        "10111111111111111111",
        "10100000000000000001",
        "10101111111111111101",
        "10101000000000000101",
        "10101011111111110101",
        "10101010000000010101",
        "10101010111111010101",
        "10101010100001010101",
        "10101010101101010101",
        "10101010100101010101",
        "10101010111101010101",
        "10101010000001010101",
        "10101011111111010101",
        "10101000000000010101",
        "10101111111111110101",
        "10100000000000000101",
        "10111111111111111101",
        "10000000000000000001",
        "11111111111111111111"
      ]
    },
    {
      loops: 12, max: 10, codes: [8, 0, 1, 2, 3, 4, 5, 6, 7], start: [0, 12],
      target: [
        "0000000000001000000000000",
        "0000000000011100000000000",
        "0000000000111110000000000",
        "0000000001111111000000000",
        "0000000011111111100000000",
        "0000000111111111110000000",
        "0000001111111111111000000",
        "0000011111111111111100000",
        "0000111111111111111110000",
        "0001111111111111111111000",
        "0011111111111111111111100",
        "0111111111111111111111110",
        "1111111111111111111111111"
      ]
    }
  ];
  var DIRS = [[0, 1], [0, -1], [-1, 0], [1, 0]];
  var NOT_LIST = "The answer is not a list of instructions.";
  var lv = LV[step];
  if (!lv) return { right: false, score: 0, marks: null, message: NOT_LIST };
  if (!Array.isArray(answer) || answer.length > lv.max) return { right: false, score: 0, marks: null, message: NOT_LIST };
  for (var i = 0; i < answer.length; i++) {
    if (lv.codes.indexOf(answer[i]) < 0) return { right: false, score: 0, marks: null, message: NOT_LIST };
  }
  if (answer.length === 0) return { right: false, score: 0, marks: null, message: "Add instructions to your program." };

  var rows = lv.target.length;
  var cols = lv.target[0].length;
  var need = 0;
  var seen = [];
  for (var r = 0; r < rows; r++) {
    seen.push([]);
    for (var c = 0; c < cols; c++) {
      seen[r].push(false);
      if (lv.target[r][c] === "1") need++;
    }
  }

  var lin = lv.start[0];
  var col = lv.start[1];
  seen[lin][col] = true;
  var hit = 1;
  var wrongCells = [];
  var wrongLines = [];
  var s = 1;
  var crashLine = -1;
  var len = answer.length;

  for (var t = 0; t < lv.loops * len; t++) {
    var line = t % len;
    var code = answer[line];
    if (code === 8) {
      s++;
    } else {
      var dist = code < 4 ? 1 : s;
      var dir = DIRS[code % 4];
      for (var k = 0; k < dist; k++) {
        var nl = lin + dir[0];
        var nc = col + dir[1];
        if (nl < 0 || nc < 0 || nl >= rows || nc >= cols) {
          crashLine = line;
          break;
        }
        lin = nl;
        col = nc;
        if (!seen[lin][col]) {
          seen[lin][col] = true;
          if (lv.target[lin][col] === "1") {
            hit++;
          } else {
            wrongCells.push([lin, col]);
            if (wrongLines.indexOf(line) < 0) wrongLines.push(line);
          }
        }
      }
      if (crashLine >= 0) break;
    }
    if (wrongCells.length === 0 && hit === need) {
      return { right: true, score: 1, marks: null, message: "Congratulations, you have succeeded" };
    }
  }

  if (crashLine >= 0) {
    if (wrongLines.indexOf(crashLine) < 0) wrongLines.push(crashLine);
    return { right: false, score: 0, marks: { lines: wrongLines, cells: wrongCells }, message: "You are out of the grid." };
  }
  return { right: false, score: 0, marks: { lines: wrongLines, cells: wrongCells }, message: "The drawing does not fit. Try another instructions." };
}

