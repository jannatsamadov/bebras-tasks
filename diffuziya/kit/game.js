/*
 * ClassHub mini-game kit: connects a game page (a sandboxed iframe at /w/<id>) with the app (src/games/MiniGame.tsx).
 * The app shows the hearts, the Check button, game over and the win; the page reports what happens.
 * Messages both ways are { classhub: 1, type, ... }. The API is described for the AI in shared/lessonSpec.ts → MINI_FORMAT.
 */
(function () {
  'use strict';
  var app = window.parent !== window ? window.parent : null;
  var root = document.documentElement;
  var checkFn = null;
  var themeFns = [];
  var won = false;
  // a Bebras task page (#408): the server checks its answer, the page then shows the verdict on the student's answer
  var answerFn = null;
  var verdictFn = null;
  var restoreFn = null;

  function post(type, data) {
    if (!app) return;
    var msg = { classhub: 1, type: type };
    for (var k in data || {}) msg[k] = data[k];
    app.postMessage(msg, '*'); // the page has no origin of its own (sandbox), so '*' — it only says what happened
  }

  // dark mode: the app passes it in the address (?theme=dark) and sends a message when it changes
  function isDark() {
    return root.classList.contains('dark');
  }
  function setDark(dark) {
    if (isDark() === !!dark) return;
    root.classList.toggle('dark', !!dark);
    themeFns.forEach(function (fn) {
      try {
        fn(!!dark);
      } catch (err) {
        console.error(err);
      }
    });
  }
  var theme = new URLSearchParams(location.search).get('theme');
  if (theme === 'dark' || (!theme && !app && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches)) root.classList.add('dark');

  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!app || e.source !== app || !d || d.classhub !== 1) return;
    if (d.type === 'theme') setDark(d.dark);
    if (d.type === 'check' && answerFn) {
      var answer;
      try {
        answer = answerFn();
      } catch (err) {
        console.error(err);
      }
      post('answer', { answer: answer === undefined ? null : JSON.parse(JSON.stringify(answer)) });
    }
    // the server's verdict on the answer: the page plays it (a promise while it moves), then the app shows the result
    if (d.type === 'verdict') {
      // score: a right answer's score (< 1: the goal reached, but not the best way — the original's partial score)
      var verdict = { right: !!d.right, score: d.right ? (typeof d.score === 'number' ? d.score : 1) : 0, marks: d.marks === undefined ? null : d.marks, message: typeof d.message === 'string' ? d.message : '' };
      Promise.resolve()
        .then(function () {
          return verdictFn ? verdictFn(verdict) : null;
        })
        .catch(function (err) {
          console.error(err);
        })
        .then(function () {
          post('shown');
        });
    }
    // an answer put back into the page (a saved one, or the automatic checks of a ported task)
    if (d.type === 'restore' && restoreFn) {
      try {
        restoreFn(d.answer);
        post('restored');
      } catch (err) {
        console.error(err);
        post('restored', { error: true });
      }
    }
    if (d.type === 'check' && checkFn && !answerFn) {
      Promise.resolve()
        .then(checkFn)
        .then(
          function (ok) {
            post('result', { correct: !!ok });
          },
          function (err) {
            console.error(err);
            post('result', { error: true }); // a broken check costs no heart
          },
        );
    }
  });

  // the page's height is told by the script every framed page has (server/autoHeight.ts), the same for games
  function start() {
    post('ready', { check: !!checkFn || !!answerFn, answer: !!answerFn });
  }
  // a script error of the page reaches the app (the automatic checks of the AI-made pages count them)
  window.addEventListener('error', function (e) {
    post('error', { message: String((e && e.message) || 'error') });
  });
  window.addEventListener('unhandledrejection', function (e) {
    post('error', { message: String((e && e.reason && e.reason.message) || e.reason || 'promise') });
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  function replay(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth; // restart the animation
    el.classList.add(cls);
  }

  window.ClassHub = {
    /** a wrong try: costs a heart (the app shows "Out of tries" when none are left) */
    mistake: function () {
      if (!won) post('mistake');
    },
    /** a step done right (sound) */
    correct: function () {
      post('correct');
    },
    /** the whole game is solved: stars, confetti and progress in the app — once */
    win: function () {
      if (won) return;
      won = true;
      post('win');
    },
    /** 'tap' | 'pick' | 'flip' | 'place' (the app's sounds; muted with its sound switch) */
    sound: function (name) {
      post('sound', { name: String(name) });
    },
    /** answers checked with the app's Check button: fn returns true / false (or a promise of it) */
    check: function (fn) {
      checkFn = typeof fn === 'function' ? fn : null;
      post('check-mode', { on: !!checkFn });
    },
    /**
     * A task the server checks (Bebras, #408): fn returns the student's answer (plain JSON). The platform shows Check,
     * sends the answer to the server and passes its verdict to onVerdict.
     */
    answer: function (fn) {
      answerFn = typeof fn === 'function' ? fn : null;
      post('check-mode', { on: !!answerFn });
    },
    /** fn({ right, score, marks, message }) after Check: play the student's own answer and show what is right and wrong; return a
     * promise while it moves — the app shows the result (heart, next step, win) when it ends */
    onVerdict: function (fn) {
      verdictFn = typeof fn === 'function' ? fn : null;
    },
    /** fn(answer): put this answer into the page, as if the student had made it */
    restore: function (fn) {
      restoreFn = typeof fn === 'function' ? fn : null;
    },
    /** which step of the task the page shows: 0 (⭐), 1 (⭐⭐), 2 (⭐⭐⭐) — from the address (?step=) */
    step: Math.max(0, parseInt(new URLSearchParams(location.search).get('step') || '0', 10) || 0),
    /** waits ms milliseconds (a promise) — for the steps of an animation */
    wait: function (ms) {
      return new Promise(function (done) {
        setTimeout(done, Math.max(0, Number(ms) || 0));
      });
    },
    /** enables (true) or disables (false) the Check button */
    canCheck: function (on) {
      post('can-check', { on: on !== false });
    },
    /** fn(dark) when the app switches dark mode (e.g. to redraw a canvas) */
    onTheme: function (fn) {
      if (typeof fn === 'function') themeFns.push(fn);
    },
    isDark: isDark,
    /** a kit colour for SVG / canvas: 'primary', 'good', 'bad', 'warn', 'text', 'muted', 'line', 'surface', 'soft' … */
    color: function (name) {
      return getComputedStyle(root).getPropertyValue('--ch-' + name).trim();
    },
    pop: function (el) {
      replay(el, 'ch-pop');
    },
    shake: function (el) {
      replay(el, 'ch-shake');
    },
    shuffle: function (list) {
      var a = list.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i];
        a[i] = a[j];
        a[j] = t;
      }
      return a;
    },
  };
})();
