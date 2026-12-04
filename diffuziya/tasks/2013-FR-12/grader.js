function grade(answer, step) {
  var LEVELS = [
    {
      n: 13,
      maxGuests: 7,
      edges: ['00-02', '00-04', '00-06', '01-02', '01-06', '01-07', '02-03', '02-08', '03-04', '03-09', '04-05', '04-10', '05-06', '05-11', '06-12', '07-08', '07-12', '08-09', '09-10', '10-11', '11-12']
    },
    {
      n: 13,
      maxGuests: 7,
      edges: ['00-02', '00-03', '00-05', '01-02', '01-03', '01-06', '02-05', '02-11', '03-04', '03-05', '03-09', '04-06', '04-07', '04-08', '05-09', '05-11', '06-08', '06-09', '06-10', '07-08', '07-09', '07-10', '07-12', '08-10', '08-12']
    },
    {
      n: 17,
      maxGuests: 8,
      edges: ['00-01', '00-10', '01-02', '01-09', '02-03', '02-07', '02-08', '03-04', '03-07', '03-08', '04-05', '05-06', '05-16', '06-07', '06-16', '07-08', '08-09', '08-16', '09-10', '10-11', '10-12', '10-16', '11-12', '12-13', '12-14', '12-16', '13-14', '14-15', '14-16', '15-16']
    }
  ];
  var MSG_CLICK = 'Click the circles to select guests.';
  var MSG_NEIGHBORS = 'Some guests know each other.';
  var MSG_NOT_ENOUGH = 'The number of guests is too small to organize the party.';
  var MSG_SUCCESS = 'Well done! You have the maximum number of guests possible.';

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }
  function bad(message) {
    return { right: false, score: 0, marks: null, message: message };
  }

  if (step !== 0 && step !== 1 && step !== 2) return bad(MSG_CLICK);
  if (!Array.isArray(answer) || answer.length === 0) return bad(MSG_CLICK);

  var level = LEVELS[step];
  var known = {};
  for (var k = 0; k < level.n; k++) {
    known[k < 10 ? '0' + k : '' + k] = true;
  }
  var seen = {};
  for (var i = 0; i < answer.length; i++) {
    var id = answer[i];
    if (typeof id !== 'string' || !hasOwn(known, id) || hasOwn(seen, id)) return bad(MSG_CLICK);
    seen[id] = true;
  }

  var edgeSet = {};
  for (var e = 0; e < level.edges.length; e++) {
    edgeSet[level.edges[e]] = true;
  }
  var conflictEdges = [];
  var conflictVertices = [];
  for (var p = 0; p < answer.length; p++) {
    for (var q = p + 1; q < answer.length; q++) {
      var a = answer[p];
      var b = answer[q];
      var key = a < b ? a + '-' + b : b + '-' + a;
      if (hasOwn(edgeSet, key)) {
        conflictEdges.push(key);
        if (conflictVertices.indexOf(a) < 0) conflictVertices.push(a);
        if (conflictVertices.indexOf(b) < 0) conflictVertices.push(b);
      }
    }
  }
  if (conflictEdges.length > 0) {
    return {
      right: false,
      score: 0,
      marks: { edges: conflictEdges, vertices: conflictVertices },
      message: MSG_NEIGHBORS
    };
  }

  var count = answer.length;
  if (count < level.maxGuests - 1) return bad(MSG_NOT_ENOUGH);
  if (count === level.maxGuests - 1) {
    return {
      right: true,
      score: 0.5,
      marks: null,
      message: 'You have ' + count + ' guests, but it is possible to have more.'
    };
  }
  return { right: true, score: 1, marks: null, message: MSG_SUCCESS };
}

