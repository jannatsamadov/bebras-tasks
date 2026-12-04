function grade(answer, step) {
  var TARGET = [
    [0,0,0,0,1,0,1,0,0,0,0,0],
    [0,0,0,1,1,0,1,1,0,0,0,0],
    [0,0,1,1,1,1,1,1,1,0,0,0],
    [0,0,0,1,0,1,1,0,1,1,0,0],
    [0,0,1,1,0,2,1,1,1,1,1,0],
    [0,0,0,1,1,1,0,1,1,0,0,0],
    [0,0,1,1,1,0,1,1,1,0,0,0],
    [0,0,0,1,1,1,0,1,0,0,0,0]
  ];
  if (typeof answer !== 'string' || !/^[0-5]{96}$/.test(answer)) {
    return {right: false, marks: null, message: 'Your answer is not in the right form.'};
  }
  var tooMany = [];
  var tooFew = 0;
  for (var row = 0; row < 8; row++) {
    for (var col = 0; col < 12; col++) {
      if (TARGET[row][col] === 2) continue;
      var coloured = answer.charAt(row * 12 + col) !== '0';
      if (coloured && TARGET[row][col] === 0) {
        tooMany.push([row, col]);
      } else if (!coloured && TARGET[row][col] === 1) {
        tooFew++;
      }
    }
  }
  var errors = tooMany.length + tooFew;
  if (errors === 0) {
    return {right: true, score: 1, marks: null, message: ''};
  }
  // the original: score = max(minScore, maxScore - errors), the France-ioi platform's maxScore 40 and minScore 0
  // (fullFeedback); 40 is also the number of squares to colour, so an empty grid scores 0
  if (errors < 40) {
    return {right: true, score: (40 - errors) / 40, marks: null,
      message: 'Mistakes: ' + errors + ' (' + tooMany.length + ' too many, ' + tooFew + ' too few). Each mistake costs 1 point.'};
  }
  return {
    right: false,
    marks: {cells: tooMany},
    message: 'Mistakes: ' + errors + ' (' + tooMany.length + ' too many, ' + tooFew + ' too few). Each mistake costs 1 point.'
  };
}

