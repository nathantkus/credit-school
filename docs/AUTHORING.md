# Writing lessons for Credit School

The learners are two founders who are new to banking and learn by seeing. They are smart and have no finance training. Every lesson must leave them able to do one more piece of a commercial credit analyst's job. Write for them, in plain words, and show before you tell.

The gold standard is lesson `m09-l5` in `content/modules/m09.json`. Read it before you write anything. Match its depth, its tone and its ratio of figures to prose.

## Files

- `content/curriculum.json` is the map. It is fixed. For each lesson it gives the id, the title, the minutes and a `covers` line. Your lesson must teach everything in `covers`.
- You write `content/modules/<module id>.json`. One file per module, holding every lesson of that module in order.
- `content/case.json` holds the running case (Larkfield Packaging). `docs/CASE.md` lists every value you can quote. The Case file page of the site shows it laid out.
- `docs/GLOSSARY-IDS.md` lists the glossary words you may link.
- `docs/research/bank-rules.md`, `sba-rules.md`, `tax-forms.md` hold facts checked against primary sources in December 2026. Where they cover a point, they win over your memory. `courses.md` lists outside reading.
- Check your work with `node tools/validate.mjs m05` (your module ids). It must end with `0 errors`. Fix warnings unless you have a reason not to.

## Module file

```json
{ "id": "m05",
  "viz": { "kind": "flow", "title": "...", "nodes": [] },
  "lessons": [ { "id": "m05-l1", "big": "...", "blocks": [], "terms": [], "quiz": [], "practice": "...", "deeper": [] } ] }
```

`viz` (optional but wanted) is one figure for the module page that shows how the module's lessons fit together. It takes the same fields as a `viz` block, without `"t"`.

## A lesson

| Field | Rule |
|---|---|
| `id` | From the curriculum |
| `big` | The one idea, 40 words at most, plain enough to remember a week later |
| `blocks` | 8 to 20 blocks. At least 2 figures. A 12 minute lesson usually has 3 figures or more, and one worked example (`calc`) wherever a number is computed |
| `terms` | 3 to 10 glossary ids used in the lesson |
| `quiz` | 3 to 5 questions that test judgment or a computation, never recall of a phrase. `answer` is the position of the right choice counting from 0. Vary the position. `why` explains the right answer and the most tempting wrong one |
| `practice` | One task to do on paper, on the case file or on a real document |
| `deeper` | 0 to 3 links. Use only URLs that appear in `docs/research/*.md` |

Length: about 55 words of prose per minute of the lesson (`min` in the curriculum). The checker rejects lessons under 55% or over 160% of that.

Order that works: a short opening paragraph, then a figure that shows the whole idea, then the parts one by one (each with its own figure, table or example), then a worked example on the case, then what goes wrong, then steps for doing it on a real file.

## Blocks

Every block is an object with `"t"`.

| `t` | Fields | Use |
|---|---|---|
| `p` | `x` | A paragraph, 95 words at most. Never four in a row |
| `h` | `x` | A section heading inside the lesson |
| `h3` | `x` | A smaller heading |
| `list` | `items` (2 to 9 strings), `ordered` | Short parallel points |
| `steps` | `items`: `[{h, x}]` (2 to 8) | A procedure. `h` is the action, `x` one or two sentences |
| `callout` | `kind`, `h`, `x` | `key` the idea to keep, `watch` a trap, `job` how it looks at a real bank, `rule` a rule of thumb, `law` what a regulation or program rule says |
| `table` | `head`, `rows`, `fmt`, `note` | Rows are arrays, or `{cells, total, fmt}`. Numbers go in as numbers and are formatted by `fmt`. 6 columns at most, 16 rows at most |
| `viz` | `kind`, `title`, `cap` plus the kind's fields | A figure. See below |
| `calc` | see below | A worked example the learner can change |
| `widget` | `name` | A full calculator: `payment`, `dscr`, `cre`, `borrowingBase`, `globalCashFlow`, `ratios`, `spreadIt`, `riskRating`, `flashcards`, `docChecklist`. Use one where the lesson is about that tool, at most one per lesson |

### Text marks

Inside any text: `**bold**`, `*italic*`, `` `code` ``, `[words](https://link)`.

- `[[dscr]]` links a glossary word and shows its name. `[[dscr|coverage]]` shows your own words. At the start of a sentence, or where the name would read badly, use the second form. Link a word the first time it matters in a lesson, not every time.
- `{{opco.fy2025.revenue|usd}}` prints a case value. The path comes from `docs/CASE.md`. Always give a format for a number. Use tokens in prose. In tables, figures and `calc` blocks, type the plain number from `docs/CASE.md`.

Formats: `usd` $1,234,567; `usd2` $12.34; `usdk` $1,235K; `usdm` $1.23M; `num` 1,234; `num1` 1.2; `num2` 1.23; `x` 1.25x; `x1` 1.3x; `pct` 12.3% (the value is a fraction: 0.123); `pct0` 12%; `pct2` 7.25%; `days`; `yrs`; `mos`; `text`.

Negative money shows in parentheses.

## Figures

Every figure needs a `title` that says what it shows. `cap` is one line under it that says what to notice. Tones: `a` green, `b` blue, `c` gold, `d` red-orange, `n` grey, and `good`, `warn`, `bad` for a real pass, caution or fail only. In charts with series, tones must be `a`, `b`, `c`, `d` in that order. Use tone to tell things apart or to tie the same thing together across figures (cash is always `a`, debt always `d` in one lesson). Never decorate.

Pick the kind from the job:

| Job | Kind | Fields |
|---|---|---|
| A sequence or a pipeline | `flow` | `nodes: [{h, x, v, fmt, tone}]` (2 to 7), `dir: "v"` for vertical |
| A formula | `formula` | `parts: [{h, x, v, fmt, op, tone}]` (every part after the first needs `op`: `+`, `-`, `×`, `÷`), `result: {h, x, v, fmt}` |
| Layers, priority, a waterfall of claims | `stack` | `layers: [{h, x, v, fmt, tone}]` (2 to 9, top first), `scale: true` sizes layers by `v`, `share: true` adds percentages, `top`, `bottom` end labels |
| Two sides that must be equal | `balance` | `left: {h, items: [{h, x, v, tone}]}`, `right: {...}`, `fmt`. The two sides must add to the same total |
| A breakdown or a decision | `tree` | `root: {h, x, v, edge, tone, kids: []}`, 4 levels and about 14 nodes at most |
| Things in time | `timeline` | `items: [{when, h, x, tone}]` (2 to 9) |
| A loop | `cycle` | `nodes: [{h, x}]` (3 to 6, `h` four words at most, `x` nine words at most), `center` |
| Options side by side | `compare` | `cols: [{h, x, tone, items: []}]` (2 to 4) |
| A few headline numbers | `tiles` | `items: [{v, fmt, label, note, tone}]` (2 to 6) |
| Two factors crossed | `matrix` | `xs`, `ys`, `cells` (rows of strings or `{x, tone}`), `xlabel`, `ylabel`, `corner` |
| A real document, line by line | `anatomy` | `doc`, `sub`, `fmt`, `rows: [{sec}` or `{line, label, v, fmt, note, hl, tone}]` (3 to 22). `note` explains the line, `hl: true` highlights it. Use this for every tax form, statement, rent roll, aging, appraisal page and loan document |
| Where a value falls on a scale | `scale` | `min`, `max`, `fmt`, `zones: [{to, label, tone}]` (rising, last ends at `max`), `marks: [{v, label}]` |
| Parts of one whole | `segbar` | `segs: [{label, v, tone}]` (2 to 6), `fmt` |
| Amounts compared | `bars` | `items: [{label, v, fmt, note, tone}]` (2 to 12), `fmt`, `ref: {v, label}` draws a marked line. `label` is a name without the number |
| Amounts by period, one or more series | `cols` | `cats`, `series: [{name, tone, vals}]`, `fmt`, `xname`, `ref` |
| A trend | `line` | `x`, `series: [{name, tone, vals}]`, `fmt`, `xname`, `zero: true` starts the axis at zero, `ref` |
| How one number becomes another | `waterfall` | `items: [{label, v, kind}]`, kinds `start`, `add`, `sub`, `total`, first is `start`. Each `total` must equal the running sum. `sub` values are positive |
| Who is connected to whom | `graph` | `nodes: [{id, h, x, col, row, tone}]` on a grid of up to 4 by 4, `edges: [{from, to, label, dash, both}]`, labels of three words at most |

Rules for figures:

- A figure must carry information the text does not. If it only repeats a sentence, cut one of them.
- Never invent data to fill a chart. Numbers come from the case, from the facts files, or are a clearly labelled example ("Example").
- Keep labels short. Box headings under 9 words, box text under 28.
- No pie charts, no second axis. One measure per chart.
- Do not use more than two figures of the same kind in one lesson. Across a module, use at least six different kinds.

## Worked examples

```json
{ "t": "calc", "title": "Size the payment", "x": "One line on what this works out",
  "inputs": [ { "id": "amount", "label": "Loan amount", "v": 480000, "fmt": "usd", "min": 100000, "max": 1000000, "step": 10000, "hint": "optional" },
              { "id": "rate", "label": "Rate", "v": 0.0725, "fmt": "pct2", "min": 0.04, "max": 0.12, "step": 0.0025 } ],
  "outs": [ { "id": "pay", "label": "Monthly payment", "f": "pmt(rate, 12, 84, amount)", "fmt": "usd2", "expect": 7303.29 },
            { "label": "Yearly debt service", "f": "pay * 12", "fmt": "usd", "key": true, "expect": 87639,
              "test": { "op": ">=", "v": 0, "pass": "words shown on a pass", "fail": "words shown on a fail" } } ] }
```

- Input ids are simple names. Percent inputs hold fractions (`0.0725`) and show as percents. Give `min` and `max` to get a slider.
- An output's `f` is a formula over input ids and earlier output ids. Operators: `+ - * / ^`, comparisons, parentheses. Functions: `min max abs sqrt pow ln exp floor ceil round(x, places) if(test, a, b) sum avg`, `pmt(rate, 12, n, amount)` the level monthly payment where `n` is the number of payments (84 for 7 years, 300 for 25 years), `bal(rate, 12, n, amount, k)` the balance left after `k` payments, `pv(rate, 12, n, payment)` the loan a payment supports. The rate is the yearly rate as a fraction.
- Put `expect` on outputs: the value you worked out by hand. The checker runs the formula and fails if they differ. At least one `expect` per calc.
- `key: true` marks the answer. `test` shows a pass or fail badge.

## The case and other examples

- Larkfield Packaging (operating company), Larkfield Industrial Holdings (property company), owners Dana Whitlock and Luis Serrano, three loans. Use it wherever the module's subject fits it. Its numbers are fixed. Never change or contradict them, and never quote one from memory.
- Where the case does not fit (apartments, retail, construction, SBA purchase, farm, nonprofit, consumer), build a small example of your own with round, believable numbers, label it an example, and keep it the same through the lesson. Standing examples other modules use: a 24 unit apartment building; a retail strip with one big tenant leaving; a medical office built from the ground; a business bought with an SBA 7(a) loan; an almond orchard operating line; a nonprofit clinic filing Form 990; an individual with four rental houses.
- Invented people and companies get ordinary, specific names. No real banks, no real borrowers.

## Facts

- Anything about a law, a regulation, a program limit, a form line number or a current rate must match the facts files. If the files are silent and you are not sure, say what is typical and that policy varies by bank, or leave it out. Never give a precise figure you cannot support.
- Date-sensitive facts carry their date: "as of December 2026".
- Bank practice varies. Say "many banks", "a common minimum", "typically" for practice, and state law-backed rules flatly.
- Tax form line numbers changed in 2023 and 2025. Use `tax-forms.md` and say which tax year when it matters.
- This is teaching material, not legal, tax or investment advice. Do not tell the reader what to do with their own money.

## Style

- Plain words. Short sentences. Say what a thing is before you name it.
- Second person and present tense: "You start with sales".
- No em dashes and no en dashes anywhere. Use commas, periods, colons, parentheses, or "to" for ranges.
- No middle dots, no emoji, no arrows in text.
- Titles, headings, labels, list items, captions and table cells do not end with a period. Paragraphs, callouts, quiz explanations and step text use normal punctuation.
- No filler: no "it's important to note", "crucial", "delve", "robust", "seamless", "leverage" as a verb for anything but debt, "in today's world".
- No jokes at the borrower's expense, no cleverness. One register: a patient senior analyst explaining to a new hire.
- Spell out a short form the first time in each lesson: "debt service coverage ratio (DSCR)".
- Nothing about any real company's internal process, pricing or clients.

## Before you hand in

1. `node tools/validate.mjs <your module ids>` ends with `0 errors`.
2. Every number in a figure, table or example ties to its source. Redo the arithmetic.
3. Each lesson teaches everything in its `covers` line.
4. Search your files for the characters `—`, `–` and `·`. There must be none.
5. Read each quiz question as a learner would. Exactly one choice is right.
