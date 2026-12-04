function grade(answer, step) {
  var N = 8;
  var BEST = 32;
  var coords = [[0,0],[0,4],[0,5],[0,7],[1,3],[2,4],[2,6],[3,4],[3,7],[4,0],[4,1],[4,6],[5,0],[5,1],[5,7],[6,3],[7,0],[7,2],[7,3],[7,7]];
  var terms = coords.map(function (c) { return c[0] + N * (N - 1 - c[1]); });

  function fail(message) {
    return { right: false, score: 0, marks: null, message: message };
  }
  function isValidEdge(e) {
    return e < N * N ? (e + 1) % N !== 0 : e - N * N < N * (N - 1);
  }

  if (!Array.isArray(answer)) return fail("The answer is not a list of cables.");
  for (var i = 0; i < answer.length; i++) {
    var e = answer[i];
    if (typeof e !== 'number' || !Number.isInteger(e) || e < 0 || e >= 2 * N * N || !isValidEdge(e)) {
      return fail("The answer has a cable that is not on the grid.");
    }
  }

  var par = [];
  for (var k = 0; k < N * N; k++) par[k] = k;
  function repr(a) {
    while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; }
    return a;
  }
  for (var j = 0; j < answer.length; j++) {
    var ends = answer[j] < N * N
      ? [answer[j], answer[j] + 1]
      : [answer[j] - N * N, answer[j] - N * N + N];
    par[repr(ends[0])] = repr(ends[1]);
  }
  var root = repr(terms[0]);
  var connected = terms.every(function (t) { return repr(t) === root; });

  var used = answer.length;
  var score = 0;
  if (connected) {
    if (used === BEST) score = 1;
    else if (used <= BEST + 1) score = 30 / 40;
    else if (used <= BEST + 3) score = 20 / 40;
    else if (used <= BEST + 5) score = 10 / 40;
  }

  if (score === 0) {
    if (!connected) return fail("Not all the computers are connected yet.");
    return fail(used + " cables — the best is " + BEST + ".");
  }
  if (score === 1) return { right: true, score: 1, marks: null, message: "" };
  return { right: true, score: score, marks: null, message: used + " cables — the best is " + BEST + "." };
}

