function grade(answer, step) {
  var LEVELS = [
    {
      grid: [
        [0,0,0,0,1,1,1,1,0,0,0,0,1],
        [1,1,1,0,0,0,0,1,1,1,1,0,0],
        [0,0,1,1,1,1,0,0,0,0,1,1,1],
        [0,0,0,0,0,1,1,1,1,0,0,0,0],
        [1,1,0,0,0,0,0,0,1,1,1,1,2]
      ],
      nbDrop: 4,
      loops: [[0,3]]
    },
    {
      grid: [
        [0,0,0,1,0,0,1,0,0,0,0,0,1,0,0,0,1,0],
        [1,1,0,1,1,0,0,0,0,1,0,0,0,0,0,0,0,0],
        [0,1,0,0,1,1,0,0,0,0,0,0,0,0,1,1,1,1],
        [0,1,1,0,0,1,1,0,0,0,0,1,1,1,1,0,0,0],
        [0,0,1,1,0,0,1,1,1,1,1,1,0,0,0,0,1,0],
        [0,0,0,1,1,0,0,1,1,0,0,0,0,1,1,1,1,0],
        [0,1,0,0,1,1,0,0,0,0,1,1,1,1,0,0,1,2]
      ],
      nbDrop: 15,
      loops: [[4,5],[7,10]]
    },
    {
      grid: [
        [0,1,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1,0],
        [0,0,1,1,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0],
        [1,0,0,1,1,1,1,0,0,0,1,1,0,0,1,1,1,1,1,0,0,0,0,0,0],
        [1,1,0,0,1,0,0,0,1,0,0,1,1,1,1,0,0,0,1,1,0,0,1,1,1],
        [0,1,1,0,0,0,1,1,1,1,0,0,1,0,0,0,1,0,0,1,1,1,1,0,0],
        [0,0,1,1,1,1,1,0,0,1,1,0,0,0,1,1,1,1,0,0,1,0,0,0,0],
        [1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,1,1,0,0,0,1,1,0],
        [0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,2]
      ],
      nbDrop: 10,
      loops: [[1,2],[4,6],[1,6]]
    }
  ];
  var DELTA = { R: [0, 1], D: [1, 0], L: [0, -1], U: [-1, 0] };
  var MESSAGES = {
    fillFirst: 'Start by placing an arrow in the first gray cell.',
    outside: 'The robot tried to exit the grid.',
    crash: 'The robot tried to go into a bush.',
    notAtGoal: 'The program execution is over but the robot did not reach the flag.',
    success: 'Congratulations, you succeeded!'
  };
  function fail(marks, message) {
    return { right: false, score: 0, marks: marks, message: message };
  }
  if (!LEVELS[step]) return fail(null, 'The answer is not well formed.');
  var level = LEVELS[step];
  if (!Array.isArray(answer) || answer.length !== 2 || typeof answer[0] !== 'string' || !Array.isArray(answer[1])) {
    return fail(null, 'The answer is not well formed.');
  }
  var prog = answer[0];
  var reps = answer[1];
  if (prog.length !== level.nbDrop || reps.length !== level.loops.length) {
    return fail(null, 'The answer is not well formed.');
  }
  for (var c = 0; c < prog.length; c++) {
    if ('RDLU.'.indexOf(prog.charAt(c)) < 0 || prog.charAt(c) === '') {
      return fail(null, 'The answer is not well formed.');
    }
  }
  for (var r = 0; r < reps.length; r++) {
    if (!Number.isInteger(reps[r]) || reps[r] < 1 || reps[r] > 4) {
      return fail(null, 'The answer is not well formed.');
    }
  }
  if (prog.charAt(0) === '.') return fail({ cell: 0 }, MESSAGES.fillFirst);

  var grid = level.grid;
  var loops = level.loops;
  var nbRows = grid.length;
  var nbCol = grid[0].length;
  var isContainer = function (iLoop) {
    var inside = [];
    for (var j = 0; j < loops.length; j++) {
      if (j !== iLoop && loops[iLoop][0] <= loops[j][0] && loops[iLoop][1] >= loops[j][1]) inside.push(j);
    }
    return inside;
  };
  var cur = [0, 0];
  var goal = false;
  var error = null;
  var errCell = null;
  var repeatCount = [];
  for (var k = 0; k < loops.length; k++) repeatCount.push(1);
  for (var iDrop = 0; iDrop < level.nbDrop; iDrop++) {
    var move = prog.charAt(iDrop);
    var dropIndex = iDrop;
    if (move !== '.') {
      cur = [cur[0] + DELTA[move][0], cur[1] + DELTA[move][1]];
    }
    for (var iLoop = 0; iLoop < loops.length; iLoop++) {
      if (iDrop === loops[iLoop][1]) {
        if (repeatCount[iLoop] < reps[iLoop]) {
          iDrop = loops[iLoop][0] - 1;
          repeatCount[iLoop]++;
          var inside = isContainer(iLoop);
          for (var jj = 0; jj < inside.length; jj++) repeatCount[inside[jj]] = 1;
        }
      }
    }
    var outside = cur[0] < 0 || cur[0] >= nbRows || cur[1] < 0 || cur[1] >= nbCol;
    if (outside || grid[cur[0]][cur[1]] === 1) {
      error = outside ? 'outside' : 'crash';
      errCell = dropIndex;
      break;
    } else if (grid[cur[0]][cur[1]] === 2) {
      goal = true;
    }
  }
  if (error) return fail({ cell: errCell }, MESSAGES[error]);
  if (!goal) return fail({ cell: null }, MESSAGES.notAtGoal);
  return { right: true, score: 1, marks: null, message: MESSAGES.success };
}

