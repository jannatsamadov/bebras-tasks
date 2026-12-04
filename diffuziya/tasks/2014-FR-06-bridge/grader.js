function grade(answer, step) {
  const DATA = [
    { max: 6, w: [5, 4, 1, 2] },
    { max: 10, w: [3, 6, 7, 4, 9, 2, 1, 8] },
    { max: 14, w: [2, 6, 12, 1, 9, 11, 5, 3, 13, 8, 4, 10] }
  ];
  const malformed = { right: false, score: 0, marks: null, message: 'Put every ball in the row once.' };
  if (!Number.isInteger(step) || !DATA[step]) {
    return { right: false, score: 0, marks: null, message: 'There is no such version.' };
  }
  const d = DATA[step];
  const n = d.w.length;
  if (!Array.isArray(answer) || answer.length !== n) return malformed;
  const seen = [];
  for (let i = 0; i < n; i++) {
    const b = answer[i];
    if (!Number.isInteger(b) || b < 0 || b >= n || seen[b]) return malformed;
    seen[b] = true;
  }
  for (let i = n - 2; i >= 0; i--) {
    if (d.w[answer[i]] + d.w[answer[i + 1]] > d.max) {
      return { right: false, score: 0, marks: { pair: [i, i + 1] }, message: 'The bridge collapsed!' };
    }
  }
  return { right: true, score: 1, marks: null, message: '' };
}

