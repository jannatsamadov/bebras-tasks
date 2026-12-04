function grade(answer, step) {
  const levels = ['easy','medium','hard'];
  const data = {
    easy: {vertices:['v_0','v_1','v_2','v_3','v_12','v_13'],root:'v_0',numbers:{'v_2':2,'v_3':3,'v_12':5}},
    medium: {vertices:['v_0','v_1','v_2','v_3','v_4','v_5','v_6','v_7','v_8'],root:'v_0',numbers:{'v_3':2,'v_4':6,'v_7':6,'v_8':4}},
    hard: {vertices:['v_0','v_1','v_2','v_3','v_4','v_5','v_6','v_7','v_8','v_9','v_10','v_11','v_12'],root:'v_0',numbers:{'v_4':2,'v_5':2,'v_6':2,'v_10':5,'v_11':8,'v_12':10}}
  };
  const d = data[levels[step]];
  if (!Array.isArray(answer)) return {right:false,marks:null,message:'Invalid answer.'};
  const seen = new Set();
  for (const e of answer) {
    if (typeof e !== 'string') return {right:false,marks:null,message:'Invalid answer.'};
    const p = e.split(',');
    if (p.length !== 2 || !d.vertices.includes(p[0]) || !d.vertices.includes(p[1])) return {right:false,marks:null,message:'Invalid edge.'};
    if (p[0] === p[1]) return {right:false,marks:null,message:'Invalid edge.'};
    if (seen.has(e)) return {right:false,marks:null,message:'Duplicate road.'};
    seen.add(e);
  }
  const adj = {};
  for (const v of d.vertices) adj[v] = [];
  for (const e of answer) {
    const [a,b] = e.split(',');
    adj[a].push(b);
    adj[b].push(a);
  }
  const dist = {};
  const parent = {};
  for (const v of d.vertices) dist[v] = Infinity;
  dist[d.root] = 0;
  const q = [d.root];
  let head = 0;
  while (head < q.length) {
    const u = q[head++];
    for (const w of adj[u]) {
      if (dist[w] === Infinity) {
        dist[w] = dist[u] + 1;
        parent[w] = u;
        q.push(w);
      }
    }
  }
  const sorted = d.vertices.slice().sort((a,b) => {
    if (dist[a] !== dist[b]) return dist[a] - dist[b];
    const na = d.numbers[a], nb = d.numbers[b];
    if (na !== undefined && nb !== undefined) return na - nb;
    if (na !== undefined) return -1;
    if (nb !== undefined) return 1;
    return a < b ? -1 : a > b ? 1 : 0;
  });
  for (const v of sorted) {
    if (v === d.root || d.numbers[v] === undefined) continue;
    if (dist[v] === Infinity) {
      return {right:false, marks:{vertex:v,edges:[],type:'unconnected'}, message:'The tree surrounded in red is not connected to the flag. Add roads.'};
    }
    if (dist[v] !== d.numbers[v]) {
      const pathEdges = [];
      let cur = v;
      while (cur !== d.root) {
        const p = parent[cur];
        const e1 = p+','+cur, e2 = cur+','+p;
        const found = answer.find(x => x === e1 || x === e2);
        if (found) pathEdges.push(found);
        cur = p;
      }
      return {right:false, marks:{vertex:v,edges:pathEdges,type:'distance'}, message:'The number in the tree surrounded by red is different from the number of red roads starting from the flag.'};
    }
  }
  return {right:true, marks:null, message:''};
}
