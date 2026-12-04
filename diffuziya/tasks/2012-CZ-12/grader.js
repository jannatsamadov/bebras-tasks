function grade(answer, step) {
  var H = [[1, 1, 1, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 1, 1, 0], [1, 1, 1, 1]];
  var V = [[1, 1, 1, 1], [0, 1, 1, 1], [1, 1, 0, 0], [0, 1, 1, 0], [1, 1, 1, 1]];
  var notWell = { right: false, marks: null, message: 'That is not an order of the arrows.' };
  if (typeof answer !== 'string' || answer.length !== 10) return notWell;
  var counts = { '0': 0, '1': 0, '2': 0, '3': 0 };
  for (var i = 0; i < 10; i++) {
    var ch = answer.charAt(i);
    if (!(ch in counts)) return notWell;
    counts[ch]++;
  }
  if (answer.charAt(1) !== '3' || answer.charAt(6) !== '0' || counts['0'] !== 4 || counts['1'] !== 3 || counts['2'] !== 2 || counts['3'] !== 1) return notWell;
  var r = 1, c = 1;
  for (var k = 0; k < 10; k++) {
    var d = answer.charAt(k);
    var wall;
    try {
      wall = d === '0' ? H[r][c] : d === '2' ? H[r + 1][c] : d === '1' ? V[c + 1][r] : V[c][r];
    } catch (e) {
      wall = 1;
    }
    if (wall) return { right: false, marks: { move: k }, message: 'The square cannot cross the walls!' };
    if (d === '0') r--;
    else if (d === '2') r++;
    else if (d === '1') c++;
    else c--;
  }
  if (r === -1 && c === 3) return { right: true, marks: null, message: '' };
  return { right: false, marks: { cell: [r, c] }, message: 'The square did not come out!' };
}

