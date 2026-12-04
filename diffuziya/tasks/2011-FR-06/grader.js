function grade(answer, step) {
  var WALLS = [[0,0],[0,1],[0,6],[0,7],[1,0],[1,1],[2,4],[2,5],[2,8],[2,9],[3,0],[3,1],[3,8],[3,9],[4,0],[4,1],[4,4],[4,5],[4,6],[6,0],[6,1],[6,2],[6,3],[6,4],[6,6],[6,7],[6,8],[6,9]];
  var EXITS = [[0,4],[0,3]];
  var MOVES = { G: [0, -1], D: [0, 1], H: [-1, 0], B: [1, 0] };
  var SHORTEST = 9;

  function at(list, r, c) {
    for (var i = 0; i < list.length; i++) if (list[i][0] === r && list[i][1] === c) return true;
    return false;
  }

  if (typeof answer !== 'string') return { right: false, marks: null, message: 'Type the commands G, D, H and B.' };
  var cmds = answer.replace(/^\s+|\s+$/g, '').toUpperCase();
  if (/\s/.test(cmds)) return { right: false, marks: null, message: 'Type the commands without spaces.' };
  for (var k = 0; k < cmds.length; k++) {
    if (!MOVES.hasOwnProperty(cmds.charAt(k))) {
      return { right: false, marks: null, message: 'Unknown command: "' + cmds.charAt(k) + '"' };
    }
  }

  var r = 4, c = 9, t = 0, status, crash = null;
  for (;;) {
    if (at(EXITS, r, c)) { status = 'arrived'; break; }
    if (t === cmds.length) { status = 'lost'; break; }
    var m = MOVES[cmds.charAt(t)];
    var nr = r + m[0], nc = c + m[1];
    t++;
    var inside = nr >= 0 && nr < 7 && nc >= 0 && nc < 10;
    if (!inside || at(WALLS, nr, nc)) {
      status = 'crash';
      crash = inside ? [nr, nc] : [r, c];
      break;
    }
    r = nr;
    c = nc;
  }

  if (status === 'arrived' && t === SHORTEST && cmds.length === SHORTEST) return { right: true, marks: null, message: '' };
  if (status === 'crash') return { right: false, marks: { cell: crash }, message: 'The robot ran into a wall. Try again!' };
  if (status === 'lost') return { right: false, marks: null, message: 'The robot is still lost. Try again!' };
  if (status === 'arrived' && t === SHORTEST) return { right: false, marks: null, message: 'The robot reached the exit in 9 moves, but there are more commands after that. Try again!' };
  return { right: false, marks: null, message: 'The robot got there, but this is not the shortest path. Try again!' };
}

