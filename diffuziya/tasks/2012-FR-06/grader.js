function grade(answer, step) {
  var OFFERS = {
    i1: ['paper clip', 'ball'],
    i2: ['paper clip', 'basket'],
    i3: ['ball', 'boat'],
    i4: ['boat', 'robot'],
    i5: ['ball', 'bike'],
    i6: ['basket', 'boat'],
    i7: ['basket', 'sofa'],
    i8: ['sofa', 'ball'],
    i9: ['bike', 'ball'],
    i10: ['sofa', 'rug'],
    i11: ['rug', 'robot'],
    i12: ['paint', 'rug'],
    i13: ['bike', 'robot'],
    i14: ['rug', 'house']
  };
  if (!Array.isArray(answer) || answer.length === 0) {
    return { right: false, marks: null, message: 'Add at least one exchange.' };
  }
  for (var k = 0; k < answer.length; k++) {
    if (typeof answer[k] !== 'string' || !Object.prototype.hasOwnProperty.call(OFFERS, answer[k])) {
      return { right: false, marks: null, message: 'Unknown ad.' };
    }
  }
  var held = 'paper clip';
  for (var n = 0; n < answer.length; n++) {
    var offer = OFFERS[answer[n]];
    if (held === 'house') {
      return { right: false, marks: { items: [n] }, message: 'Beaver already has his house.' };
    }
    if (offer[0] !== held) {
      return { right: false, marks: { items: [n] }, message: 'Beaver has a ' + held + ', but this exchange takes a ' + offer[0] + '.' };
    }
    held = offer[1];
  }
  if (held !== 'house') {
    return { right: false, marks: { items: [answer.length - 1] }, message: 'Beaver ends with a ' + held + ', not a house.' };
  }
  return { right: true, score: 1, marks: null, message: '' };
}

