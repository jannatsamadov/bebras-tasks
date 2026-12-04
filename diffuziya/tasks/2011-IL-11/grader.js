function grade(answer, step) {
  if (typeof answer !== 'string' || !/^[+x]*$/.test(answer)) {
    return { right: false, marks: null, message: 'Only +1 and x2 clicks are allowed.' };
  }
  var value = 0;
  for (var i = 0; i < answer.length; i++) {
    value = answer[i] === '+' ? value + 1 : value * 2;
    if (value > 51) return { right: false, marks: { over: i }, message: 'You went past 51. Try again!' };
  }
  if (value !== 51) return { right: false, marks: { value: true }, message: 'The number is ' + value + ', not 51.' };
  // "the closer you get to the best solution, the more points you gain" (the original keeps no numbers: 9 clicks / yours)
  if (answer.length > 9) return { right: true, score: Math.round((900 / answer.length)) / 100, marks: null, message: answer.length + ' clicks — the best is 9.' };
  return { right: true, score: 1, marks: null, message: '' };
}

