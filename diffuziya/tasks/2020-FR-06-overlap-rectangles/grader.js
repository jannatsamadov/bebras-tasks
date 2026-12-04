function grade(answer, step) {
  const targets = [
    [[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,1,1,1,0,0,0,0],[0,0,0,0,1,0,0,1,0,0,0,0],[0,0,0,0,1,0,0,1,0,0,0,0],[0,1,1,1,1,1,1,1,1,1,1,0],[0,1,0,0,1,0,0,1,0,0,1,0],[0,1,0,0,1,0,0,1,0,0,1,0],[0,1,1,1,1,1,1,1,1,1,1,0],[0,0,0,0,1,0,0,1,0,0,0,0],[0,0,0,0,1,0,0,1,0,0,0,0],[0,0,0,0,1,1,1,1,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]],
    [[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1,0],[0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,1,0,0,1,0,0,0,0,0,0,0,0,1,0,0,1,0],[0,1,0,0,1,0,0,0,0,0,0,0,0,1,0,0,1,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,1,0,1,0,0,0,0,0,1,0,0,0,0,0,0,1,0],[0,1,0,1,0,0,0,0,0,1,0,0,0,0,0,0,1,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],
    [[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,1,0,1,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,1,0,1,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,1,0,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,1,0,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,1,0,1,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,1,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,1,0,1,0,1,0,0,1,0,0,0,1,0,1,0,0,0,0,0,1,0,0,1,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
  ];
  const limits = [3, 5, 10];
  const target = targets[step];
  const limit = limits[step];
  const nbRows = target.length;
  const nbCol = target[0].length;
  let rects = [];
  if (Array.isArray(answer)) {
    rects = answer;
  } else if (answer && typeof answer === 'object' && !Array.isArray(answer) && Array.isArray(answer.rects)) {
    rects = answer.rects;
  } else {
    return {right:false, marks:null, message:'Answer must be a list of rectangles.'};
  }
  for (const r of rects) {
    if (!Array.isArray(r) || r.length !== 4) return {right:false, marks:null, message:'Each rectangle must be [top, left, bottom, right].'};
    for (const v of r) if (typeof v !== 'number' || !Number.isInteger(v)) return {right:false, marks:null, message:'Rectangle coordinates must be integers.'};
  }
  if (rects.length > limit) return {right:false, marks:null, message:'Too many rectangles. Use at most ' + limit + '.'};
  const grid = Array.from({length:nbRows}, () => Array(nbCol).fill(0));
  for (const rect of rects) {
    const [top,left,bottom,right] = rect;
    for (let r = top; r <= bottom; r++) {
      for (let c = left; c <= right; c++) {
        if (r === top || r === bottom || c === left || c === right) {
          if (r >= 0 && r < nbRows && c >= 0 && c < nbCol) grid[r][c] = 1;
        }
      }
    }
  }
  const wrongCells = [];
  for (let r = 0; r < nbRows; r++) {
    for (let c = 0; c < nbCol; c++) {
      if (grid[r][c] !== target[r][c]) wrongCells.push([r,c]);
    }
  }
  if (wrongCells.length > 0) {
    return {right:false, marks:wrongCells, message:'Some cells do not match the target.'};
  }
  return {right:true, marks:null, message:''};
}
