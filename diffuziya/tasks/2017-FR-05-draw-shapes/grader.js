function grade(answer, step) {
  var LEVELS = [
    [
      {shape: "triangle", contents: []},
      {shape: "circle", contents: []},
      {shape: "square", contents: []},
      {shape: "circle", contents: []},
      {shape: "square", contents: []},
      {shape: "triangle", contents: []},
      {shape: "circle", contents: []}
    ],
    [
      {shape: "triangle", contents: [
        {shape: "circle", contents: []},
        {shape: "square", contents: []},
        {shape: "triangle", contents: []}
      ]}
    ],
    [
      {shape: "circle", contents: [
        {shape: "square", contents: [
          {shape: "triangle", contents: []},
          {shape: "circle", contents: []},
          {shape: "square", contents: []}
        ]},
        {shape: "triangle", contents: [
          {shape: "square", contents: []},
          {shape: "empty", contents: []},
          {shape: "empty", contents: []}
        ]},
        {shape: "circle", contents: [
          {shape: "empty", contents: []},
          {shape: "empty", contents: []},
          {shape: "empty", contents: []}
        ]}
      ]}
    ]
  ];
  var LETTER = {circle: "O", square: "X", triangle: "A", empty: "."};
  var WRONG = {right: false, score: 0, marks: null, message: "The shapes do not match the code."};
  var config = (typeof step === "number" && step % 1 === 0 && step >= 0 && step < LEVELS.length) ? LEVELS[step] : null;
  if (!config || typeof answer !== "string") return WRONG;

  var nodes = [];
  (function visit(list) {
    for (var i = 0; i < list.length; i++) {
      nodes.push(list[i]);
      visit(list[i].contents);
    }
  })(config);
  if (answer.length !== nodes.length || !/^[OXA.]+$/.test(answer)) return WRONG;

  var ok = true, wrong = [];
  for (var k = 0; k < nodes.length; k++) {
    var want = LETTER[nodes[k].shape], got = answer.charAt(k);
    if (got !== want) {
      ok = false;
      if (got !== ".") wrong.push(k);
    }
  }
  if (ok) return {right: true, score: 1, marks: null, message: ""};
  return {right: false, score: 0, marks: {slots: wrong}, message: "The shapes do not match the code."};
}

