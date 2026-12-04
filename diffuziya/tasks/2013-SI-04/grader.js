function grade(answer, step) {
  if (typeof answer !== 'string') {
    return { right: false, marks: null, message: 'Type one whole number, for example 12.' };
  }
  const s = answer.replace(/\s/g, '');
  if (!/^\d+$/.test(s)) {
    return { right: false, marks: null, message: 'Type one whole number, for example 12.' };
  }
  if (parseInt(s, 10) === 32) {
    return { right: true, score: 1, marks: null, message: '' };
  }
  return { right: false, marks: null, message: 'That is not the right length. Try again.' };
}

