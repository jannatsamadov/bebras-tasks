function grade(answer, step) {
  var solutions = [6, 3, 0];
  var solution = solutions[step];
  if (solution === undefined) {
    return { right: false, score: 0, marks: null, message: "There is no such version." };
  }
  if (typeof answer !== "number" || answer % 1 !== 0 || answer < 0 || answer > 12) {
    return { right: false, score: 0, marks: null, message: "You must choose a name." };
  }
  if (answer === solution) {
    return { right: true, score: 1, marks: null, message: "" };
  }
  return { right: false, score: 0, marks: { choice: answer }, message: "That is not the right answer." };
}

