function grade(answer, step) {
  var TREE = {start: 4, v_1: 0, v_2: 2, v_3: 0, v_4: 3, v_5: 1, v_6: 4, v_7: 1, v_8: 0, v_9: 5, v_10: 0, v_11: 3, v_12: 3, v_13: 3, v_14: 4, v_15: 2, v_16: 4, v_17: 1, end: 3};
  var VERSIONS = [
    {path: ['start', 'v_1', 'v_5', 'v_9', 'v_12', 'v_13', 'v_16', 'end'], hidden: []},
    {path: ['start', 'v_4', 'v_7', 'v_10', 'v_13', 'v_15', 'v_14', 'v_17', 'end'], hidden: [6]},
    {path: ['start', 'v_3', 'v_6', 'v_12', 'v_9', 'v_5', 'v_8', 'v_11', 'v_14', 'v_15', 'end'], hidden: [2, 4, 6]}
  ];
  var MALFORMED = 'The answer is not in the right form.';
  function fail(message, marks) {
    return {right: false, marks: marks || null, message: message};
  }
  function isVertex(x) {
    return typeof x === 'string' && Object.prototype.hasOwnProperty.call(TREE, x);
  }
  function isSlot(x) {
    return x === null || (Number.isInteger(x) && x >= 0 && x <= 5);
  }
  var v = VERSIONS[step];
  if (!v || !Array.isArray(answer)) return fail(MALFORMED);
  var path = v.path;
  var hidden = v.hidden;
  if (step === 0) {
    if (!answer.every(isVertex)) return fail(MALFORMED);
    var off = answer.filter(function (id) { return path.indexOf(id) < 0; });
    var marksE = off.length ? {vertices: off} : null;
    if (answer.length === 0) return fail('Click the trees in the forest to select them.');
    if (answer.length < path.length) return fail('You have not selected enough trees.', marksE);
    if (answer.length > path.length) return fail('You have selected too many trees.', marksE);
    if (path.some(function (id) { return answer.indexOf(id) < 0; })) return fail('One of the trees you selected does not match.', marksE);
    return {right: true, marks: null, message: '', score: 1};
  }
  if (!answer.every(isSlot) || answer.length > hidden.length) return fail(MALFORMED);
  var want = function (k) { return TREE[path[hidden[k]]]; };
  var wrong = [];
  for (var i = 0; i < answer.length; i++) {
    if (answer[i] !== null && answer[i] !== want(i)) wrong.push(i);
  }
  var marks = wrong.length ? {slots: wrong} : null;
  if (answer.length === 0) return fail('Click the grey button to choose a tree.');
  if (answer.length < hidden.length) return fail('The sequence of trees is incomplete.', marks);
  for (var j = 0; j < answer.length; j++) {
    if (answer[j] !== want(j)) return fail('This sequence of trees does not match a path from the entrance to the exit of the forest.', marks);
  }
  return {right: true, marks: null, message: '', score: 1};
}

