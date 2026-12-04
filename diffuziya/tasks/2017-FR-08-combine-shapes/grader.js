function grade(answer, step) {
  var ERROR = 'Your combination of shapes is not identical to the required shape.';
  var ORANGE = '#ff7f27';
  var PURPLE = '#803080';
  var GREEN = '#00e8a2';
  var PIECES = {
    A: [ORANGE, null, null, null, ORANGE, ORANGE, ORANGE, ORANGE, ORANGE, null, ORANGE, ORANGE, ORANGE],
    B: [PURPLE, PURPLE, null, null, null, null, null, PURPLE, PURPLE, PURPLE, null, null, null],
    C: [GREEN, null, GREEN, GREEN, null, GREEN, GREEN, null, null, null, null, null, null]
  };
  var TARGETS = [
    [null, PURPLE, null, null, null, null, null, null, null, PURPLE, null, null, null],
    [GREEN, PURPLE, null, null, null, null, null, null, null, PURPLE, null, null, null],
    [null, null, null, null, null, GREEN, GREEN, PURPLE, PURPLE, null, null, null, null]
  ];
  var EMPTY = [null, null, null, null, null, null, null, null, null, null, null, null, null];

  if (typeof answer !== 'string' || !TARGETS[step]) return { right: false, marks: null, message: ERROR };

  function isSymbol(c) {
    return c === 'A' || c === 'B' || c === 'C';
  }
  function isOperator(c) {
    return c === '+' || c === '-' || c === '#';
  }
  function analyze(s) {
    var depth = 0;
    var maxLength = 0;
    var previous = '+';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if (c === '(') {
        depth++;
        if (previous === ')' || isSymbol(previous)) return null;
      } else if (c === ')') {
        depth--;
        if (previous === '(' || isOperator(previous) || depth < 0) return null;
      } else if (isSymbol(c)) {
        if (previous === ')' || isSymbol(previous)) return null;
      } else if (isOperator(c)) {
        if (previous === '(' || isOperator(previous)) return null;
      } else {
        return null;
      }
      if (depth === 0 && !isOperator(c)) maxLength = i + 1;
      previous = c;
    }
    return { maxLength: maxLength };
  }
  function combine(op, left, right) {
    return left.map(function (x, i) {
      var y = right[i];
      if (op === '+') return y !== null ? y : x;
      if (op === '-') return y !== null ? null : x;
      return x !== null && y !== null ? x : null;
    });
  }
  function evaluate(s) {
    var pos = 0;
    function term() {
      if (s.charAt(pos) === '(') {
        pos++;
        var inner = expr();
        pos++;
        return inner;
      }
      return PIECES[s.charAt(pos++)].slice();
    }
    function expr() {
      var result = term();
      while (pos < s.length && isOperator(s.charAt(pos))) {
        var op = s.charAt(pos++);
        result = combine(op, result, term());
      }
      return result;
    }
    return expr();
  }

  var info = analyze(answer);
  if (!info) return { right: false, marks: null, message: ERROR };
  var prefix = answer.slice(0, info.maxLength);
  var mine = prefix === '' ? EMPTY : evaluate(prefix);
  var target = TARGETS[step];
  var regions = [];
  var right = true;
  for (var i = 0; i < target.length; i++) {
    if (mine[i] !== target[i]) {
      right = false;
      if (mine[i] !== null) regions.push(i);
    }
  }
  if (right) return { right: true, marks: null, message: '' };
  return { right: false, marks: { regions: regions }, message: ERROR };
}

