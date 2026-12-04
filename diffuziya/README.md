# Bebras tasks in English — ported for Diffuziya

This folder holds English versions of the French Beaver Contest (Castor Informatique) tasks in this repository's
`bebras/` folder. They were ported for [Diffuziya](https://diffuziya.com), a teaching platform where students solve
them in class. Everything outside this folder is France-ioi's archive, unchanged.

- **Online here:** https://jannatsamadov.github.io/bebras-tasks/diffuziya/
- **On Diffuziya:** https://diffuziya.com/games/m/bebras (Games → Bebras; sign-in needed)

## What is here

- **114 interactive tasks** (🧩): `tasks/<task>/play.html`, the task's own game rebuilt as one page, with its
  grader in `grader.js`. A task with several versions (easy, medium, hard) has them as steps ⭐, ⭐⭐, ⭐⭐⭐.
- **103 question cards** (📝): multiple choice, "tick every option that fits", or a typed answer (a number or
  letters).
- `tasks/<task>/task.json`: the text of every step, the answer or the grader's name, the explanation shown after a
  right answer, the link to the original, and which AI ported it.
- `index.html` lists every task; `task.html?t=<task>` shows one with its text and a Check button, and checks the
  answer with the task's own grader. It also opens from the disk;
  served by any local web server (for example `npx serve`), the pages also fit their exact height.
- `kit/`: Diffuziya's small page kit (`game.js`, `game.css`), which every page loads.

## How they were ported

- An English original is kept word for word. A French original is translated into natural English with the same
  meaning: nothing added, nothing dropped.
- The rules, data, versions, moves and scoring are the original's. Only small visual changes were made, for example
  showing the student's own answer step by step after Check.
- Every page was checked automatically before it was published: its grader accepts the solution and rejects wrong
  answers, and a headless browser plays the page with both. Then the text and the rules were reviewed against the
  original.
- Not in this folder (the archive has 245 tasks):
  - 21 tasks of 2015–2016, which Diffuziya rebuilt earlier as its own board games;
  - 7 duplicates, each the same task as another one here (one of its versions): 2013-FR-05b, 2013-FR-10a,
    2013-FR-10b, 2013-FR-12a, 2013-FR-12b, 2014-AU-02-pancake-ext, 2015-FR-04-next-distance_v2.

## Who ported them

The work was done by AI models, steered and reviewed by the Diffuziya team. Each page's first lines and each
`task.json` name the model that made it.

| Model | What it did | Tasks |
|---|---|---|
| Claude Haiku 5.5 (`claude-haiku-5-5`) | ported the page or translated the card | 92 pages, 98 cards |
| Qwen (`qwen3.8-max-0902`) | ported the first pages | 22 pages |
| Qwen (`qwen3.7-plus`) | translated the first cards | 5 cards |
| Claude Sonnet 5.5 (`claude-sonnet-5-5`) | rewrote the English of French-origin pages; reviewed the card translations | 39 pages |
| Claude Opus 5.5 (`claude-opus-5-5`) | built the porting pipeline and its checks, reviewed the ports, fixed some by hand | all |

## Licence

- The tasks are France-ioi's (Castor Informatique) and their authors', named in each original task. This repository
  is under the MIT License (`LICENSE`), and most tasks also name a licence in their own metadata.
- Each adaptation in this folder (translation, page, grader) keeps its original's licence, with credit and a link to
  the original. `task.json` says both: `original_license` and `license`.
  - 194 tasks: [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
  - 10 tasks name no licence (the repository's MIT License); their adaptations are under CC BY-SA 3.0.
  - 13 tasks: [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/), **non-commercial use
    only**: 2014-AU-02-pancake-flipping, 2014-CA-02-shout-your-name, 2014-CH-05-abacus, 2014-CH-07-rectangles, 2014-NL-01-secret-number, 2014-RU-04-carrot-storehouses, 2014-SI-02-alien-language, 2014-SI-04-unknown-friendship, 2014-SK-01-sticker, 2014-summed, 2014-TW-05-summed-area, 2015-CA-02-fireworks, 2015-JP-04-crane-operating.
- The kit (`kit/`) is Diffuziya's code, under the MIT License.
