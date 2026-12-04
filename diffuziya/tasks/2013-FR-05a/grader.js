function grade(answer, step) {
  try {
    var ROWS = [
      [1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0],
      [1,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0],
      [0,0,1,0,1,1,1,0,0,0,0,0,0,0,0,0],
      [0,0,0,0,1,0,1,1,1,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,1,0,1,1,1,0,0,0,0,0],
      [0,0,0,0,0,0,0,0,1,0,1,1,1,0,0,0],
      [0,0,0,0,0,0,0,0,0,0,1,0,1,1,1,0],
      [0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0],
      [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
    ];
    var NL = ROWS.length, NC = ROWS[0].length;

    if (typeof answer !== 'string') {
      return {right: false, marks: null, message: 'Your answer is not a program.'};
    }
    var cmd = answer.replace(/\s+/g, '').toUpperCase();
    if (cmd.length > 50) {
      return {right: false, marks: null, message: 'The program is too long! It must not exceed 50 characters.'};
    }

    var err = {msg: ''};
    var letters = parse(cmd, err);
    if (letters === undefined) {
      return {right: false, marks: null, message: err.msg};
    }

    var painted = [];
    for (var i = 0; i < NL; i++) {
      painted[i] = [];
      for (var j = 0; j < NC; j++) painted[i][j] = 0;
    }
    painted[0][0] = 1;
    var lin = 0, col = 0, left = false;
    for (var k = 0; k < letters.length; k++) {
      var ch = letters.charAt(k);
      if (ch === 'E') col++;
      else if (ch === 'O') col--;
      else if (ch === 'S') lin++;
      else if (ch === 'N') lin--;
      if (lin < 0 || lin >= NL || col < 0 || col >= NC) {
        left = true;
        break;
      }
      painted[lin][col] = 1;
    }

    var same = true;
    var wrong = [];
    for (var a = 0; a < NL; a++) {
      for (var b = 0; b < NC; b++) {
        if (painted[a][b] !== ROWS[a][b]) same = false;
        if (painted[a][b] === 1 && ROWS[a][b] === 0) wrong.push([a, b]);
      }
    }
    if (same) {
      return {right: true, marks: null, message: ''};
    }
    return {
      right: false,
      marks: {cells: wrong},
      message: left ? 'Oops, the robot has left the area to paint!' : ''
    };
  } catch (e) {
    return {right: false, marks: null, message: 'I do not understand your program.'};
  }

  function parse(c, err) {
    if (c === '') return '';
    var first = c.charAt(0);
    if (first < '0' || first > '9') {
      err.msg = 'I do not understand your program.';
      return undefined;
    }
    var pos = 0, num = 0;
    while (c.charAt(pos) >= '0' && c.charAt(pos) <= '9') {
      num = num * 10 + c.charCodeAt(pos) - 48;
      pos++;
    }
    var end = pos;
    var cur;
    if (c.charAt(pos) === '(') {
      var idx = 1;
      while (idx > 0) {
        end++;
        if (end === c.length) {
          err.msg = 'I do not understand your program.';
          return undefined;
        }
        if (c.charAt(end) === '(') idx++;
        if (c.charAt(end) === ')') idx--;
      }
      cur = parse(c.substr(pos + 1, end - pos - 1), err);
      if (cur === undefined) return undefined;
      end++;
    } else if (c.charAt(pos) === 'S' || c.charAt(pos) === 'N' ||
               c.charAt(pos) === 'O' || c.charAt(pos) === 'E') {
      end++;
      cur = c.charAt(pos);
    } else {
      err.msg = 'I do not understand your program.';
      return undefined;
    }
    var next = parse(c.substring(end), err);
    if (next === undefined) return undefined;
    if (cur.length * num + next.length > 1000) {
      err.msg = 'Your program would take too long to run.';
      return undefined;
    }
    var rep = cur.length ? new Array(num + 1).join(cur) : '';
    return rep + next;
  }
}

