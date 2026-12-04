function grade(answer, step) {
  var versions = [
    { nbRound: 0, nbSquare: 40, threshold: 20, step: 10 },
    { nbRound: 2, nbSquare: 80, threshold: 5, step: 1 },
    { nbRound: 10, nbSquare: 30, threshold: 17, step: 3 }
  ];
  var v = versions[step];
  if (!v) return { right: false, marks: null, message: "" };
  var n = null;
  if (typeof answer === "number") n = answer;
  else if (typeof answer === "string" && /^\d+$/.test(answer)) n = Number(answer);
  if (n === null || !isFinite(n) || n < 0 || n % 1 !== 0) {
    return { right: false, marks: null, message: "The answer must be a positive whole number." };
  }
  var square = v.nbSquare;
  var round = v.nbRound;
  while (square > v.threshold) {
    square -= v.step;
    round += v.step;
  }
  if (n !== round) {
    return { right: false, marks: { value: n }, message: "That is not the right answer." };
  }
  return { right: true, marks: null, message: "" };
}

