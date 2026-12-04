function grade(answer, step) {
  var LEVELS = [
    { seq: 'BBRB', opts: ['B', 'BB', 'R'], target: 1 },
    { seq: 'RRBR', opts: ['R', 'RR', 'B', 'RBR'], target: 3 },
    { seq: 'BRRBBRRRBB', opts: ['RB', 'RRR', 'BRR', 'RBB', 'BR', 'BB'], target: 3 }
  ];
  var lv = LEVELS[step];
  var fail = function (message, marks) {
    return { right: false, score: 0, marks: marks || null, message: message };
  };
  if (!lv) return fail('');
  if (!answer || typeof answer !== 'object' || !Array.isArray(answer.done) || !Array.isArray(answer.current)) {
    return fail('Your answer could not be read.');
  }
  var validSentence = function (s) {
    if (!Array.isArray(s)) return false;
    for (var i = 0; i < s.length; i++) {
      var x = s[i];
      if (typeof x !== 'number' || x % 1 !== 0 || x < 0 || x >= lv.opts.length) return false;
    }
    return true;
  };
  var done = answer.done;
  var cur = answer.current;
  for (var d = 0; d < done.length; d++) {
    if (!validSentence(done[d])) return fail('Your answer could not be read.');
  }
  if (!validSentence(cur)) return fail('Your answer could not be read.');

  var starsOf = function (s) {
    var r = '';
    for (var i = 0; i < s.length; i++) r += lv.opts[s[i]];
    return r;
  };
  var sameSentence = function (a, b) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return false;
    }
    return true;
  };
  var isDuplicate = function (s) {
    for (var i = 0; i < done.length; i++) {
      if (sameSentence(done[i], s)) return true;
    }
    return false;
  };

  for (var i = 0; i < done.length; i++) {
    if (starsOf(done[i]) !== lv.seq) return fail('ERROR. The completed sequences are not valid.');
    for (var j = i + 1; j < done.length; j++) {
      if (sameSentence(done[i], done[j])) return fail('ERROR. The completed sequences are not valid.');
    }
  }

  var n = done.length;
  var score = 0;
  if (step === 0) {
    if (n >= 1) score = 1;
  } else if (n === lv.target) {
    score = 1;
  } else if (n === lv.target - 1) {
    score = 0.6;
  } else if (n === lv.target - 2) {
    score = 0.3;
  }

  var hint = step === 0 ? '' : ' Tip: You can use the same word several times.';
  var curStars = starsOf(cur);
  var seqLength = lv.seq.length;
  var message;
  if (n === lv.target) {
    message = 'Congratulations, you have succeeded';
  } else if (isDuplicate(cur)) {
    message = "You've already found this sequence. Click on the words to remove them." + hint;
  } else if (curStars.length > seqLength) {
    message = 'Your sequence of words is too long.';
  } else if (cur.length > 0 && curStars.length < seqLength) {
    message = 'Your word sequence is too short.';
  } else if (cur.length > 0 && curStars !== lv.seq) {
    message = 'Your sequence of words does not match the message.';
  } else if (n === 0) {
    message = 'Click on the words on the left to build a sequence.';
  } else {
    message = 'You found ' + n + ' sequence' + (n > 1 ? 's' : '') + '. Search for more.' + hint;
  }

  var wrongWord = -1;
  var pos = 0;
  for (var w = 0; w < cur.length; w++) {
    var part = lv.opts[cur[w]];
    if (pos + part.length > seqLength || lv.seq.substr(pos, part.length) !== part) {
      wrongWord = w;
      break;
    }
    pos += part.length;
  }

  if (score === 0) {
    return { right: false, score: 0, marks: wrongWord >= 0 ? { current: true, word: wrongWord } : null, message: message };
  }
  if (score === 1) return { right: true, score: 1, marks: null, message: '' };
  return { right: true, score: score, marks: null, message: message };
}

