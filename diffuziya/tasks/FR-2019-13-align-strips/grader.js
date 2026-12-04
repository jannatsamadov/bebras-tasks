function grade(answer, step) {
  var LEVELS = [
    {
      wheels: [[1, 1, 1]],
      lines: [[[0, 0], [0, 1], [0, 2]]],
      init: [[1, 0, 1]],
      target: [[0, 0, 0]],
      src: [0, 0],
      beavers: [{ row: 0, col: 2, side: 'R' }],
      minDis: 2,
      dirs: [0]
    },
    {
      wheels: [[1, 1, 1, 1, 1, 1]],
      lines: [[[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5]]],
      init: [[1, 0, 1, 0, 0, 1]],
      target: [[0, 0, 0, 0, 0, 0]],
      src: [0, 0],
      beavers: [{ row: 0, col: 5, side: 'R' }],
      minDis: 3,
      dirs: [0]
    },
    {
      wheels: [
        [null, null, 2, 1, 3, 2],
        [1, 3, 2, null, 1, null],
        [null, 1, null, null, 2, null],
        [1, 3, 1, 1, null, null]
      ],
      lines: [
        [[1, 0], [1, 1], [2, 1], [3, 1], [3, 0]],
        [[1, 0], [1, 1], [2, 1], [3, 1], [3, 2], [3, 3]],
        [[1, 0], [1, 1], [1, 2], [0, 2], [0, 3], [0, 4], [0, 5]],
        [[1, 0], [1, 1], [1, 2], [0, 2], [0, 3], [0, 4], [1, 4], [2, 4]]
      ],
      init: [
        [null, null, 1, 1, 1, 0],
        [1, 1, 3, null, 0, null],
        [null, 1, null, null, 0, null],
        [1, 1, 1, 0, null, null]
      ],
      target: [
        [null, null, 1, 0, 2, 3],
        [0, 2, 3, null, 1, null],
        [null, 1, null, null, 0, null],
        [0, 0, 0, 0, null, null]
      ],
      src: [1, 0],
      beavers: [
        { row: 0, col: 5, side: 'T' },
        { row: 3, col: 0, side: 'L' },
        { row: 2, col: 4, side: 'R' },
        { row: 3, col: 3, side: 'R' }
      ],
      minDis: 6,
      dirs: [0, 1]
    }
  ];
  var BASE = { 1: ['R', 'L'], 2: ['R', 'T'], 3: ['R', 'L', 'T'] };
  var CW = { R: 'B', B: 'L', L: 'T', T: 'R' };
  var OPP = { R: 'L', L: 'R', T: 'B', B: 'T' };

  function bad(msg) {
    return { right: false, score: 0, marks: null, message: msg };
  }
  function pipes(L, pos, rot) {
    var s = BASE[L.wheels[pos[0]][pos[1]]].slice();
    for (var k = rot[pos[0]][pos[1]]; k > 0; k--) {
      s = s.map(function (x) { return CW[x]; });
    }
    return s;
  }
  function dirOf(prev, cur) {
    if (prev[0] === cur[0]) return cur[1] > prev[1] ? 'R' : 'L';
    return cur[0] > prev[0] ? 'B' : 'T';
  }
  function connectedAt(L, line, i, rot) {
    var cur = line[i];
    if (i === 0) return pipes(L, cur, rot).indexOf('L') >= 0;
    var prev = line[i - 1];
    var d = dirOf(prev, cur);
    return pipes(L, prev, rot).indexOf(d) >= 0 && pipes(L, cur, rot).indexOf(OPP[d]) >= 0;
  }
  function flowBeavers(L, rot) {
    var watered = [];
    for (var b = 0; b < L.beavers.length; b++) watered.push(false);
    for (var k = 0; k < L.lines.length; k++) {
      var line = L.lines[k];
      for (var i = 0; i < line.length; i++) {
        if (!connectedAt(L, line, i, rot)) break;
        for (var j = 0; j < L.beavers.length; j++) {
          var bv = L.beavers[j];
          if (line[i][0] === bv.row && line[i][1] === bv.col && pipes(L, line[i], rot).indexOf(bv.side) >= 0) {
            watered[j] = true;
          }
        }
      }
    }
    return watered;
  }
  function rotatingSet(L, low) {
    var fixed = {};
    if (low) {
      for (var k = 0; k < L.lines.length; k++) {
        var obstructed = false;
        for (var j = 0; j < L.lines[k].length; j++) {
          var p = L.lines[k][j];
          if (obstructed || (p[0] === low[0] && p[1] === low[1])) {
            fixed[p[0] + ',' + p[1]] = true;
            obstructed = true;
          }
        }
      }
    }
    var set = [];
    for (var r = 0; r < L.wheels.length; r++) {
      set.push([]);
      for (var c = 0; c < L.wheels[r].length; c++) {
        set[r].push(!!L.wheels[r][c] && !fixed[r + ',' + c]);
      }
    }
    set[L.src[0]][L.src[1]] = true;
    return set;
  }
  function countDis(log) {
    var count = 0;
    for (var i = 0; i < log.length; i++) {
      var a = log[i];
      if (!a.lower) continue;
      var last = i > 0 ? log[i - 1] : null;
      if (!last || !last.lower) {
        if (!a.prev || a.prev[0] !== a.row || a.prev[1] !== a.col) count++;
      } else if (last.row === a.row && last.col === a.col && a.prev) {
        count--;
      } else if (!a.prev) {
        count++;
      }
    }
    return count;
  }
  function wrongMessage(n) {
    if (n === 1) return "Beaver doesn't receive any water. Try differently so that all pipes become blue.";
    return "Some Beavers don't receive any water. Try differently so that all pipes become blue.";
  }

  try {
    if ([0, 1, 2].indexOf(step) < 0) return bad('');
    var L = LEVELS[step];
    if (!Array.isArray(answer) || answer.length > 2000) return bad('The answer is not valid.');

    var acts = [];
    for (var i = 0; i < answer.length; i++) {
      var a = answer[i];
      var m = typeof a === 'string' ? /^l(\d+),(\d+)$/.exec(a) : null;
      if (m) {
        var r = Number(m[1]);
        var c = Number(m[2]);
        if (r >= L.wheels.length || c >= L.wheels[r].length || !L.wheels[r][c]) {
          return bad('The answer is not valid.');
        }
        acts.push({ lower: true, row: r, col: c });
        continue;
      }
      m = typeof a === 'string' ? /^r([01])$/.exec(a) : null;
      if (!m || L.dirs.indexOf(Number(m[1])) < 0) return bad('The answer is not valid.');
      acts.push({ lower: false, dir: Number(m[1]) });
    }

    var rot = [];
    for (var rr = 0; rr < L.init.length; rr++) rot.push(L.init[rr].slice());
    var low = null;
    var log = [];
    var srcPar = (L.src[0] + L.src[1]) % 2;
    for (var t = 0; t < acts.length; t++) {
      var act = acts[t];
      if (act.lower) {
        var prev = low ? [low[0], low[1]] : null;
        low = (low && low[0] === act.row && low[1] === act.col) ? null : [act.row, act.col];
        log.push({ lower: true, row: act.row, col: act.col, prev: prev });
      } else {
        var inc = 2 * act.dir - 1;
        var set = rotatingSet(L, low);
        for (var y = 0; y < rot.length; y++) {
          for (var x = 0; x < rot[y].length; x++) {
            if (!set[y][x]) continue;
            var local = ((y + x) % 2 !== srcPar) ? -inc : inc;
            rot[y][x] = (rot[y][x] + local + 4) % 4;
          }
        }
        log.push({ lower: false });
      }
    }

    var off = [];
    for (var rw = 0; rw < L.wheels.length; rw++) {
      for (var cl = 0; cl < L.wheels[rw].length; cl++) {
        if (!L.wheels[rw][cl]) continue;
        var mod = L.wheels[rw][cl] === 1 ? 2 : 4;
        if (rot[rw][cl] % mod !== L.target[rw][cl]) off.push([rw, cl]);
      }
    }
    if (off.length > 0) {
      var watered = flowBeavers(L, rot);
      var unwatered = [];
      for (var q = 0; q < watered.length; q++) if (!watered[q]) unwatered.push(q);
      return { right: false, score: 0, marks: { beavers: unwatered, wheels: off }, message: wrongMessage(L.beavers.length) };
    }

    var count = countDis(log);
    var score = 1;
    var message = 'Congratulations, you succeeded!';
    if (step === 2 && count > L.minDis) {
      score = Math.max(0.5, 1 - (count - L.minDis) * 0.2);
      message = "You succeeded, but it's possible to do it by disconnecting fewer wheels.";
    }
    return { right: true, score: score, marks: null, message: message };
  } catch (e) {
    return bad('The answer is not valid.');
  }
}

