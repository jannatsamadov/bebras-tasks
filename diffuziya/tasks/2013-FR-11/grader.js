function grade(answer, step) {
  var LEVELS = [{"n":10,"minEdges":2,"edges":[[0,1,1],[1,2,1],[0,3,0],[0,4,0],[3,4,0],[4,5,1],[0,6,1],[0,7,0],[0,8,0],[7,8,0],[8,9,1]]},{"n":19,"minEdges":3,"edges":[[0,1,1],[1,2,1],[1,4,1],[2,3,1],[0,5,0],[5,6,0],[6,7,1],[7,8,1],[7,9,1],[0,10,0],[10,11,0],[11,12,1],[6,11,0],[0,13,0],[13,14,0],[0,15,0],[14,15,0],[15,16,0],[15,17,0],[16,17,0],[17,18,1]]},{"n":22,"minEdges":3,"edges":[[0,1,1],[1,2,0],[1,3,0],[2,3,0],[3,4,1],[0,5,1],[5,6,1],[6,7,1],[6,8,1],[8,9,1],[0,10,1],[10,11,0],[11,12,0],[12,13,0],[10,13,0],[0,14,1],[14,16,1],[14,15,1],[15,17,0],[15,18,0],[17,18,0],[15,19,1],[19,20,0],[19,21,0],[20,21,0]]}];
  var BAD = "The answer is not valid.";
  var ALREADY = "There is already a line between these two points.";
  var ISOLATED = "There is still a house that can lose its electricity if a single line is cut.";
  if (step !== 0 && step !== 1 && step !== 2) {
    return { right: false, score: 0, marks: null, message: BAD };
  }
  var L = LEVELS[step];
  var n = L.n;
  var fail = function (message, marks) {
    return { right: false, score: 0, marks: marks, message: message };
  };
  var pad = function (v) {
    return (v < 10 ? "0" : "") + v;
  };
  var key = function (a, b) {
    return a < b ? a * 100 + b : b * 100 + a;
  };
  var reachable = function (lines, skip) {
    var adj = [];
    var v;
    for (v = 0; v < n; v++) adj.push([]);
    for (var e = 0; e < lines.length; e++) {
      if (e === skip) continue;
      adj[lines[e][0]].push(lines[e][1]);
      adj[lines[e][1]].push(lines[e][0]);
    }
    var seen = [];
    for (v = 0; v < n; v++) seen.push(false);
    seen[0] = true;
    var stack = [0];
    while (stack.length) {
      var x = stack.pop();
      for (var j = 0; j < adj[x].length; j++) {
        if (!seen[adj[x][j]]) {
          seen[adj[x][j]] = true;
          stack.push(adj[x][j]);
        }
      }
    }
    return seen;
  };
  if (!Array.isArray(answer)) return fail(BAD, null);
  var exists = {};
  var i;
  for (i = 0; i < L.edges.length; i++) exists[key(L.edges[i][0], L.edges[i][1])] = true;
  var added = [];
  for (i = 0; i < answer.length; i++) {
    var item = answer[i];
    var m = typeof item === "string" ? /^(\d\d)_(\d\d)$/.exec(item) : null;
    if (!m) return fail(BAD, null);
    var a = Number(m[1]);
    var b = Number(m[2]);
    if (a >= n || b >= n || a === b) return fail(BAD, null);
    if (exists[key(a, b)]) return fail(ALREADY, null);
    exists[key(a, b)] = true;
    added.push([a, b, 0]);
  }
  var lines = L.edges.concat(added);
  for (var c = 0; c < L.edges.length; c++) {
    if (!L.edges[c][2]) continue;
    var seenNow = reachable(lines, c);
    for (var v = 0; v < n; v++) {
      if (!seenNow[v]) return fail(ISOLATED, { edges: [], vertex: pad(v) });
    }
  }
  var count = added.length;
  if (count > L.minEdges) {
    return {
      right: true,
      score: 0.5,
      marks: null,
      message: "You succeeded, but it is possible with fewer lines: you used " + count + ", the best is " + L.minEdges + ". Try again."
    };
  }
  return { right: true, score: 1, marks: null, message: "" };
}

