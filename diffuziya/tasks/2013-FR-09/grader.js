function grade(answer, step) {
  var LETTERS = [["C", "E", "A", "D", "B"], ["D", "A", "E", "B", "C"], ["A", "B", "C", "D", "E"]];
  var DATA = [
    {
      Y: [[2, 2, 2, 2], [3, 3, 3, 3], [2, 2, 2, 2], [3, 3, 3, 3]],
      X: [[0, 1, 0, 1, 0], [0, 1, 0, 1, 0], [0, 1, 0, 1, 0]],
      prince: [2, 3]
    },
    {
      Y: [[2, 3, 0, 3, 2, 1], [null, 2, 2, null, 3, null], [3, null, 3, 4, null, 4], [1, 1, null, null, 2, 1], [3, 3, 3, 1, 4, 0]],
      X: [[0, 1, 4, 1, 4, 0, 3], [0, 1, null, 1, null, 0, 1], [0, null, 2, 1, 3, null, 3], [2, 0, null, 2, 0, 3, 4]],
      prince: [2, 5]
    },
    {
      Y: [[3, 1, 0, 2, 0, 2], [2, null, 3, 0, 2, null], [null, 2, 0, null, null, 1], [1, 0, 2, 0, 3, 3], [0, 2, 0, 3, 0, 1]],
      X: [[1, 0, 2, 1, null, 1, 3], [0, 1, null, 1, 3, 1, 0], [0, 3, null, 3, null, null, 2], [2, null, 1, null, 1, 2, 0]],
      prince: [2, 4]
    }
  ];

  function fail(message, marks) {
    return { right: false, marks: marks || null, message: message };
  }

  if (step !== 0 && step !== 1 && step !== 2) return fail("This task has no such version.");
  if (typeof answer !== "string") return fail("The answer is not a sequence of letters.");
  var seq = answer;
  if (seq.length === 0) return fail("The sequence is empty.");
  if (seq.length > 50) return fail("The door sequence is too long! You must not go over 50 characters.");
  for (var k = 0; k < seq.length; k++) {
    if (seq.charAt(k) < "A" || seq.charAt(k) > "Z") return fail("One of the characters is invalid.");
  }

  var d = DATA[step];
  var hard = step === 2;
  var base = LETTERS[step];
  var nbRows = d.X.length;
  var nbCol = d.Y[0].length;

  function letterAt(id, shift) {
    if (id === null) return null;
    return base[hard ? (id + shift) % 5 : id];
  }

  if (seq.charAt(0) !== letterAt(d.X[1][0], 0)) {
    return fail("The code of the first door is wrong.", { hall: true });
  }

  var r = 1;
  var c = 0;
  for (var i = 1; i < seq.length; i++) {
    var ch = seq.charAt(i);
    var doors = [
      { dir: "top", id: d.Y[r][c] },
      { dir: "bottom", id: d.Y[r + 1][c] },
      { dir: "left", id: d.X[r][c] },
      { dir: "right", id: d.X[r][c + 1] }
    ];
    var move = null;
    for (var j = 0; j < doors.length; j++) {
      if (letterAt(doors[j].id, i) === ch) {
        move = doors[j].dir;
        break;
      }
    }
    if (move === null) return fail("There is no door named " + ch + " here.", { room: [r, c] });
    if (move === "top") {
      if (r - 1 < 0) return fail("The princess fell out of the window!", { room: [r, c] });
      r -= 1;
    } else if (move === "bottom") {
      if (r + 1 >= nbRows) return fail("The princess fell out of the window!", { room: [r, c] });
      r += 1;
    } else if (move === "left") {
      if (c - 1 < 0) return fail(r === 1 ? "The princess came out of the castle!" : "The princess fell out of the window!", { room: [r, c] });
      c -= 1;
    } else {
      if (c + 1 >= nbCol) return fail("The princess fell out of the window!", { room: [r, c] });
      c += 1;
    }
  }

  if (r !== d.prince[0] || c !== d.prince[1]) {
    return fail("The princess did not reach her destination.", { room: [r, c] });
  }
  return { right: true, score: 1, marks: null, message: "" };
}

