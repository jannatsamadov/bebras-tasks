function grade(answer, step) {
  var VERSIONS = [
    { need: 1, queries: [
      { solutions: ['BLEU'] },
      { solutions: ['BLOC'] },
      { solutions: ['BREF'] }
    ] },
    { need: 2, queries: [
      { solutions: ['ROLE', 'ROBE', 'REVE', 'HELE'] },
      { solutions: ['POIL', 'FOIL'] },
      { solutions: ['ROND', 'REND'] }
    ] },
    { need: 3, queries: [
      { solutions: ['VONT', 'VENT', 'LENT'] },
      { solutions: ['DONT', 'DENT'] },
      { solutions: ['DONC'] }
    ] }
  ];
  var bad = { right: false, marks: null, message: 'Type words in the boxes above.' };
  var v = VERSIONS[step];
  if (!v || !Array.isArray(answer) || answer.length !== v.queries.length) return bad;
  var filled = false;
  var count = 0;
  var wrongRows = [];
  for (var i = 0; i < answer.length; i++) {
    var w = answer[i];
    if (typeof w !== 'string') return bad;
    if (w === '') continue;
    filled = true;
    var up = w.toUpperCase();
    if (v.queries[i].solutions.indexOf(up) >= 0) count++;
    else if (up.length === 4) wrongRows.push(i);
  }
  if (!filled) return bad;
  if (count >= v.need) return { right: true, score: 1, marks: null, message: '' };
  if (count > 0) {
    var left = v.need - count;
    return { right: true, score: 0.5, marks: null, message: 'You still have ' + left + (left > 1 ? ' words' : ' word') + ' to find.' };
  }
  return { right: false, marks: { rows: wrongRows }, message: "You haven't found any word." };
}

