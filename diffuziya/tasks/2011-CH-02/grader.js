function grade(answer, step) {
  var FIXED = [[0,0,1,1,0,1,1,0],[0,1,0,1,0,0,1,1],[1,1,0,1,1,1,0,1]];
  var BAD = {right:false, marks:null, message:'This is not a valid answer.'};
  if (typeof answer !== 'string' || answer.length !== 16) return BAD;
  for (var i = 0; i < 16; i++) {
    var ch = answer.charAt(i);
    if (ch !== '0' && ch !== '1' && ch !== '?') return BAD;
  }
  function rule(l, c, r) { return (86 >> (l * 4 + c * 2 + r)) & 1; }
  function nextRow(row) {
    var out = [];
    for (var c = 0; c < 8; c++) {
      var l = c > 0 ? row[c - 1] : 0;
      var r = c < 7 ? row[c + 1] : 0;
      out.push(rule(l, row[c], r));
    }
    return out;
  }
  var row3 = nextRow(FIXED[2]);
  var expected = row3.concat(nextRow(row3));
  var cells = [];
  var rows = {};
  var empty = 0;
  for (var k = 0; k < 16; k++) {
    var v = answer.charAt(k);
    if (v === '?') { empty++; continue; }
    if (Number(v) !== expected[k]) {
      var row = 3 + Math.floor(k / 8);
      cells.push([row, k % 8]);
      rows[row] = true;
    }
  }
  if (empty === 0 && cells.length === 0) return {right:true, score:1, marks:null, message:''};
  var message;
  if (cells.length > 0) {
    message = Object.keys(rows).length > 1
      ? 'There is at least one error on each of these rows.'
      : 'There is at least one error on this row.';
  } else {
    message = 'Some squares are still empty.';
  }
  return {right:false, score:0, marks: cells.length ? {cells: cells} : null, message: message};
}

