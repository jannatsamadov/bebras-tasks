function grade(answer, step) {
  var PASSWORDS = [
    ["R5#a", "Ouvre-T@1", "1Grand-Pere", "Sesame7", "100%grandpa", "P@ss%word"],
    ["R5#a", "Ouvre-T@1", "1Grand-Pere", "Sesame7", "100%grandpa", "P@ss%word"],
    ["M0t_de_p4sse", "mot-2-passe", "mOtDePa$$E", "Mot2passe!", "MOT2P&SSE", "M0t-de-passe", "Mo1DEp455E", "m02P@ss"]
  ];
  var SOLUTIONS = [[1, 2, 4], [1, 2], [3, 5]];
  var CHECK = "Tick the boxes next to the passwords that follow the given rules.";
  var FAILURE = "That is not the right answer.";
  var MISSING = "You have not ticked all the valid passwords.";

  if (step !== 0 && step !== 1 && step !== 2) return { right: false, marks: null, message: CHECK };
  if (!Array.isArray(answer)) return { right: false, marks: null, message: CHECK };

  var count = PASSWORDS[step].length;
  var seen = {};
  for (var i = 0; i < answer.length; i++) {
    var x = answer[i];
    if (typeof x !== "number" || x % 1 !== 0 || x < 0 || x >= count || seen[x]) {
      return { right: false, marks: null, message: CHECK };
    }
    seen[x] = true;
  }

  var solution = SOLUTIONS[step];
  var ticked = [];
  for (var j = 0; j < count; j++) {
    if (seen[j]) ticked.push(j);
  }
  var wrong = ticked.filter(function (t) { return solution.indexOf(t) < 0; });
  var good = ticked.length - wrong.length;

  if (wrong.length > 0) return { right: false, marks: { boxes: wrong }, message: FAILURE };
  if (good === 0) return { right: false, marks: null, message: CHECK };
  if (good < solution.length) return { right: false, marks: null, message: MISSING };
  return { right: true, score: 1, marks: null, message: "" };
}

