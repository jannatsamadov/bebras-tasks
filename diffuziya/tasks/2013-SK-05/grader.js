function grade(answer, step) {
  const LV = [
    { shapes: 4, sol: [3, 2, 0, 2], map: [0, 1, 2, 3] },
    { shapes: 5, sol: [2, 4, 1, 3, 0], map: [1, 2, 3, 4, 0] },
    { shapes: 5, sol: [3, 2, 0, 2, 4], map: [2, 0, 4, 1, 3] }
  ];
  if (!Number.isInteger(step) || step < 0 || step > 2) return { right: false, marks: null, message: "Not a valid step." };
  const lv = LV[step];
  const bad = (message) => ({ right: false, marks: null, message: message });
  if (!Array.isArray(answer) || answer.length !== lv.sol.length) return bad("Fill every box with one bead.");
  for (let i = 0; i < answer.length; i++) {
    const x = answer[i];
    if (x !== null && !(Number.isInteger(x) && x >= 0 && x < lv.shapes)) return bad("Use only the beads from the top row.");
  }
  const slots = [];
  for (let i = 0; i < lv.sol.length; i++) {
    const out = answer[i] === null ? null : lv.map[answer[i]];
    if (out !== lv.sol[i]) slots.push(i);
  }
  if (slots.length) return { right: false, marks: { slots: slots }, message: "That is not the right answer." };
  return { right: true, marks: null, message: "" };
}

