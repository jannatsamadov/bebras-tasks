function grade(answer, step) {
  const levels = ['easy','medium','hard'];
  const level = levels[step];
  const data = {
    easy: {
      vertices: ['00','01','02','03','04','05','06','07','08','09'],
      edges: [['00','01'],['01','02'],['00','03'],['00','04'],['03','04'],['04','05'],['00','06'],['00','07'],['00','08'],['07','08'],['08','09']],
      critical: [['00','01'],['01','02'],['04','05'],['00','06'],['08','09']],
      minEdges: 2
    },
    medium: {
      vertices: ['00','v_1','v_2','v_3','v_4','v_5','v_6','v_7','v_8','v_9','v_10','v_11','v_12','v_13','v_14','v_15','v_16'],
      edges: [['00','v_3'],['v_3','v_4'],['v_4','v_5'],['v_5','v_3'],['v_6','v_3'],['v_1','00'],['v_1','v_2'],['00','v_10'],['v_10','v_9'],['v_7','v_9'],['v_7','00'],['v_8','v_11'],['v_11','v_12'],['v_13','v_11'],['v_14','v_13'],['v_15','v_13'],['v_16','v_11'],['v_8','v_7']],
      critical: [['00','v_3'],['v_6','v_3'],['v_1','00'],['v_1','v_2'],['v_8','v_11'],['v_11','v_12'],['v_13','v_11'],['v_14','v_13'],['v_15','v_13'],['v_16','v_11'],['v_8','v_7']],
      minEdges: 3
    },
    hard: {
      vertices: ['00','01','02','03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','18','19','20'],
      edges: [['00','20'],['00','02'],['02','03'],['03','04'],['02','04'],['20','01'],['06','01'],['01','05'],['05','09'],['09','08'],['08','07'],['07','05'],['06','10'],['11','10'],['12','10'],['11','12'],['13','19'],['18','19'],['18','17'],['17','15'],['17','14'],['13','16'],['13','18'],['19','00'],['20','06']],
      critical: [['00','20'],['00','02'],['01','05'],['06','10'],['18','17'],['17','15'],['17','14'],['19','00']],
      minEdges: 3
    }
  };
  const d = data[level];
  if (!answer || !Array.isArray(answer)) return {right:false,marks:null,message:'Invalid answer.'};
  const pairs = [];
  for (const p of answer) {
    if (!Array.isArray(p) || p.length !== 2 || typeof p[0] !== 'string' || typeof p[1] !== 'string') return {right:false,marks:null,message:'Invalid answer format.'};
    const a = p[0], b = p[1];
    if (!d.vertices.includes(a) || !d.vertices.includes(b)) return {right:false,marks:null,message:'Unknown vertex.'};
    if (a === b) return {right:false,marks:null,message:'Cannot connect a flower to itself.'};
    const key = [a,b].sort().join('|');
    if (pairs.includes(key)) return {right:false,marks:null,message:'Duplicate pipe.'};
    pairs.push(key);
  }
  const existingKeys = d.edges.map(e => [e[0],e[1]].sort().join('|'));
  for (const k of pairs) {
    if (existingKeys.includes(k)) return {right:false,marks:null,message:'There is already a pipe there.'};
  }
  if (pairs.length < d.minEdges) return {right:false,marks:null,message:'Add at least '+d.minEdges+' pipes.'};
  const adj = {};
  for (const v of d.vertices) adj[v] = [];
  for (const e of d.edges) { adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); }
  for (const p of answer) { adj[p[0]].push(p[1]); adj[p[1]].push(p[0]); }
  function bfs(src, skipA, skipB) {
    const visited = new Set([src]);
    const q = [src];
    while (q.length) {
      const u = q.shift();
      for (const v of adj[u]) {
        if ((u===skipA&&v===skipB)||(u===skipB&&v===skipA)) continue;
        if (!visited.has(v)) { visited.add(v); q.push(v); }
      }
    }
    return visited;
  }
  const badEdges = [];
  let badVertex = null;
  for (const ce of d.critical) {
    const reached = bfs('00', ce[0], ce[1]);
    if (reached.size < d.vertices.length) {
      badEdges.push(ce);
      for (const v of d.vertices) { if (!reached.has(v)) { badVertex = v; break; } }
      break;
    }
  }
  if (badEdges.length > 0) {
    const marks = {edges: badEdges, vertex: badVertex};
    return {right:false,marks:marks,message:'A flower highlighted in red does not receive any water when a pipe breaks.'};
  }
  return {right:true,score:1,marks:null,message:''};
}
