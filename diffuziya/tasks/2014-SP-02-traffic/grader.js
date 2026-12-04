function grade(answer, step) {
  var DATA = [
    ['011100000', '001000000', '000001100', '000000010', '100100000', '100100001', '000000001', '000010001', '001000000'],
    ['001100000000', '101000000000', '000011000000', '000000100000', '010000011100', '100100001011', '100001000000', '000000001000', '001000000000', '000000011000', '000000100000', '000000001110'],
    ['001000000000', '100000000000', '010110000000', '100000100000', '010000000100', '001100101000', '100000000010', '001010000000', '001000010111', '000000010000', '000001000000', '000000000110']
  ];
  var ill = { right: false, marks: null, message: 'Your answer is not a set of arrows.' };
  if ([0, 1, 2].indexOf(step) < 0) return ill;
  var D = DATA[step];
  var n = D.length;
  var t = n - 1;
  if (!Array.isArray(answer)) return ill;
  var on = [];
  var i, j, k;
  for (i = 0; i < n; i++) on.push(new Array(n).fill(false));
  for (k = 0; k < answer.length; k++) {
    var e = answer[k];
    if (!Array.isArray(e) || e.length !== 2) return ill;
    i = e[0];
    j = e[1];
    if (!Number.isInteger(i) || !Number.isInteger(j) || i < 0 || j < 0 || i >= n || j >= n) return ill;
    if (D[i].charAt(j) !== '1' || on[i][j]) return ill;
    on[i][j] = true;
  }
  var reach = [];
  for (i = 0; i < n; i++) {
    var seen = new Array(n).fill(false);
    var stack = [];
    for (j = 0; j < n; j++) if (on[i][j]) stack.push(j);
    while (stack.length) {
      var x = stack.pop();
      if (seen[x]) continue;
      seen[x] = true;
      for (j = 0; j < n; j++) if (on[x][j] && !seen[j]) stack.push(j);
    }
    reach.push(seen);
  }
  var cycle = [];
  for (i = 0; i < n; i++) for (j = 0; j < n; j++) if (on[i][j] && reach[j][i]) cycle.push([i, j]);
  if (cycle.length) return { right: false, marks: { arrows: cycle, houses: [] }, message: 'Some beavers go around in a circle.' };
  var stuck = [];
  for (i = 0; i < t; i++) {
    var out = false;
    for (j = 0; j < n; j++) if (on[i][j]) out = true;
    if (!out) stuck.push(i);
  }
  if (stuck.length) return { right: false, marks: { arrows: [], houses: stuck }, message: 'Some beavers did not arrive at the red house.' };
  return { right: true, score: 1, marks: null, message: '' };
}

