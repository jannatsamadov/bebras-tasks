function grade(answer, step) {
  if (typeof answer !== 'string') return { right: false, marks: null, message: 'Type one whole number.' };
  const text = answer.replace(/\s/g, '');
  if (!/^\d+$/.test(text)) return { right: false, marks: null, message: 'Type one whole number.' };
  if (parseInt(text, 10) === 6) return { right: true, score: 1, marks: null, message: '' };
  return { right: false, marks: null, message: 'That is not the right number.' };
}

