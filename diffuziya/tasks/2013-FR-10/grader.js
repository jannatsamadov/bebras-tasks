function grade(answer, step) {
  var MAX = 11;
  var LEVELS = [
    {
      source: ["rouge&bleu: violet", "jaune&bleu: vert", "jaune&rouge: orange", "rouge&vert: marron", "vert&jaune: vert clair", "bleu&vert: bleu-vert", "bleu&rouge: violet", "bleu&jaune: vert", "rouge&jaune: orange", "vert&rouge: marron", "jaune&vert: vert clair", "vert&bleu: bleu-vert"],
      dest: ["rouge + bleu = violet", "jaune + bleu = vert", "jaune + rouge = orange", "rouge + vert = marron", "vert + jaune = vert clair", "bleu + vert = bleu-vert", "bleu + rouge = violet", "bleu + jaune = vert", "rouge + jaune = orange", "vert + rouge = marron", "jaune + vert = vert clair", "vert + bleu = bleu-vert"]
    },
    {
      source: ["mix(rouge,bleu)=violet", "mix(jaune,bleu)=vert", "mix(jaune,rouge)=orange", "mix(rouge,vert)=marron", "mix(vert,jaune)=vert clair", "mix(bleu,vert)=bleu-vert", "mix(bleu,rouge)=violet", "mix(bleu,jaune)=vert", "mix(rouge,jaune)=orange", "mix(vert,rouge)=marron", "mix(jaune,vert)=vert clair", "mix(vert,bleu)=bleu-vert"],
      dest: ["rouge + bleu = violet", "jaune + bleu = vert", "jaune + rouge = orange", "rouge + vert = marron", "vert + jaune = vert clair", "bleu + vert = bleu-vert", "bleu + rouge = violet", "bleu + jaune = vert", "rouge + jaune = orange", "vert + rouge = marron", "jaune + vert = vert clair", "vert + bleu = bleu-vert"]
    },
    {
      source: ["((42-3)+5),8:5,72", "((33-2)+4),9:4,33", "((25-6)+7),3:3,17", "((70-1)+2),5:3,11", "((12-5)+5),3:2,10", "((12-3)+5),8:5,72", "((23-2)+4),4:4,23", "((35-6)+7),2:6,14", "((50-1)+2),5:3,15", "((23-5)+2),7:3,56", "((99-3)+6),1:4,72", "((22-5)+5),3:2,10"],
      dest: ["(42-3+5):8,5::72", "(33-2+4):9,4::33", "(25-6+7):3,3::17", "(70-1+2):5,3::11", "(12-5+5):3,2::10", "(12-3+5):8,5::72", "(23-2+4):4,4::23", "(35-6+7):2,6::14", "(50-1+2):5,3::15", "(23-5+2):7,3::56", "(99-3+6):1,4::72", "(22-5+5):3,2::10"]
    }
  ];
  function fail(message, marks) {
    return { right: false, score: 0, marks: marks, message: message };
  }
  var lv = LEVELS[step];
  if (!lv) return fail("That is not a valid answer.", null);
  if (!Array.isArray(answer)) return fail("That is not a valid answer.", null);
  var k;
  for (k = 0; k < answer.length; k++) {
    var p = answer[k];
    if (!Array.isArray(p) || p.length !== 2 || typeof p[0] !== "string" || typeof p[1] !== "string") {
      return fail("That is not a valid answer.", null);
    }
  }
  if (answer.length > MAX) {
    return fail("You have used too many steps. Start again and do it another way.", { step: MAX });
  }
  var text = lv.source.join("\n") + "\n";
  for (k = 0; k < answer.length; k++) {
    if (answer[k][0] !== "") text = text.split(answer[k][0]).join(answer[k][1]);
  }
  if (text === lv.dest.join("\n") + "\n") {
    return { right: true, score: 1, marks: null, message: "" };
  }
  var got = text.split("\n");
  var lines = [];
  for (var j = 0; j < lv.dest.length; j++) {
    if (got[j] !== lv.dest[j]) lines.push(j);
  }
  return fail("That is not the right answer.", lines.length ? { lines: lines } : null);
}

