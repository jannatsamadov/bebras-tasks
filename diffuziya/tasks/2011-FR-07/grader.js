function grade(answer, step) {
  var OBJ = [[0,3],[7,10],[1,0],[1,7],[2,2],[2,5],[3,3],[3,9],[5,9],[4,6],[4,8],[5,1],[5,4],[6,8]];
  var NR = 8, NC = 12, FULL = 14, MAXCMD = 10, START_R = 7, START_C = 4;
  var DELTA = [[-1,0],[0,1],[1,0],[0,-1]];
  if (typeof answer !== 'string') {
    return {right: false, marks: null, message: 'Write a program first.'};
  }
  var cmds = answer.replace(/\s/g, '').toUpperCase();
  if (cmds.length === 0) {
    return {right: false, marks: null, message: 'Write a program first.'};
  }
  if (cmds.length > MAXCMD) {
    return {right: false, marks: {input: true}, message: 'Your program has ' + cmds.length + ' commands. The robot has memory for only 10 commands.'};
  }
  for (var i = 0; i < cmds.length; i++) {
    var ch = cmds.charAt(i);
    if ('ADFG'.indexOf(ch) < 0) {
      return {right: false, marks: {input: true}, message: 'Unknown command: "' + ch + '"'};
    }
  }
  var left = {};
  for (var k = 0; k < OBJ.length; k++) {
    left[OBJ[k][0] + ',' + OBJ[k][1]] = true;
  }
  var count = 0, r = START_R, c = START_C, d = 0;
  function move() {
    var nr = r + DELTA[d][0], nc = c + DELTA[d][1];
    if (nr < 0 || nc < 0 || nr >= NR || nc >= NC) return false;
    r = nr;
    c = nc;
    var key = r + ',' + c;
    if (left[key]) {
      delete left[key];
      count++;
    }
    return true;
  }
  for (var t = 0; t < 10 * cmds.length; t++) {
    var cmd = cmds.charAt(t % cmds.length);
    if (cmd === 'D') d = (d + 1) % 4;
    else if (cmd === 'G') d = (d + 3) % 4;
    else if (cmd === 'A') move();
    else {
      while (move()) {}
    }
  }
  if (count === 0) {
    return {right: false, marks: {zero: true}, message: 'The robot picked up no objects.'};
  }
  if (count === FULL) {
    return {right: true, score: 1, marks: null, message: ''};
  }
  return {right: true, score: count / FULL, marks: null, message: 'The robot picked up ' + count + ' objects. The best is 14.'};
}

