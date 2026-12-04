function grade(answer, step) {
  var levels = ['easy','medium','hard'];
  var lvl = levels[step];
  var targets = {easy:[0,1,0,0,1,0,1,0,0,1,0,0,1],medium:[1,2,3,2,1,1,0,1,1,2,2,2,3,0,3],hard:[0,0,1,0,2,2,0,1,0,1,0,0,1,2,0,1,0,0,1,1,0]};
  var shown = {easy:7,medium:7,hard:9};
  var target = targets[lvl];
  var rows = lvl==='easy'?2:lvl==='medium'?5:6;
  var cols = lvl==='easy'?11:7;
  function isValid(r,c){return r>=0&&r<rows&&c>=0&&c<cols;}
  function isAdj(a,b){return Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])===1;}
  if(!Array.isArray(answer)||answer.length===0)return{right:false,marks:null,message:'Draw a path on the grid.'};
  for(var i=0;i<answer.length;i++){
    if(!Array.isArray(answer[i])||answer[i].length!==2||typeof answer[i][0]!=='number'||typeof answer[i][1]!=='number')return{right:false,marks:null,message:'Invalid path format.'};
    if(!isValid(answer[i][0],answer[i][1]))return{right:false,marks:[i],message:'Cell ('+answer[i][0]+','+answer[i][1]+') is outside the grid.'};
  }
  if(answer[0][0]!==0||answer[0][1]!==0)return{right:false,marks:[0],message:'Path must start at the white dot (0,0).'};
  for(var i=1;i<answer.length;i++){
    if(!isAdj(answer[i-1],answer[i]))return{right:false,marks:[i-1,i],message:'Each step must go to a neighboring cell.'};
    for(var j=0;j<i;j++){if(answer[j][0]===answer[i][0]&&answer[j][1]===answer[i][1])return{right:false,marks:[i],message:'You visited the same cell twice.'};}
  }
  var encoded=[];
  if(lvl==='easy'){
    for(var i=1;i<answer.length;i++){var dc=answer[i][1]-answer[i-1][1];if(dc>0)encoded.push(0);else if(dc<0)encoded.push(2);else encoded.push(1);}
  } else if(lvl==='medium'){
    for(var i=1;i<answer.length;i++){var dr=answer[i][0]-answer[i-1][0],dc=answer[i][1]-answer[i-1][1];if(dr===-1)encoded.push(0);else if(dc===1)encoded.push(1);else if(dr===1)encoded.push(2);else if(dc===-1)encoded.push(3);}
  } else {
    var prevDir=1;
    for(var i=1;i<answer.length;i++){var dr=answer[i][0]-answer[i-1][0],dc=answer[i][1]-answer[i-1][1];var d;if(dr===-1)d=0;else if(dc===1)d=1;else if(dr===1)d=2;else d=3;if(d===prevDir)encoded.push(0);else if((d+1)%4===prevDir)encoded.push(2);else encoded.push(1);prevDir=d;}
  }
  var matched=0;
  for(var i=0;i<encoded.length&&i<target.length;i++){if(encoded[i]===target[i])matched++;else break;}
  if(matched===target.length)return{right:true,score:1,marks:null,message:''};
  var minPart=shown[lvl]-2;
  if(matched>=minPart&&lvl!=='hard'){
    var marks=[];for(var i=matched;i<encoded.length&&i<target.length;i++)if(encoded[i]!==target[i]){marks.push(i+1);break;}
    return{right:true,score:0.3,marks:marks.length?marks:null,message:matched+' of '+target.length+' digits match so far.'};
  }
  if(lvl==='hard'){
    var badIdx=matched<encoded.length?matched+1:answer.length-1;
    return{right:false,marks:[badIdx],message:'The code of your path is different from the target.'};
  }
  var badIdx2=matched<encoded.length?matched+1:answer.length-1;
  return{right:false,marks:[badIdx2],message:'Your sequence differs from the target at position '+(matched+1)+'.'};
}
