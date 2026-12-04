function grade(answer, step) {
  var LEVELS = [
    {
      files: [{ name: 'bibi', size: '90' }],
      end: [{ name: 'baba', size: '90' }, { name: 'bibi', size: '90' }]
    },
    {
      files: [{ name: 'bibi', size: '90' }, { name: 'momo', size: '30' }, { name: 'toto', size: '70' }, { name: 'zora', size: '50' }],
      end: [{ name: 'momo', size: '30' }, { name: 'zora', size: '50' }]
    },
    {
      files: [{ name: 'momo', size: '50' }, { name: 'zora', size: '90' }],
      end: [{ name: 'momo', size: '90' }, { name: 'zora', size: '50' }]
    }
  ];

  function no(message) {
    return { right: false, marks: null, message: message };
  }

  function sortFiles(list) {
    list.sort(function (a, b) {
      return a.name < b.name ? -1 : 1;
    });
  }

  function indexOfFile(list, name) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].name === name) return i;
    }
    return -1;
  }

  function validName(name) {
    return /^[a-zA-Z0-9_]+$/.test(name) && name.length <= 12;
  }

  function refused(list, command, step) {
    var p = command.split(' ').filter(function (s) {
      return s !== '';
    });
    var nb = p.length;
    if (nb === 0) return false;
    var op = p[0];
    var i;
    if (op === 'ls') return nb !== 1;
    if (op === 'rm') {
      if (nb !== 2 || !validName(p[1])) return true;
      i = indexOfFile(list, p[1]);
      if (i === -1) return true;
      list.splice(i, 1);
      return false;
    }
    if ((op === 'cp' && step !== 1) || (op === 'mv' && step === 2)) {
      if (nb !== 3 || !validName(p[1]) || !validName(p[2]) || p[1] === p[2]) return true;
      i = indexOfFile(list, p[1]);
      if (i === -1 || indexOfFile(list, p[2]) !== -1) return true;
      if (op === 'cp') list.push({ name: p[2], size: list[i].size });
      else list[i].name = p[2];
      return false;
    }
    return true;
  }

  if (!Array.isArray(answer)) return no('The answer must be a list of commands.');
  if (typeof step !== 'number' || !LEVELS[step]) return no('The answer must be a list of commands.');

  var level = LEVELS[step];
  var files = level.files.map(function (f) {
    return { name: f.name, size: f.size };
  });
  var lines = [];
  for (var i = 0; i < answer.length; i++) {
    if (typeof answer[i] !== 'string') return no('Each command must be text.');
    if (refused(files, answer[i].toLowerCase(), step)) lines.push(i);
  }

  sortFiles(files);
  var done = files.length === level.end.length && files.every(function (f, k) {
    return f.name === level.end[k].name && f.size === level.end[k].size;
  });
  if (done) return { right: true, marks: null, message: '' };
  return { right: false, marks: { lines: lines }, message: 'You did not get the required goal. Try again.' };
}

