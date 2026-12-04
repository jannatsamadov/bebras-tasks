function grade(answer, step) {
  const CAP = 20;
  const ids = ['f0w', 'f0p', 'f1w', 'f1p', 'u0', 'u1'];
  const fail = (message, marks) => ({ right: false, score: 0, marks: marks || null, message: message });
  if (!Array.isArray(answer) || answer.length !== 6) return fail('The answer is not well formed.');
  const a = [];
  for (let i = 0; i < 6; i++) {
    const x = answer[i];
    if (typeof x !== 'string' && typeof x !== 'number') return fail('The answer is not well formed.');
    a.push(String(x));
  }
  const whole = s => /^\d+$/.test(s);
  const pos = s => whole(s) && parseInt(s, 10) > 0;

  if (!(pos(a[0]) && pos(a[1]) && pos(a[2]) && pos(a[3]))) {
    const bad = [];
    for (let i = 0; i < 4; i++) if (!pos(a[i])) bad.push(ids[i]);
    return fail('Enter whole numbers for the weight and the price of the bricks and the logs.', { ids: bad });
  }
  const w0 = parseInt(a[0], 10), p0 = parseInt(a[1], 10);
  const w1 = parseInt(a[2], 10), p1 = parseInt(a[3], 10);
  const rate0 = p0 / w0, rate1 = p1 / w1;
  if (rate0 < rate1) {
    return fail('Warning, the price per kilo of the bricks must be higher than that of the logs.', { ids: ['f0r', 'f1r'] });
  }

  const b0 = Math.floor(CAP / w0), b0w = b0 * w0, b0p = b0 * p0;
  const b1 = Math.floor((CAP - b0w) / w1), b1w = b1 * w1, b1p = b1 * p1;
  const bp = b0p + b1p;

  if (!(whole(a[4]) && whole(a[5]))) {
    const bad = [];
    if (!whole(a[4])) bad.push('u0');
    if (!whole(a[5])) bad.push('u1');
    return fail('Enter a whole number of bricks and logs to take.', { ids: bad });
  }
  const n0 = parseInt(a[4], 10), n1 = parseInt(a[5], 10);
  const uw = n0 * w0 + n1 * w1;
  const up = n0 * p0 + n1 * p1;
  if (uw > CAP) return fail('Warning: your backpack exceeds 20 kg!', { ids: ['uw'] });
  if (up < bp) return fail("Your strategy is worse than Castor's.", { ids: ['up', 'bp'] });
  if (up === bp) return fail("Your strategy is not strictly better than Castor's. Try again.", { ids: ['up', 'bp'] });
  return { right: true, score: 1, marks: null, message: '' };
}

