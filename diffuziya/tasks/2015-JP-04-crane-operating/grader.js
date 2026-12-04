function grade(answer, step) {
  var LEVELS = [
    { initial: ['R', '.', 'B'], target: ['B', '.', 'R'], optimal: 6 },
    { initial: ['.', 'R', 'B', 'R', 'B', 'R', 'B', '.'], target: ['.', 'B', 'R', 'B', 'R', 'B', 'R', '.'], optimal: 14 },
    { initial: ['.', 'R', 'R', 'Y', 'B', 'B', 'Y', '.'], target: ['.', 'Y', 'Y', 'B', 'R', 'R', 'B', '.'], optimal: 14 }
  ];
  if (step !== 0 && step !== 1 && step !== 2) {
    return { right: false, score: 0, marks: null, message: 'Unknown version.' };
  }
  var level = LEVELS[step];
  var n = level.initial.length;
  if (!Array.isArray(answer)) {
    return { right: false, score: 0, marks: null, message: 'The answer must be a list of button numbers.' };
  }
  for (var k = 0; k < answer.length; k++) {
    var b = answer[k];
    if (typeof b !== 'number' || !Number.isInteger(b) || b < 1 || b > n) {
      return { right: false, score: 0, marks: null, message: 'Each move must be a button number from 1 to ' + n + '.' };
    }
  }
  var arr = level.initial.slice();
  var held = null;
  for (var m = 0; m < answer.length; m++) {
    var slot = answer[m] - 1;
    if (arr[slot] !== '.' && held === null) {
      held = arr[slot];
      arr[slot] = '.';
    } else if (arr[slot] === '.' && held !== null) {
      arr[slot] = held;
      held = null;
    } else {
      return {
        right: false, score: 0, marks: { slots: [slot] },
        message: 'Invalid command: each command must let the crane pick up or drop a block.'
      };
    }
  }
  var wrongSlots = [];
  for (var i = 0; i < n; i++) {
    if (arr[i] !== level.target[i]) wrongSlots.push(i);
  }
  if (wrongSlots.length > 0) {
    return { right: false, score: 0, marks: { slots: wrongSlots }, message: 'The final layout does not match the target.' };
  }
  var steps = answer.length;
  if (steps <= level.optimal) {
    return { right: true, score: 1, marks: null, message: '' };
  }
  var score = steps <= level.optimal + 2 ? 0.6 : 0.3;
  return {
    right: true, score: score, marks: null,
    message: 'You have achieved the target in ' + steps + ' steps. Try to do it in only ' + level.optimal + ' steps.'
  };
}

