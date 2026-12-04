function grade(answer, step) {
  var VERSIONS = [
    { start: [[100, 170], [265, 80], [470, 120]], beach: [255, 390], para: [[200, 50], [100, 40], [150, 60]] },
    { start: [[100, 100], [265, 70], [420, 180], [585, 130]], beach: [255, 445], para: [[180, 40], [60, 50], [250, 60], [140, 50]] },
    { start: [[60, 100], [165, 170], [270, 100], [345, 130], [420, 60], [525, 150], [630, 70]], beach: [68, 384], para: [[110, 40], [200, 50], [80, 40], [140, 50], [110, 40], [170, 40], [50, 60]] }
  ];
  var v = VERSIONS[step];
  if (!v) return { right: false, marks: null, message: 'Unknown task.' };
  var n = v.start.length;
  if (!Array.isArray(answer) || answer.length !== n) {
    return { right: false, marks: null, message: 'Your answer is not a list of ' + n + ' parasol positions.' };
  }
  for (var k = 0; k < n; k++) {
    var a = answer[k];
    if (!Array.isArray(a) || a.length !== 2 || typeof a[0] !== 'number' || typeof a[1] !== 'number' || !isFinite(a[0]) || !isFinite(a[1])) {
      return { right: false, marks: null, message: 'Your answer is not a list of parasol positions.' };
    }
  }

  var MIN_X = 2.1, MAX_X = 707.2, MIN_Y = 516.5, MAX_Y = 686.8;
  var boxes = [];
  for (var i = 0; i < n; i++) {
    var w = v.para[i][0], h = v.para[i][1];
    var tx = v.start[i][0] + answer[i][0], ty = v.start[i][1] + answer[i][1];
    var sx = 1.06 * w / 750, sy = 0.2 * h / 50, c = -90 + (50 - h) * 2.065;
    boxes.push({
      top: { x: sx * MIN_X - w / 2 + tx, x2: sx * MAX_X - w / 2 + tx, y: sy * MIN_Y + c + ty, y2: sy * MAX_Y + c + ty },
      hand: { x: tx - 1, x2: tx + 2, y: ty + 14, y2: ty + 10014 },
      hx: tx - 1
    });
  }

  function overlap(p, q) {
    return !(p.x > q.x2 || p.x2 < q.x || p.y > q.y2 || p.y2 < q.y);
  }
  function ellipseHits(p, q) {
    if (!overlap(p, q)) return false;
    var r = (p.x2 - p.x) / 2.0;
    var hgt = p.y2 - p.y;
    var ay = p.y / hgt, ay2 = p.y2 / hgt, by = q.y / hgt, by2 = q.y2 / hgt;
    var ax = p.x / r, ax2 = p.x2 / r, bx = q.x / r, bx2 = q.x2 / r;
    by -= (ay + 1); by2 -= (ay + 1); bx -= (ax + 1); bx2 -= (ax + 1);
    if (bx <= 0 && bx2 >= 0 && by <= 0 && by2 >= 0) return true;
    if ((bx <= 0 && bx2 >= 0 && Math.abs(by) <= 1) || (bx <= 0 && bx2 >= 0 && Math.abs(by2) <= 1) || (by <= 0 && by2 >= 0 && Math.abs(bx) <= 1) || (by <= 0 && by2 >= 0 && Math.abs(bx2) <= 1)) return true;
    if (bx * bx + by * by <= 1 || bx2 * bx2 + by * by <= 1 || bx2 * bx2 + by2 * by2 <= 1 || bx * bx + by2 * by2 <= 1) return true;
    return false;
  }
  function touch(a, b) {
    return (ellipseHits(a.top, b.top) && ellipseHits(b.top, a.top)) || overlap(a.top, b.hand) || overlap(b.top, a.hand);
  }

  var touching = [];
  for (var p = 0; p < n; p++) {
    for (var q = 0; q < n; q++) {
      if (p !== q && touch(boxes[p], boxes[q])) {
        touching.push(p);
        break;
      }
    }
  }
  if (touching.length) {
    return { right: false, marks: { parasols: touching }, message: 'Some parasols are touching.' };
  }

  var last = v.beach[0], outside = [];
  for (var s = 0; s < n; s++) {
    if (!(last < boxes[s].hx)) outside.push(s);
    last = boxes[s].hx;
  }
  if (!(last <= v.beach[1]) && outside.indexOf(n - 1) < 0) outside.push(n - 1);
  if (outside.length) {
    return { right: false, marks: { parasols: outside }, message: 'Some parasols are not planted in the sand.' };
  }
  return { right: true, score: 1, marks: null, message: '' };
}

