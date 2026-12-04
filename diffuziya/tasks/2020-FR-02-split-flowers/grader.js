function grade(answer, step) {
  var VERSIONS = [
    { lines: 1, mushrooms: [[81,73,0],[160,120,0],[250,60,0],[330,160,0],[400,65,0],[480,120,0],[550,203,0],[600,73,0],[690,150,0],[192,218,0],[407,250,0],[640,357,0],[101,300,1],[261,330,1],[88,496,1],[187,421,1],[285,526,1],[423,492,1],[349,403,1],[477,407,1],[566,515,1],[688,512,1],[80,410,1]] },
    { lines: 2, mushrooms: [[111,73,0],[160,120,0],[250,60,0],[250,215,0],[400,65,0],[480,120,0],[550,183,0],[600,73,0],[690,150,0],[407,250,0],[285,526,0],[350,422,0],[678,525,0],[477,407,0],[566,515,0],[82,190,1],[640,357,1],[191,300,1],[281,330,1],[72,496,1],[80,371,1],[688,252,1],[180,410,1]] },
    { lines: 3, mushrooms: [[81,73,0],[160,120,0],[250,60,0],[330,160,0],[400,65,0],[480,120,0],[530,203,0],[600,73,0],[690,170,2],[192,218,0],[425,315,2],[640,357,1],[101,300,1],[261,330,1],[88,496,1],[187,421,1],[285,526,1],[423,492,2],[349,403,1],[477,407,1],[566,515,1],[688,512,1],[80,410,1]] }
  ];
  var MUSHROOM_AREA_R = 10;
  var INCORRECT = 'The two mushrooms circled in red are in the same area, but they are not of the same variety.';
  var version = VERSIONS[step];
  if (!version) return { right: false, marks: null, message: 'There is no such version.' };
  var nb = version.lines;
  var wellFormed = Array.isArray(answer) && answer.length === nb && answer.every(function (line) {
    return Array.isArray(line) && line.length === 2 && line.every(function (p) {
      return Array.isArray(p) && p.length === 2 && Number.isFinite(p[0]) && Number.isFinite(p[1]);
    });
  });
  if (!wellFormed) return { right: false, marks: null, message: 'Draw ' + nb + (nb === 1 ? ' line.' : ' lines.') };
  var eqs = answer.map(function (line) {
    var x1 = line[0][0], y1 = line[0][1], x2 = line[1][0], y2 = line[1][1];
    if (x1 === x2) return { a: 1, b: 0, c: -x1 };
    if (y1 === y2) return { a: 0, b: 1, c: -y1 };
    var a = -(y2 - y1) / (x2 - x1);
    return { a: a, b: 1, c: -(y1 + a * x1) };
  });
  var typeOfZone = new Array(1 << (nb + 1)).fill(-1);
  var firstMush = new Array(1 << (nb + 1)).fill(-1);
  for (var m = 0; m < version.mushrooms.length; m++) {
    var mush = version.mushrooms[m];
    var zones = [0];
    for (var i = 0; i < nb; i++) {
      var rel = eqs[i].a * mush[0] + eqs[i].b * mush[1] + eqs[i].c;
      var next = [];
      if (rel > -MUSHROOM_AREA_R) next.push.apply(next, zones);
      if (rel < MUSHROOM_AREA_R) zones.forEach(function (z) { next.push(z + (1 << (i + 1))); });
      zones = next;
    }
    for (var k = 0; k < zones.length; k++) {
      var zone = zones[k];
      if (typeOfZone[zone] === -1) {
        typeOfZone[zone] = mush[2];
        firstMush[zone] = m;
      } else if (typeOfZone[zone] !== mush[2]) {
        return { right: false, marks: { mushrooms: [m, firstMush[zone]] }, message: INCORRECT };
      }
    }
  }
  return { right: true, marks: null, message: '' };
}

