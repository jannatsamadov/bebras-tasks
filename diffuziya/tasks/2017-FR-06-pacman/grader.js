function grade(answer, step) {
  // Grids from task.js: I = Beaver start, T = target, X = blocked, 1 and 2 = ghosts.
  var GRIDS = [
    ["I......", "..XXX..", "..X....", "..XXX..", ".......", ".....XX", ".....1T"],
    ["IX......", "...X.X..", "...X.X.X", ".XXX....", "...X....", "...XXX..", "XX.X....", "...X..XX", "......1T"],
    ["I.........X.2", "....X........", "....X.X......", "....X.X....X.", ".XXXX.XXX..X.", ".............", "..X...XXXX...", "..X...X......", "..X...X......", "..XXX.X...X..", "..X...X..XX..", ".............", ".........X.1T"]
  ];
  var MSG_PARTIAL = "Beaver has been caught! You get some of the points. You can start again or cancel the last steps.";
  var MSG_ERROR = "Beaver was caught by a ghost. You can restart or cancel the last steps.";
  var MSG_NOT_REACHED = "Beaver did not reach the yellow dot.";
  var MSG_INVALID = "The answer is not valid.";
  // Same direction order as task.js (ties go to the later direction).
  var BEAVER_DIRS = [[0, 1], [-1, 0], [0, -1], [1, 0]];
  var GHOST_DIRS = [[0, 1], [-1, 0], [0, -1], [1, 0], [-1, 1], [-1, -1], [1, 1], [1, -1]];

  function bad(msg) {
    return {right: false, score: 0, marks: null, message: msg};
  }
  if (step !== 0 && step !== 1 && step !== 2) {
    return bad(MSG_INVALID);
  }
  if (!Array.isArray(answer)) {
    return bad(MSG_INVALID);
  }

  var grid = GRIDS[step];
  var rows = grid.length;
  var cols = grid[0].length;
  var start = null;
  var target = null;
  var ghostInit = [];
  for (var r = 0; r < rows; r++) {
    for (var c = 0; c < cols; c++) {
      var ch = grid[r].charAt(c);
      if (ch === "I") { start = {r: r, c: c}; }
      else if (ch === "T") { target = {r: r, c: c}; }
      else if (ch >= "1" && ch <= "9") { ghostInit.push({id: ch, r: r, c: c}); }
    }
  }
  ghostInit.sort(function (a, b) { return a.id < b.id ? -1 : 1; });

  function free(row, col) {
    return row >= 0 && row < rows && col >= 0 && col < cols && grid[row].charAt(col) !== "X";
  }
  function dist(a, b) {
    var dr = a.r - b.r;
    var dc = a.c - b.c;
    return dr * dr + dc * dc;
  }
  // The adjacent free cell closest to tgt; null when no neighbour is at most as far as src.
  function nearest(src, tgt, dirs) {
    var best = dist(src, tgt);
    var pos = null;
    for (var i = 0; i < dirs.length; i++) {
      var p = {r: src.r + dirs[i][0], c: src.c + dirs[i][1]};
      if (!free(p.r, p.c)) { continue; }
      var d = dist(p, tgt);
      if (d <= best) { best = d; pos = p; }
    }
    return pos;
  }
  function same(a, b) {
    return a.r === b.r && a.c === b.c;
  }
  function scoreFor(sq) {
    // sq = squared distance from the Beaver's last cell to the target.
    if (step === 0) {
      if (sq === 1) { return 0.75; }
      if (sq > 1 && sq < 9) { return 0.3; }
      return 0;
    }
    if (step === 1) { return (sq >= 1 && sq <= 9) ? 0.5 : 0; }
    return (sq >= 1 && sq <= 36) ? 0.5 : 0;
  }

  var moves = [];
  for (var i = 0; i < answer.length; i++) {
    var m = answer[i];
    if (!Array.isArray(m) || m.length !== 2 || typeof m[0] !== "number" || typeof m[1] !== "number" ||
        Math.floor(m[0]) !== m[0] || Math.floor(m[1]) !== m[1]) {
      return bad(MSG_INVALID);
    }
    if (!free(m[0], m[1])) {
      return bad("A move goes to a blocked cell or off the grid.");
    }
    moves.push({r: m[0], c: m[1]});
  }

  // Replay the moves the way task.js does: one step per click, then the ghosts.
  var b = {r: start.r, c: start.c};
  var prev = null;
  var lives = 1;
  var outcome = null;
  var gs = ghostInit.map(function (g) { return {id: g.id, r: g.r, c: g.c}; });
  var caughtAt = -1;
  var caughtCell = null;

  function checkOutcome() {
    if (same(b, target)) { outcome = "win"; }
    else if (lives <= 0) { lives = 0; outcome = "lose"; }
  }

  for (var k = 0; k < moves.length && outcome === null; k++) {
    var next = nearest(b, moves[k], BEAVER_DIRS);
    if (!next) { continue; } // the Beaver stays: not a move, the ghosts do not move
    prev = {r: b.r, c: b.c};
    b = next;
    var lost = 0;
    for (var g0 = 0; g0 < gs.length; g0++) {
      if (same(gs[g0], b)) { lost++; }
    }
    if (lost > 0) { lives = Math.max(0, lives - lost); }
    checkOutcome();
    if (outcome === "lose") { caughtAt = k; caughtCell = {r: b.r, c: b.c}; break; }
    if (outcome === "win") { break; }

    for (var g1 = 0; g1 < gs.length && outcome === null; g1++) {
      var gh = gs[g1];
      var old = {r: gh.r, c: gh.c};
      var to = same(gh, b) ? prev : nearest(gh, b, GHOST_DIRS);
      if (!to) { continue; }
      gh.r = to.r;
      gh.c = to.c;
      if (same(gh, b)) {
        lives--;
        checkOutcome();
        if (outcome === null) { gh.r = old.r; gh.c = old.c; }
      }
      if (outcome === "lose") { caughtAt = k; caughtCell = {r: b.r, c: b.c}; }
    }
  }

  if (outcome === "win") {
    return {right: true, score: 1, marks: null, message: ""};
  }
  if (outcome === null) {
    return {right: false, score: 0, marks: null, message: MSG_NOT_REACHED};
  }
  var s = scoreFor(dist(caughtCell, target));
  if (s > 0) {
    return {right: true, score: s, marks: null, message: MSG_PARTIAL};
  }
  return {right: false, score: 0, marks: {move: caughtAt, cell: [caughtCell.r, caughtCell.c]}, message: MSG_ERROR};
}

