function grade(answer, step) {
  var graphs = [
    [[1],[0,2,7],[1,3],[2,4],[3,5,6],[4],[4],[1]],
    [[1,2,3],[0,4],[0,5,6],[0,7],[1,8,9],[2,10],[2],[3],[4],[4],[5]],
    [[1,8],[0,5,7,9],[3,6,8,9],[2,4],[3,7,11],[0,1,8],[2,7,10,14],[1,4,6],[0,1,2,5],[1,2,12,13],[6,12,14],[4,13],[9,10,14],[9,11],[6,12]]
  ];
  if (!Array.isArray(answer)) return {right:false, marks:null, message:'Answer must be a list of beaver names.'};
  var adj = graphs[step];
  var n = adj.length;
  var dist = new Array(n).fill(-1);
  dist[0] = 0;
  var q = [0];
  while(q.length > 0) {
    var u = q.shift();
    for(var i=0;i<adj[u].length;i++) {
      var v = adj[u][i];
      if(dist[v]===-1){dist[v]=dist[u]+1;q.push(v);}
    }
  }
  var maxD = 0;
  for(var i=0;i<n;i++) if(dist[i]>maxD) maxD=dist[i];
  var sol = [];
  for(var i=0;i<n;i++) if(dist[i]===maxD) sol.push('v_'+i);
  var ans = [];
  for(var i=0;i<answer.length;i++) {
    if(typeof answer[i]==='string') ans.push(answer[i]);
  }
  ans.sort();
  sol.sort();
  if(ans.length===0) return {right:false, marks:[], message:'Place the last beavers in the blue area.'};
  var wrong = [];
  for(var i=0;i<ans.length;i++) {
    if(sol.indexOf(ans[i])===-1) wrong.push(ans[i]);
  }
  var missing = [];
  for(var i=0;i<sol.length;i++) {
    if(ans.indexOf(sol[i])===-1) missing.push(sol[i]);
  }
  if(wrong.length===0 && missing.length===0) return {right:true, marks:null, message:''};
  var marks = wrong;
  var msg = '';
  if(wrong.length>0 && missing.length>0) msg = 'Some beavers in the blue area are wrong, and some are missing.';
  else if(wrong.length>0) msg = 'Not all beavers in the blue area are the last ones.';
  else msg = 'You missed some beavers that are the last to learn the idea.';
  return {right:false, marks:marks, message:msg};
}
