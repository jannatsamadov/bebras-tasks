function grade(answer, step) {
  var LEVELS = [
    {
      shapes: [1, 0, 2, 1, 0],
      edges: [['start', 'v_2'], ['v_1', 'v_4'], ['v_2', 'v_1'], ['v_4', 'v_5'], ['v_5', 'finish'], ['v_2', 'v_0'], ['v_0', 'v_5']]
    },
    {
      shapes: [0, 2, 1, 2, 1, 2, 1, 2, 2, 1, 2, 0],
      edges: [['start', 'v_1'], ['v_1', 'v_0'], ['v_0', 'v_8'], ['v_8', 'v_1'], ['v_1', 'v_3'], ['v_3', 'v_4'], ['v_4', 'v_6'], ['v_6', 'v_1'], ['v_1', 'finish']]
    },
    {
      shapes: [0, 1, 2, 2, 1, 1, 2, 2, 1, 1, 0, 0, 2, 0, 0, 2, 1],
      edges: [['start', 'v_1'], ['v_0', 'finish'], ['v_1', 'v_0'], ['v_0', 'v_5'], ['v_5', 'v_4'], ['v_4', 'v_1'], ['v_1', 'v_3'], ['v_3', 'v_2'], ['v_2', 'v_1'], ['v_0', 'v_9'], ['v_9', 'v_8'], ['v_8', 'v_0']]
    }
  ];
  var MSG = {
    arrived: 'Beaver has arrived home too early, shapes remain in the instructions list. Click on the squares to change the shapes.',
    one: "The shape on the arrow in front of Beaver doesn't match the shape of the next instruction. Click on the squares to change the shapes.",
    several: 'None of the shapes of the arrows in front of Beaver match the shape of the next instruction. Click on the squares to change the shapes.',
    multiple: "Several arrows in front of Beaver have the same shape as the next instruction. Beaver doesn't know where to go. Click on the squares to change the shapes.",
    grey: 'There are still grey squares left. Click on them to fill them with a shape.',
    form: 'The answer is not in the right form.'
  };
  function fail(message, marks) {
    return { right: false, score: 0, marks: marks, message: message };
  }
  var level = typeof step === 'number' ? LEVELS[step] : undefined;
  if (!level) return fail(MSG.form, null);
  var shapes = level.shapes;
  var edges = level.edges;
  var m = edges.length;
  if (!Array.isArray(answer) || answer.length !== m) return fail(MSG.form, null);
  for (var k = 0; k < m; k++) {
    var x = answer[k];
    if (x !== -1 && x !== 0 && x !== 1 && x !== 2) return fail(MSG.form, null);
  }
  var blanks = [];
  for (var b = 0; b < m; b++) {
    if (answer[b] === -1) blanks.push(b);
  }
  if (blanks.length > 0) return fail(MSG.grey, { edges: blanks });
  var v = 'start';
  var i = 0;
  while (true) {
    if (v === 'finish') {
      if (i === shapes.length) return { right: true, score: 1, marks: null, message: '' };
      return fail(MSG.arrived, { vertex: 'finish' });
    }
    var outs = [];
    var matches = [];
    for (var e = 0; e < m; e++) {
      if (edges[e][0] === v) {
        outs.push(e);
        if (answer[e] === shapes[i]) matches.push(e);
      }
    }
    if (matches.length > 1) return fail(MSG.multiple, { edges: matches });
    if (matches.length === 0) {
      if (outs.length === 0) return fail(MSG.one, { vertex: v });
      return fail(outs.length > 1 ? MSG.several : MSG.one, { edges: outs });
    }
    v = edges[matches[0]][1];
    i++;
  }
}

