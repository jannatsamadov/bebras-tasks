function grade(answer, step) {
  var LETTERS = "ABCDEFGH";
  var SOLUTION_LENGTH = 5;
  var LEVELS = [
    {
      dropRows: 1, dropCols: 5, n: 1, arrow: true,
      grid: [["P", "\\", "-", "$", "/"], ["#", "&", "%", "X", "!"], ["+", "~", "Z", "8", "."]],
      goto: [["C2", "C3", "E3", "A2", "A3"], ["D2", "A3", "B3", "C3", "B1"], ["E1", "C1", "D1", "B2", null]]
    },
    {
      dropRows: 1, dropCols: 5, n: 1, arrow: true,
      grid: [["+", "/", "\\", "8", "!", "Z"], ["#", "!", "&", "X", "-", "/"], ["~", "%", "+", "$", "P", "."]],
      goto: [["E3", "B3", "A3", "C2", "F3", "F2"], ["D1", "E1", "B3", "B2", "F1", "D3"], ["A2", "E2", "D2", "B3", "B1", null]]
    },
    {
      dropRows: 6, dropCols: 10, n: 3, arrow: false,
      grid: [[";", "P", "8"], ["<", "~", "-"], [">", "\\", "#"], ["^", "&", "X"], ["?", "+", "$"], ["!", "/", "."]],
      goto: [["B3", "B2", "C2"], ["C6", "B4", "A5"], ["C4", "A2", "B5"], ["C5", "C3", "A2"], ["C6", "B1", "B3"], ["C1", "A3", null]]
    }
  ];
  var INVALID = { right: false, score: 0, marks: null, message: "That answer is not well formed." };
  if (step !== 0 && step !== 1 && step !== 2) return INVALID;
  var L = LEVELS[step];
  if (!Array.isArray(answer) || answer.length !== L.dropRows) return INVALID;

  var placed = [];
  for (var ar = 0; ar < L.dropRows; ar++) {
    var row = answer[ar];
    if (!Array.isArray(row) || row.length !== L.dropCols) return INVALID;
    placed.push([]);
    for (var ac = 0; ac < L.dropCols; ac++) {
      var cell = row[ac];
      if (cell === null) {
        placed[ar].push(null);
        continue;
      }
      var m = typeof cell === "string" ? /^(\d+),(\d+)$/.exec(cell) : null;
      if (!m) return INVALID;
      var sr = Number(m[1]), sc = Number(m[2]);
      if (sr >= L.grid.length || sc >= L.grid[0].length) return INVALID;
      placed[ar].push({ sr: sr, sc: sc });
    }
  }

  var words = [];
  for (var wr = 0; wr < L.dropRows; wr++) {
    var cur = [];
    for (var wc = 0; wc < L.dropCols; wc++) {
      var p = placed[wr][wc];
      if (p) {
        cur.push({ dr: wr, dc: wc, sr: p.sr, sc: p.sc });
      } else if (cur.length) {
        words.push(cur);
        cur = [];
      }
    }
    if (cur.length) words.push(cur);
  }

  function target(sr, sc) {
    var s = L.goto[sr][sc];
    if (s === null) return null;
    return { r: parseInt(s.slice(1), 10) - 1, c: LETTERS.indexOf(s.charAt(0)), text: s };
  }
  function fail(message, marks) {
    return { right: false, score: 0, marks: marks, message: message };
  }

  var firsts = [];
  var repeated = false;
  for (var w = 0; w < words.length; w++) {
    var word = words[w];
    for (var i = 0; i < word.length; i++) {
      var here = word[i];
      var letter = L.grid[here.sr][here.sc];
      var go = target(here.sr, here.sc);
      if (i < word.length - 1) {
        var next = word[i + 1];
        if (!go || go.r !== next.sr || go.c !== next.sc) {
          var message = go
            ? "The card " + letter + " indicates the cell " + go.text + ", but the card " + L.grid[next.sr][next.sc] + " that follows it comes from cell " + LETTERS.charAt(next.sc) + (next.sr + 1) + "."
            : "The card " + letter + " should be at the end of a password, and can't be followed by another card.";
          var marks = { cells: [[next.dr, next.dc]] };
          if (L.arrow) marks.arrow = [here.dr, here.dc];
          return fail(message, marks);
        }
      } else if (go !== null) {
        var lastRow = L.goto.length;
        var lastCell = LETTERS.charAt(L.goto[lastRow - 1].length - 1) + lastRow;
        return fail("The password is not completed, since the last symbol is not the one from cell " + lastCell + ".", { cells: [[here.dr, here.dc]] });
      } else if (word.length !== SOLUTION_LENGTH) {
        return fail("This password doesn't contain " + SOLUTION_LENGTH + " symbols.", { cells: word.map(function (x) { return [x.dr, x.dc]; }) });
      }
    }
    var first = word[0];
    for (var f = 0; f < firsts.length; f++) {
      if (firsts[f].sr === first.sr && firsts[f].sc === first.sc) repeated = true;
    }
    firsts.push(first);
  }

  if (repeated) return fail("The same password is present twice", null);
  var n = L.n;
  if (words.length > n) return fail("You only need to form " + n + " password" + (n === 1 ? "" : "s") + " in the grid.", null);
  if (words.length < n) {
    return fail("You have found " + words.length + " password" + (words.length === 1 ? "" : "s") + ". Continue and find the " + n + " password" + (n === 1 ? "" : "s") + ".", null);
  }
  return { right: true, score: 1, marks: null, message: "" };
}

