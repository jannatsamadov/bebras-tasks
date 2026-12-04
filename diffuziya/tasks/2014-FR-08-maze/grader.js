function grade(answer, step) {
  var LEVELS = [
    {
      walls: ["##########", "#.#......#", "#........#", "###..#...#", "#....#...#", "#.......##", "#........#", "#.#.......", "##########"],
      start: [[1, 1], [7, 1]]
    },
    {
      walls: ["##########", "#.#......#", "#........#", "###..#...#", "#....#...#", "#.......##", "#........#", "#.#..#....", "##########"],
      start: [[1, 1], [7, 1]]
    },
    {
      walls: ["##########", "#.#.....##", "#........#", "#.#..#...#", "#....#...#", "#......###", "##.......#", "##.#.#.#..", "##########"],
      start: [[1, 1], [5, 1]]
    }
  ];
  var NCOL = 10;
  var MAX = 14;
  var LETTERS = "URDL";
  var DELTA = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  var MSG_BAD = "The program is not valid.";
  var MSG_PARTIAL = "Only one of the two marbles is out!";
  var MSG_NONE = "No marble is out!";

  if (typeof step !== "number" || !LEVELS[step]) {
    return { right: false, score: 0, marks: null, message: MSG_BAD };
  }
  if (typeof answer !== "string" || answer.length > MAX || !/^[URDL]*$/.test(answer)) {
    return { right: false, score: 0, marks: null, message: MSG_BAD };
  }

  var L = LEVELS[step];
  var pos = [[L.start[0][0], L.start[0][1]], [L.start[1][0], L.start[1][1]]];
  var arr = [0, 0];
  var nb = 0;
  for (var k = 0; k < answer.length; k++) {
    var dl = DELTA[LETTERS.indexOf(answer.charAt(k))];
    var diff = dl[0] * (pos[0][0] - pos[1][0]) + dl[1] * (pos[0][1] - pos[1][1]);
    for (var rank = 0; rank < 2; rank++) {
      var m = diff < 0 ? 1 - rank : rank;
      var o = 1 - m;
      var lin = pos[m][0];
      var col = pos[m][1];
      while (col !== NCOL - 1 && L.walls[lin + dl[0]].charAt(col + dl[1]) !== "#") {
        var nl = lin + dl[0];
        var nc = col + dl[1];
        if (nc === pos[o][1] && nl === pos[o][0] && arr[o] === 0) break;
        col = nc;
        lin = nl;
        if (col === NCOL - 1) {
          arr[m] = 2 - nb;
          nb++;
          break;
        }
      }
      pos[m] = [lin, col];
    }
  }

  if (nb === 2) return { right: true, score: 1, marks: null, message: "" };
  if (nb === 1) return { right: true, score: 0.5, marks: null, message: MSG_PARTIAL };
  return { right: false, score: 0, marks: { marbles: [0, 1] }, message: MSG_NONE };
}

