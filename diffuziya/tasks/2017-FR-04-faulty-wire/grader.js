function grade(answer, step) {
  var SETS = [
    {optimal: 4, edges: [[6, 7], [7, 9], [10, 11], [11, 12], [13, 14], [14, 15]]},
    {optimal: 5, edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    {optimal: 5, edges: [[0, 1], [0, 2], [1, 3], [1, 4], [3, 7], [3, 8], [4, 9], [4, 10], [2, 5], [2, 6], [5, 11], [5, 12], [6, 13], [6, 14]]}
  ];
  var set = SETS[step];
  var BAD = "Click two black covers to search.";
  var NOTFOUND = "Find the piece of pipe containing the pile of seeds, and pass Beaver in it.";
  var DEDUCTION = "Not yet: the Beaver has not shown that every other piece is clear.";
  if (!set) return {right: false, score: 0, marks: null, message: BAD};
  if (!Array.isArray(answer)) return {right: false, score: 0, marks: null, message: BAD};

  var edges = set.edges;
  var n = edges.length;
  var adj = {};
  var isV = {};
  for (var i = 0; i < n; i++) {
    var x = edges[i][0];
    var y = edges[i][1];
    isV[x] = true;
    isV[y] = true;
    (adj[x] = adj[x] || []).push(y);
    (adj[y] = adj[y] || []).push(x);
  }

  function key(a, b) {
    return a < b ? a + "," + b : b + "," + a;
  }

  function pathOf(a, b) {
    var parent = {};
    parent[a] = null;
    var queue = [a];
    for (var q = 0; q < queue.length; q++) {
      var nb = adj[queue[q]] || [];
      for (var j = 0; j < nb.length; j++) {
        if (!(nb[j] in parent)) {
          parent[nb[j]] = queue[q];
          queue.push(nb[j]);
        }
      }
    }
    if (!(b in parent)) return null;
    var out = [];
    var c = b;
    while (parent[c] !== null) {
      out.push(key(c, parent[c]));
      c = parent[c];
    }
    return out;
  }

  var proven = {};
  var num = 0;
  var userEdge = null;

  function mark(k) {
    if (!proven[k]) {
      proven[k] = true;
      num++;
    }
  }

  for (var p = 0; p < answer.length; p++) {
    var pr = answer[p];
    if (!Array.isArray(pr) || pr.length !== 2 || typeof pr[0] !== "number" || typeof pr[1] !== "number" ||
        !isV[pr[0]] || !isV[pr[1]] || pr[0] === pr[1]) {
      return {right: false, score: 0, marks: null, message: BAD};
    }
    var path = pathOf(pr[0], pr[1]);
    if (path === null) continue;
    var got = 0;
    for (var k = 0; k < path.length; k++) {
      if (proven[path[k]]) got++;
    }
    if (path.length - got <= (n - num) / 2) {
      for (var m = 0; m < path.length; m++) mark(path[m]);
    } else {
      var inPath = {};
      for (var t = 0; t < path.length; t++) inPath[path[t]] = true;
      for (var e = 0; e < n; e++) {
        var ek = key(edges[e][0], edges[e][1]);
        if (!inPath[ek]) mark(ek);
      }
      if (path.length === 1) userEdge = path[0];
    }
  }

  var steps = answer.length;
  var best = set.optimal;
  if (userEdge === null) return {right: false, score: 0, marks: null, message: NOTFOUND};
  if (proven[userEdge] || num < n - 1) return {right: false, score: 0, marks: null, message: DEDUCTION};
  if (steps <= best) return {right: true, score: 1, marks: null, message: ""};
  if (steps === best + 1) return {right: true, score: 0.5, marks: null, message: steps + " steps — the best is " + best + "."};
  return {right: false, score: 0, marks: null, message: steps + " steps is too many to get points. The best is " + best + "."};
}

