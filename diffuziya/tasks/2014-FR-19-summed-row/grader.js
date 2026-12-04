function grade(answer, step) {
  const SOLUTIONS = [
    [0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0],
    [0, 0, 1, 0, 1, 0, 0, 0, 0, 0, -1, 1, 0, 0, 0, 0, -1, 0]
  ];
  const cells = 18;
  const notForm = { right: false, marks: null, message: 'The answer is not in the right form.' };
  if (step !== 0 && step !== 1) return notForm;
  if (!Array.isArray(answer) || answer.length !== cells) return notForm;
  for (let i = 0; i < cells; i++) {
    const v = answer[i];
    if (v !== 0 && v !== 1 && v !== -1) return notForm;
  }
  const target = SOLUTIONS[step];
  const count = (list, v) => list.filter((x) => x === v).length;
  const wrongCells = [];
  for (let i = 0; i < cells; i++) {
    if (answer[i] !== 0 && answer[i] !== target[i]) wrongCells.push(i);
  }
  const wrong = (message) => ({ right: false, marks: { cells: wrongCells }, message: message });
  if (count(answer, -1) !== count(target, -1)) {
    return wrong('You must place exactly ' + count(target, -1) + ' small beavers.');
  }
  if (count(answer, 1) !== count(target, 1)) {
    return wrong('You must place exactly ' + count(target, 1) + ' big beavers.');
  }
  if (!answer.every((v, i) => v === target[i])) {
    return wrong('The beavers are not in the right place. Try again.');
  }
  return { right: true, score: 1, marks: null, message: '' };
}

