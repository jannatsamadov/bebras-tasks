function grade(answer, step) {
  const NAMES = ["Bijou", "Calin", "Demon", "Fripon", "Mini", "Nino", "Perle", "Pirate", "Tigris", "Yuki"];
  const PETALS = [
    ["Yuki", "Mini", "Calin", "Nino", "Bijou", "Pirate", "Demon", "Tigris", "Fripon", "Perle"],
    ["Tigris", "Bijou", "Perle", "Fripon", "Mini", "Yuki", "Nino", "Calin", "Pirate", "Demon"],
    ["Perle", "Demon", "Yuki", "Pirate", "Bijou", "Tigris", "Calin", "Mini", "Fripon", "Nino"]
  ];
  const N = 10;
  const LAST_PETAL = [null, 8, null];
  const FIRST_PETAL = [null, null, 2];
  if (!PETALS[step] || typeof answer !== "string" || NAMES.indexOf(answer) < 0) {
    return { right: false, marks: null, message: "Click a name to pick it." };
  }
  function survivor(alive, removed, phase, cur) {
    let petal;
    if (phase === 1) {
      let next = (cur + 1) % N;
      let n = 0;
      while (n < N && (next % 2 !== 0 || !alive[next])) {
        next = (next + 1) % N;
        n++;
      }
      if (n >= N) return survivor(alive, removed, phase + 1, cur);
      petal = next;
    } else if (phase === 2) {
      let prev = (N + cur - 1) % N;
      let n = 0;
      while (n < N && !alive[prev]) {
        prev = (N + prev - 1) % N;
        n++;
      }
      if (n >= N) return survivor(alive, removed, phase + 1, cur);
      petal = prev;
    } else if (phase === 3) {
      let prev = (N + cur - 1) % N;
      let n = 0;
      while (n < N && (!alive[prev] || prev % 2 === 0)) {
        prev = (N + prev - 1) % N;
        n++;
      }
      if (n >= N) return survivor(alive, removed, phase + 1, cur);
      petal = prev;
    } else {
      return survivor(alive, removed, 1, cur);
    }
    alive[petal] = false;
    removed++;
    if (removed < N - 1) return survivor(alive, removed, phase + 1, petal);
    for (let i = 0; i < N; i++) if (alive[i]) return i;
    return -1;
  }
  let sol;
  if (step === 0) {
    sol = 3;
  } else if (step === 1) {
    sol = (N + (LAST_PETAL[1] - 3)) % N;
  } else {
    const alive = PETALS[2].map(() => true);
    alive[FIRST_PETAL[2]] = false;
    sol = survivor(alive, 1, 1, FIRST_PETAL[2]);
  }
  if (answer === PETALS[step][sol]) return { right: true, marks: null, message: "" };
  return { right: false, marks: { name: answer }, message: "That is not the right answer." };
}

