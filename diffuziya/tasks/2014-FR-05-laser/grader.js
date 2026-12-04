function grade(answer, step) {
  var GRIDS = [
    [
      "..............&",
      "/............./",
      "&..............",
      "./..../.......&",
      "...............",
      "......&....././",
      "...............",
      ".&............&",
      "...............",
      "............&..",
    ],
    [
      "...&..&../.................&..",
      "............../...............",
      "./........../............../..",
      "..............................",
      "../...........................",
      "/................&......&.....",
      "..............................",
      ".........................../..",
      "..&......&.....&..............",
      "......./..../.........../.....",
      "..............................",
      "...............&..............",
      ".......&........./&......&.../",
      "&../../.......................",
      "........&..........&.....&....",
    ],
    [
      "..&/......................&...",
      "..../.....................&..&",
      "/./.&............&............",
      "...&..&............/....&.....",
      "./........&...................",
      ".../.............../..........",
      "../............./.......&..../",
      "&........./...................",
      "/../...................../....",
      ".............&........&.......",
      ".../...................&......",
      "............................&.",
      "&...................../.......",
      "...&../.........&........../.&",
      "../......./..&.........&&...&.",
      ".&....................../.&/&.",
    ],
  ];
  var MIN = [5, 14, 18];
  var FAIL = 'The laser does not reach the target.';
  var SUCCESS = 'Congratulations, This is the minimum possible.';
  var PARTIAL = 'It is possible to do better.';
  if (typeof step !== 'number' || !GRIDS[step]) return { right: false, marks: null, message: 'There is no such task version.' };
  var grid = GRIDS[step];
  var H = grid.length;
  var W = grid[0].length;
  if (!Array.isArray(answer)) return { right: false, marks: null, message: 'Click an empty square to place the mirror.' };
  if (answer.length === 0) return { right: false, marks: null, message: FAIL };
  if (answer.length !== 2 || !Number.isInteger(answer[0]) || !Number.isInteger(answer[1])) {
    return { right: false, marks: null, message: 'Click an empty square to place the mirror.' };
  }
  var c = answer[0];
  var r = answer[1];
  if (c < 0 || r < 0 || c >= W || r >= H || grid[r].charAt(c) !== '.' || (c === 0 && r === 0) || (c === W - 1 && r === H - 1)) {
    return { right: false, marks: null, message: 'Place the mirror on an empty square.' };
  }
  var DX = [0, 1, 0, -1];
  var DY = [-1, 0, 1, 0];
  var lig = 0;
  var col = 0;
  var dir = 1;
  var used = 0;
  var last = [0, 0];
  var solved = false;
  while (lig >= 0 && lig < H && col >= 0 && col < W) {
    var mirror = col === c && lig === r ? '&' : grid[lig].charAt(col);
    last = [col, lig];
    if (mirror !== '.') {
      used++;
      dir = (mirror === '/' ? [1, 0, 3, 2] : [3, 2, 1, 0])[dir];
    }
    col += DX[dir];
    lig += DY[dir];
    if (col === W - 1 && lig === H - 1) solved = true;
  }
  if (!solved) return { right: false, marks: { cell: [c, r], exit: last }, message: FAIL };
  var score = used <= MIN[step] ? 1 : 0.5;
  return {
    right: true,
    score: score,
    marks: null,
    message: 'You have reached the target in ' + used + ' mirrors. ' + (score === 1 ? SUCCESS : PARTIAL),
  };
}

