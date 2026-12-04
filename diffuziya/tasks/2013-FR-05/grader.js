function grade(answer, step) {
  var MSG = {
    success: 'Well done, you succeeded!',
    failure: 'That is not the right answer.',
    noSense: 'I do not understand your program.',
    tooLong1: 'Your program would take too long to run.',
    tooLong2: 'The program is too long! It must not go over 50 characters.',
    out: 'Oops, the robot has left the area to paint!',
    empty: 'Your program is empty'
  };
  var TARGETS = [
    [
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
      [1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0],
      [0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0],
      [0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
    ],
    [
      [1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0],
      [1,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0],
      [0,0,1,0,1,1,1,0,0,0,0,0,0,0,0,0],
      [0,0,0,0,1,0,1,1,1,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,1,0,1,1,1,0,0,0,0,0],
      [0,0,0,0,0,0,0,0,1,0,1,1,1,0,0,0],
      [0,0,0,0,0,0,0,0,0,0,1,0,1,1,1,0],
      [0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0],
      [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
    ],
    [
      [1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
      [1,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0,1],
      [0,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0,1],
      [0,1,1,1,0,0,0,0,1,1,1,1,0,0,0,0,1],
      [0,0,1,1,0,0,0,0,1,0,1,1,0,0,0,0,1],
      [0,0,1,1,1,0,0,0,1,0,1,1,1,0,0,0,1],
      [0,0,0,1,1,0,0,0,1,0,0,1,1,0,0,0,1],
      [0,0,0,1,1,1,0,0,1,0,0,1,1,1,0,0,1],
      [0,0,0,0,1,1,0,0,1,0,0,0,1,1,0,0,1],
      [0,0,0,0,1,1,1,0,1,0,0,0,1,1,1,0,1],
      [0,0,0,0,0,1,1,1,1,0,0,0,0,1,1,1,1]
    ]
  ];

  function fail(message, cells) {
    return {
      right: false,
      score: 0,
      marks: cells && cells.length ? { cells: cells } : null,
      message: message
    };
  }

  function expand(s) {
    if (s === '') return { text: '' };
    var first = s.charAt(0);
    if (first < '0' || first > '9') return { error: MSG.noSense };
    var pos = 0;
    var num = 0;
    while (s.charAt(pos) >= '0' && s.charAt(pos) <= '9') {
      num = num * 10 + s.charCodeAt(pos) - 48;
      pos++;
    }
    var end = pos;
    var cur;
    if (s.charAt(pos) === '(') {
      var idx = 1;
      while (idx > 0) {
        end++;
        if (end === s.length) return { error: MSG.noSense };
        if (s.charAt(end) === '(') idx++;
        if (s.charAt(end) === ')') idx--;
      }
      var inner = expand(s.substring(pos + 1, end));
      if (inner.error) return inner;
      cur = inner.text;
      end++;
    } else {
      var ch = s.charAt(pos);
      if (ch !== 'S' && ch !== 'N' && ch !== 'O' && ch !== 'E') return { error: MSG.noSense };
      cur = ch;
      end++;
    }
    var next = expand(s.substring(end));
    if (next.error) return next;
    if (cur.length * num + next.text.length > 1000) return { error: MSG.tooLong1 };
    var rep = cur.length === 0 ? '' : new Array(num + 1).join(cur);
    return { text: rep + next.text };
  }

  var target = TARGETS[step];
  if (!target) return fail(MSG.failure, null);
  if (answer === null || answer === undefined) return fail(MSG.empty, null);
  if (typeof answer !== 'string') return fail(MSG.noSense, null);

  var command = answer.replace(/\s+/g, '').toUpperCase();
  if (command.length > 50) return fail(MSG.tooLong2, null);
  if (command === '') return fail(MSG.empty, null);

  var parsed = expand(command);
  if (parsed.error) return fail(parsed.error, null);
  if (parsed.text === '') return fail(MSG.failure, null);

  var rows = target.length;
  var cols = target[0].length;
  var visited = [];
  for (var i0 = 0; i0 < rows; i0++) {
    visited.push([]);
    for (var j0 = 0; j0 < cols; j0++) visited[i0].push(0);
  }
  var r = 0;
  var c = 0;
  var moves = parsed.text;
  for (var i = 0; i < moves.length; i++) {
    visited[r][c] = 1;
    var pr = r;
    var pc = c;
    var m = moves.charAt(i);
    if (m === 'N') r--;
    else if (m === 'S') r++;
    else if (m === 'E') c++;
    else c--;
    if (r < 0 || r >= rows || c < 0 || c >= cols) return fail(MSG.out, [[pr, pc]]);
    visited[r][c] = 2;
  }

  var wrong = [];
  var missing = false;
  for (var a = 0; a < rows; a++) {
    for (var b = 0; b < cols; b++) {
      var painted = visited[a][b] !== 0;
      if (painted && target[a][b] !== 1) wrong.push([a, b]);
      if (!painted && target[a][b] === 1) missing = true;
    }
  }
  if (wrong.length) return fail(MSG.failure, wrong);
  if (missing) return fail(MSG.failure, null);
  return { right: true, score: 1, marks: null, message: MSG.success };
}

