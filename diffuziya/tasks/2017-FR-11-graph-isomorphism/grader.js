function grade(answer, step) {
  var levels = ['easy','medium','hard'];
  var level = levels[step];
  if (!level) return {right:false, marks:null, message:'Invalid step.'};
  if (!answer || typeof answer !== 'object' || Array.isArray(answer)) return {right:false, marks:null, message:'Each blue circle must be placed on a dotted placeholder.'};
  var data = {
    easy: {
      uv:['v_0','v_1','v_2','v_3','v_4'],
      tv:['v_0','v_1','v_2','v_3','v_5'],
      tp:[[192,256],[64,224],[160,64],[288,96],[295,209.875]],
      ue:[['v_0','v_1'],['v_1','v_2'],['v_0','v_2'],['v_2','v_3'],['v_3','v_4']],
      te:[['v_0','v_1'],['v_1','v_2'],['v_0','v_2'],['v_2','v_3'],['v_3','v_5']]
    },
    medium: {
      uv:['v_0','v_1','v_2','v_4','v_5','v_3','v_6','v_7','v_8'],
      tv:['v_0','v_1','v_2','v_4','v_5','v_3','v_6','v_7','v_8'],
      tp:[[256,240],[160,192],[208,96],[64,192],[64,288],[304,144],[288,80],[112,128],[160,288]],
      ue:[['v_0','v_1'],['v_1','v_2'],['v_1','v_4'],['v_4','v_5'],['v_0','v_2'],['v_0','v_3'],['v_1','v_7'],['v_1','v_8'],['v_8','v_5'],['v_7','v_4'],['v_2','v_6'],['v_2','v_3']],
      te:[['v_0','v_1'],['v_1','v_2'],['v_1','v_4'],['v_4','v_5'],['v_0','v_2'],['v_0','v_3'],['v_1','v_7'],['v_1','v_8'],['v_8','v_5'],['v_7','v_4'],['v_2','v_6'],['v_2','v_3']]
    },
    hard: {
      uv:['v_0','v_1','v_4','v_5','v_6','v_7','v_9','v_10','v_11','v_13','v_14','v_15'],
      tv:['v_0','v_1','v_4','v_5','v_6','v_7','v_9','v_10','v_11','v_13','v_14','v_15'],
      tp:[[38,188],[182,204],[150,284],[214,284],[310,316],[326.33,185.36],[54,316],[38,444],[150,348],[214,348],[326,444],[182,428]],
      ue:[['v_7','v_6'],['v_7','v_5'],['v_0','v_1'],['v_0','v_4'],['v_4','v_11'],['v_11','v_10'],['v_9','v_10'],['v_5','v_13'],['v_13','v_14'],['v_6','v_13'],['v_5','v_4'],['v_10','v_15'],['v_11','v_13'],['v_15','v_14'],['v_7','v_1'],['v_0','v_9'],['v_6','v_14'],['v_1','v_5'],['v_15','v_11'],['v_9','v_1']],
      te:[['v_7','v_6'],['v_7','v_5'],['v_0','v_1'],['v_0','v_4'],['v_4','v_11'],['v_11','v_10'],['v_9','v_10'],['v_5','v_13'],['v_13','v_14'],['v_6','v_13'],['v_5','v_4'],['v_10','v_15'],['v_11','v_13'],['v_15','v_14'],['v_7','v_1'],['v_0','v_9'],['v_6','v_14'],['v_1','v_5'],['v_15','v_11'],['v_9','v_1']]
    }
  };
  var d = data[level];
  var posToStr = function(p) { return Math.round(p[0]*100)+'_'+Math.round(p[1]*100); };
  var tpObj = {};
  for (var i = 0; i < d.tp.length; i++) tpObj[posToStr(d.tp[i])] = i;
  var upObj = {};
  for (var v in answer) {
    if (!Array.isArray(answer[v]) || answer[v].length !== 2 || typeof answer[v][0] !== 'number' || typeof answer[v][1] !== 'number') return {right:false, marks:null, message:'Each blue circle must be placed on a dotted placeholder.'};
    upObj[posToStr(answer[v])] = d.uv.indexOf(v);
  }
  for (var key in tpObj) {
    if (upObj[key] === undefined) return {right:false, marks:{type:'vertex'}, message:'Each blue circle must be placed on a dotted placeholder.'};
  }
  var iso = {};
  for (var key2 in upObj) {
    var ui = upObj[key2];
    var ti = tpObj[key2];
    iso[d.uv[ui]] = d.tv[ti];
  }
  var teSet = {};
  for (var j = 0; j < d.te.length; j++) {
    var a = d.te[j][0], b = d.te[j][1];
    teSet[a+'|'+b] = true;
    teSet[b+'|'+a] = true;
  }
  for (var k = 0; k < d.ue.length; k++) {
    var u1 = iso[d.ue[k][0]];
    var u2 = iso[d.ue[k][1]];
    if (!u1 || !u2 || !teSet[u1+'|'+u2]) {
      return {right:false, marks:{type:'edge', edge:d.ue[k]}, message:'The shapes are still different. A line is not placed well.'};
    }
  }
  return {right:true, marks:null, message:''};
}
