function grade(answer, step) {
  if (typeof answer !== 'string') return { right: false, marks: null, message: 'Type a whole number, in digits.' };
  const s = answer.replace(/\s/g, '');
  if (!/^\+?\d+$/.test(s)) return { right: false, marks: null, message: 'Type a whole number, in digits.' };
  if (parseInt(s, 10) === 3) return { right: true, score: 1, marks: null, message: '' };
  return { right: false, marks: null, message: 'That is not the minimum number of clicks.' };
}

