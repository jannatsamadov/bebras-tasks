function grade(answer, step) {
  const NAN_MSG = 'The answer must be a positive whole number.';
  const LEVELS = [
    {
      house: 'v_1',
      rings: ['v_0', 'v_4'],
      volcanoes: ['v_3'],
      edges: [['v_0', 'v_1'], ['v_0', 'v_2'], ['v_1', 'v_3'], ['v_3', 'v_4'], ['v_4', 'v_2'], ['v_1', 'v_2']]
    },
    {
      house: 'v_9',
      rings: ['v_1', 'v_3', 'v_5'],
      volcanoes: ['v_7', 'v_10'],
      edges: [['v_0', 'v_3'], ['v_3', 'v_10'], ['v_10', 'v_2'], ['v_2', 'v_6'], ['v_6', 'v_5'], ['v_5', 'v_7'], ['v_7', 'v_4'], ['v_4', 'v_1'], ['v_9', 'v_4'], ['v_0', 'v_9'], ['v_9', 'v_8'], ['v_8', 'v_6'], ['v_0', 'v_1']]
    },
    {
      house: 'v_4',
      rings: ['v_0', 'v_7', 'v_10'],
      volcanoes: ['v_9', 'v_13'],
      edges: [['v_0', 'v_1'], ['v_0', 'v_2'], ['v_3', 'v_4'], ['v_4', 'v_2'], ['v_1', 'v_2'], ['v_3', 'v_5'], ['v_3', 'v_6'], ['v_5', 'v_7'], ['v_6', 'v_7'], ['v_1', 'v_5'], ['v_2', 'v_11'], ['v_8', 'v_9'], ['v_8', 'v_10'], ['v_10', 'v_9'], ['v_8', 'v_6'], ['v_11', 'v_13'], ['v_12', 'v_11'], ['v_0', 'v_12'], ['v_12', 'v_13'], ['v_11', 'v_10']]
    }
  ];

  function permutations(arr) {
    if (arr.length <= 1) return [arr.slice()];
    const out = [];
    arr.forEach((x, i) => {
      const rest = arr.slice(0, i).concat(arr.slice(i + 1));
      for (const p of permutations(rest)) out.push([x].concat(p));
    });
    return out;
  }

  function minDays(L) {
    const adj = {};
    for (const [a, b] of L.edges) {
      (adj[a] = adj[a] || []).push(b);
      (adj[b] = adj[b] || []).push(a);
    }
    const bfs = (src) => {
      const dist = { [src]: 0 };
      const queue = [src];
      for (let i = 0; i < queue.length; i++) {
        const u = queue[i];
        for (const w of adj[u]) {
          if (!(w in dist)) {
            dist[w] = dist[u] + 1;
            queue.push(w);
          }
        }
      }
      return dist;
    };
    const fromHouse = bfs(L.house);
    const fromRing = {};
    for (const r of L.rings) fromRing[r] = bfs(r);
    const fromVolcano = {};
    for (const v of L.volcanoes) fromVolcano[v] = bfs(v);
    let best = Infinity;
    for (const order of permutations(L.rings)) {
      let d = fromHouse[order[0]];
      for (let i = 1; i < order.length; i++) d += fromRing[order[i - 1]][order[i]];
      const last = order[order.length - 1];
      for (const v of L.volcanoes) {
        const total = d + fromRing[last][v] + fromVolcano[v][L.house];
        if (total < best) best = total;
      }
    }
    return best;
  }

  const L = [0, 1, 2].includes(step) ? LEVELS[step] : null;
  if (!L) return { right: false, score: 0, marks: null, message: NAN_MSG };
  if (typeof answer !== 'number' || !Number.isInteger(answer) || answer < 0) {
    return { right: false, score: 0, marks: null, message: NAN_MSG };
  }
  if (answer !== minDays(L)) {
    return { right: false, score: 0, marks: { input: true }, message: 'That is not the right answer.' };
  }
  return { right: true, score: 1, marks: null, message: '' };
}

