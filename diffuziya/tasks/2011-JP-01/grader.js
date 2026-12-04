function grade(answer, step) {
  var TARGET = ['L', 'A', 'B', 'C', 'D', 'E'];
  var BEST = 12;
  var WAGONS = ['A', 'B', 'C', 'D', 'E', 'L'];
  var NOT_CONNECTED = 'You cannot move these wagons because they are not connected to the locomotive.';

  function invalid() {
    return { right: false, score: 0, marks: null, message: 'Your answer is not valid.' };
  }
  function isTarget(list) {
    if (list.length !== TARGET.length) return false;
    for (var j = 0; j < TARGET.length; j++) {
      if (list[j] !== TARGET[j]) return false;
    }
    return true;
  }

  if (!Array.isArray(answer)) return invalid();
  for (var i = 0; i < answer.length; i++) {
    var tok = answer[i];
    if (typeof tok !== 'string' || (WAGONS.indexOf(tok) < 0 && tok !== 'S')) return invalid();
  }

  var left = ['L', 'D', 'E', 'B', 'C', 'A'];
  var top = [];
  var bottom = [];
  var sw = 'TOP';
  var moves = 0;
  var reachedAt = 0;

  for (var k = 0; k < answer.length; k++) {
    var x = answer[k];
    if (x === 'S') {
      sw = sw === 'TOP' ? 'BOTTOM' : 'TOP';
      continue;
    }
    if (left.indexOf(x) >= 0) {
      if (sw === 'TOP') top = left.concat(top);
      else bottom = left.concat(bottom);
      left = [];
    } else {
      var inTop = top.indexOf(x) >= 0;
      var siding = inTop ? top : bottom;
      if (siding[0] !== 'L') {
        return { right: false, score: 0, marks: { wagon: x }, message: NOT_CONNECTED };
      }
      var n = siding.indexOf(x) + 1;
      left = left.concat(siding.slice(0, n));
      if (inTop) top = siding.slice(n);
      else bottom = siding.slice(n);
      sw = inTop ? 'TOP' : 'BOTTOM';
    }
    moves++;
    if (!reachedAt && isTarget(left)) reachedAt = moves;
  }

  if (reachedAt === BEST) {
    return { right: true, score: 1, marks: null, message: '' };
  }
  if (reachedAt > 0) {
    return {
      right: false,
      score: 0,
      marks: null,
      message: 'You put the wagons in order in ' + reachedAt + ' moves. You can do even better.'
    };
  }
  if (left.indexOf('L') < 0) {
    return { right: false, score: 0, marks: { wagon: 'L' }, message: 'The locomotive must be on the main rail.' };
  }
  var wrong = 'L';
  for (var j = 0; j < TARGET.length; j++) {
    if (left[j] !== TARGET[j]) {
      wrong = j < left.length ? left[j] : TARGET[j];
      break;
    }
  }
  return {
    right: false,
    score: 0,
    marks: { wagon: wrong },
    message: 'The wagons are not in the order shown above.'
  };
}

