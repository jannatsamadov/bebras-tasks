function grade(answer, step) {
  const LEVELS = [
    { base: 10, nDigits: 5, nUnit: 9, nFive: 0, target: 54029 },
    { base: 10, nDigits: 7, nUnit: 5, nFive: 2, target: 1859071 },
    { base: 16, nDigits: 7, nUnit: 5, nFive: 2, target: 185907134 }
  ];
  const L = Number.isInteger(step) ? LEVELS[step] : undefined;
  const notValid = { right: false, score: 0, marks: null, message: 'The abacus is not a valid answer.' };
  if (!L) return { right: false, score: 0, marks: null, message: 'This version does not exist.' };
  if (!Array.isArray(answer) || answer.length !== L.nDigits) return notValid;
  let value = 0;
  for (let i = 0; i < L.nDigits; i++) {
    const column = answer[i];
    if (!Array.isArray(column) || column.length !== 2) return notValid;
    const units = column[0];
    const fives = column[1];
    if (!Number.isInteger(units) || units < 0 || units > L.nUnit) return notValid;
    if (!Number.isInteger(fives) || fives < 0 || fives > L.nFive) return notValid;
    value += (units + 5 * fives) * Math.pow(L.base, L.nDigits - 1 - i);
  }
  if (value === L.target) return { right: true, score: 1, marks: null, message: '' };
  return { right: false, score: 0, marks: { value: true }, message: 'The abacus does not show the requested value.' };
}

