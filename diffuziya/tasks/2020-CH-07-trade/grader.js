function grade(answer, step) {
  var LV = [
    { first: 1, target: 7, beavers: [[1, 3], [3, 5], [5, 0], [0, 4], [4, 7]] },
    { first: 1, target: 6, beavers: [[1, 3], [2, 5], [3, 0], [7, 4], [1, 5], [4, 2], [7, 5], [1, 0], [1, 4], [4, 7], [1, 0], [1, 2], [7, 6], [7, 2], [4, 3], [0, 3]] },
    { first: -1, target: 6, beavers: [[4, 5], [1, 5], [3, 1], [0, 3], [7, 6], [1, 0], [3, 2], [0, 4], [7, 4], [1, 7], [2, 1], [2, 4], [7, 0], [2, 0], [5, 2], [3, 5]] }
  ];
  var ITEMS = ['cake', 'carrot', 'coin', 'fish', 'icecream', 'leaf', 'apple', 'gem'];
  var MSG = {
    success: 'Congratulations, you succeeded !',
    empty: 'You must drag beavers in the grey area.',
    emptyTeam: 'Your team is empty.',
    tooMany: 'It is possible to create a valid team with less beavers.',
    incomplete: 'Your answer is not complete.',
    change: 'Change your team.',
    exchange: function (expected, held) {
      return 'The next beaver is expecting ' + art(expected) + ' but you currently hold ' + art(held) + '.';
    },
    lost: function (target) {
      return "The sequence has ended and you don't have " + art(target) + '.';
    }
  };

  function art(i) {
    var n = ITEMS[i];
    return (/^[aeiouy]/i.test(n) ? 'an ' : 'a ') + n;
  }
  function fail(message, marks) {
    return { right: false, score: 0, marks: marks || null, message: message };
  }
  function isInt(x, lo, hi) {
    return typeof x === 'number' && x % 1 === 0 && x >= lo && x <= hi;
  }
  function ints(a, lo, hi, max) {
    if (!Array.isArray(a) || a.length > max) return false;
    var seen = {};
    for (var i = 0; i < a.length; i++) {
      if (!isInt(a[i], lo, hi) || seen[a[i]]) return false;
      seen[a[i]] = true;
    }
    return true;
  }
  function trade(B, target, seq, item, hard) {
    if (seq.length === 0) return { ok: false, marks: null, message: MSG.empty };
    var cur = item;
    for (var i = 0; i < seq.length; i++) {
      var bv = B[seq[i]];
      if (bv[0] !== cur) return { ok: false, marks: { seq: i }, message: MSG.exchange(bv[0], cur) };
      cur = bv[1];
      if (cur === target) return { ok: true };
    }
    return { ok: false, marks: { seq: seq.length }, message: MSG.lost(target) + (hard ? ' ' + MSG.change : '') };
  }
  function findSeq(B, target, item, team) {
    for (var i = 0; i < team.length; i++) {
      var bv = B[team[i]];
      if (bv[0] === item) {
        if (bv[1] === target) return true;
        var rest = team.slice();
        rest.splice(i, 1);
        if (findSeq(B, target, bv[1], rest)) return true;
      }
    }
    return false;
  }
  function teamFault(B, target, team) {
    for (var it = 0; it < ITEMS.length; it++) {
      if (it !== target && !findSeq(B, target, it, team)) return it;
    }
    return -1;
  }

  var lv = LV[step];
  if (!lv) return fail(MSG.incomplete);
  var B = lv.beavers;
  var target = lv.target;

  if (step < 2) {
    if (!ints(answer, 0, B.length - 1, 7)) return fail(MSG.incomplete);
    var r = trade(B, target, answer, lv.first, false);
    if (!r.ok) return fail(r.message, r.marks);
    return { right: true, score: 1, marks: null, message: MSG.success };
  }

  if (!answer || typeof answer !== 'object' || Array.isArray(answer)) return fail(MSG.incomplete);
  if (!ints(answer.team, 0, B.length - 1, 12) || !ints(answer.seq, 0, B.length - 1, 7) || !isInt(answer.item, 0, 7)) {
    return fail(MSG.incomplete);
  }
  for (var k = 0; k < answer.seq.length; k++) {
    if (answer.team.indexOf(answer.seq[k]) < 0) return fail(MSG.incomplete);
  }
  if (answer.team.length === 0) return fail(MSG.emptyTeam);

  var fault = teamFault(B, target, answer.team);
  var r2 = trade(B, target, answer.seq, fault >= 0 ? fault : answer.item, true);
  if (!r2.ok || fault >= 0) return fail(r2.message || MSG.lost(target) + ' ' + MSG.change, r2.marks);

  var size = answer.team.length;
  var score = size === 7 ? 1 : size === 8 ? 0.5 : 0.25;
  return { right: true, score: score, marks: null, message: score === 1 ? MSG.success : MSG.tooMany };
}

