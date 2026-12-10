# Writing lessons for the Software school and the AI school

Read `docs/AUTHORING.md` first. Everything there about files, blocks, figures, worked examples, text marks and style applies here too. This file says what is different.

## Who you are writing for

Two founders of a small software company that sells an AI-assisted product to banks and other regulated companies. They are smart, they are not engineers, and they learn by seeing. They do not need to write code. They need to:

- see the whole picture before any part of it
- know how real companies do each thing, and why
- be able to make the decision, ask the right question, or spot the mistake

So every lesson goes **big picture first, then the parts, then how good teams do it in practice, then how to think about it for a small company**. Never teach syntax. Never list every option a tool has. If a detail would not change a decision a founder makes or a question a founder asks, leave it out.

They prefer pictures to paragraphs. Show, then say one or two sentences about what the picture shows. A lesson that reads like an article with illustrations has failed. A lesson that reads like a set of labelled diagrams with short connecting text has worked.

The gold standard is lesson `s01-l1` in `content/modules/s01.json`. Read it before you write. Match its ratio of figures to prose.

## Files

- Software: the map is `content/curriculum-software.json`, modules are `s01` to `s19`, files are `content/modules/s01.json` and so on.
- AI: the map is `content/curriculum-ai.json`, modules are `a01` to `a20`, files are `content/modules/a01.json` and so on.
- The maps are fixed. Each lesson must teach everything in its `covers` line.
- `docs/EXAMPLE.md` is the running example, a fictional company called Quillbay. Use it wherever a lesson needs a real system. Its numbers are fixed.
- Facts files in `docs/research/`: `software-cloud.md`, `security-compliance.md`, `ai-landscape.md`, `ai-engineering.md`, `ai-rules-safety.md`. They were checked against primary sources in December 2026. **Where they cover a point, they win over your memory.** Your own knowledge of AI models, prices, benchmarks, laws and cloud prices is probably out of date. Do not state a model name, a price, a date, a benchmark score, a market share or a legal requirement unless it is in a facts file. If the files are silent, teach the idea without the number, or use a clearly labelled example number.
- Glossary ids you may link are listed in `docs/GLOSSARY-IDS.md` (credit), `docs/GLOSSARY-SOFTWARE.md` and `docs/GLOSSARY-AI.md`. A lesson in either new school may link words from both new lists.
- Check with `node tools/validate.mjs s05` or `node tools/validate.mjs a05 a06`. It must end with `0 errors` and you should clear the warnings.

## A word that is missing from the glossary

Add it to your own module file, next to `lessons`:

```json
{ "id": "s05", "glossary": [ { "id": "signed-url", "term": "Signed link", "def": "A web address that works for a short time and proves the holder was allowed to fetch one file." } ], "viz": {}, "lessons": [] }
```

Ids are lower case with hyphens. Definitions are one or two plain sentences. Do not redefine a word that is already in a list.

## Lesson shape

| Field | Rule in these two schools |
|---|---|
| `big` | The one idea, 40 words at most |
| `blocks` | 8 to 18 blocks. **At least 3 visuals** (figures, worked examples, a simulator), at least 2 of them figures, of at least 2 different kinds. Most lessons should have 4 or 5 |
| prose | About 42 words for each minute of the lesson. The checker rejects under 55% or over 160% of that. An 8 minute lesson is about 340 words of prose. Stay near the target; do not pad |
| `p` blocks | 70 words at most here. Never three in a row |
| `terms` | 3 to 10 glossary ids used in the lesson |
| `quiz` | 3 or 4 questions that test a decision or a reading of a picture, never recall of a phrase. A good stem: "Quillbay sees X. What is the most likely cause?" or "Which of these would you ask the engineer?" |
| `practice` | One thing to do: draw something on paper, look something up in a tool they already use, or ask their own engineer a specific question and write down the answer |
| `deeper` | 0 to 3 links. Use only URLs that appear in a facts file |

Order that works: one short paragraph that poses the question, then a figure of the whole idea, then the parts (each with its own figure), then a `real` callout or case study, then a `think` callout that says how a founder should use this.

## More callout kinds

Besides `key`, `watch`, `job`, `rule` and `law`:

| `kind` | Shown as | Use |
|---|---|---|
| `real` | How real companies do it | A named practice or a case study with its source in a facts file |
| `now` | Where things stand now | A dated fact: "As of December 2026 ..." |
| `think` | How to think about it | The decision rule or question a founder takes away |

## More figure kinds

All the kinds in `docs/AUTHORING.md` still work. These are new, and they are the ones these schools lean on.

| Job | Kind | Fields |
|---|---|---|
| Who says what to whom, in order | `seq` | `actors: [{id, h, tone}]` (2 to 5, names of 3 words at most), `steps: [{from, to, x, dash}]` (2 to 12). `x` is 14 words at most. `dash: true` draws a reply as a dashed arrow. A step with no `to` (or `to` equal to `from`) is drawn as a note on that actor's line: work it does alone |
| An architecture: parts, the zones they sit in, the arrows between them | `graph` | As before, on a grid of up to 5 by 5, with up to 14 nodes, plus `zones: [{h, col, row, w, hgt, tone}]`. A zone is a dashed outline with a label, drawn around the cells from `col`,`row` across `w` columns and down `hgt` rows. Use zones for "the browser", "our cloud", "another company". Keep zones from overlapping. Arrow labels sit in the narrow gap between boxes: 12 characters at most ("queries", "HTTPS", "jobs") |
| A neural network | `net` | `layers: [{h, x, n, tone}]` (2 to 6). `n` is how many dots to draw, 1 to 8. `h` is 3 words at most, `x` 4 words at most (say the real size there: "768 units") |
| Points on two axes, or a map of meaning | `scatter` | `points: [{x, y, label, tone, big, quiet, note}]` (2 to 30), `xname`, `yname`, `xfmt`, `yfmt`, `xzero`, `yzero`, `legend: [{tone, label}]`, `links: [[0, 3]]` draws a dashed line between two points by position. `bare: true` hides the numbers, for an embedding map where only closeness matters. `quiet: true` hides one point's label |
| Text cut into pieces, the contents of a window, items in a queue | `chips` | `chips: ["The", " bank", " approved"]` or `[{x, tone, sub}]`, or `rows: [{h, x, chips}]` for up to 5 labelled rows. `sub` is a small number under the chip (a token id, a size). `join: true` packs chips tight |
| A request, a response, a query, a config file, a log line, a prompt | `code` | `lang` (a label such as "HTTP request"), `lines: [{x, note, tone}]` (2 to 18). Lines are 64 characters at most. At least one line carries a `note`. The reader is not learning to write this; they are learning to read it, so annotate the two to five lines that matter |
| A trend that grows by multiples | `line` with `"log": true` | Each gridline is ten times the one below. Say so in the caption. All values must be above zero |

Figure rules for these schools:

- Use `seq` whenever two or more parties exchange messages. Use `graph` with zones for every architecture. Do not describe a system in a paragraph when you can draw it.
- `anatomy` is still the kind for a real document or report read line by line: a cloud bill, a SOC 2 report page, a penetration test finding, a model card, a pricing page.
- A chart must show real numbers from a facts file, numbers from `docs/EXAMPLE.md`, or a clearly labelled example. Never invent a statistic.
- Across a module, use at least six different kinds.

## More number formats

`sig1`, `sig2`, `sig3` a plain number with a minus sign for negatives, such as -0.30 (use these for weights, scores and slopes, where brackets for a negative would confuse); `usd3` $0.003; `usd4` $0.0003; `compact` 1.2K, 3.4M, 5B; `tok` 200K tokens; `ms` 120 ms; `sec` 2.5 s; `mins` 45 min; `hrs` 1.5 hours; `gb` 50 GB or 2.5 TB (the value is in GB); `pct3` 99.999% (the value is a fraction).

## Simulators

A `widget` block mounts a full interactive model. Use one where the lesson is about that idea, at most one per lesson.

Software: `uptime` (nines to downtime, parts in a chain and side by side), `capacity` (users to requests a second to servers to dollars), `cacheSim` (hit rate against speed and database load), `queueSim` (arrivals against workers, the backlog over time), `latencyBudget` (where the time goes in one request), `cloudBill` (a monthly bill from its parts).

AI: `neuron` (one neuron with weights you can move), `gradient` (rolling downhill with a learning rate), `sampler` (temperature reshaping the next-token odds), `embeddingMap` (nearest neighbours on a map of meaning), `contextWindow` (what fills the window), `tokenCost` (tokens and prices to dollars), `evalThreshold` (precision and recall as a cut-off moves), `agentLoop` (an agent's steps one at a time).

For any other arithmetic, write a `calc` block. A `calc` block counts as a visual.

## Facts and dates

- Every fact that will age carries its date: "As of December 2026". Put fast-moving facts (model names, prices, market shares, benchmark records, law status) in a `now` callout or a table with a dated note, so they are easy to find and update. Keep the durable idea in the main text.
- Name real companies, products and standards where the facts files support it. That is how the reader learns the landscape. Be even-handed between vendors: describe, do not recommend one brand.
- Case studies of real outages, breaches and scaling stories must come from the facts files, with their dates.
- Laws and regulations: say what the rule requires and since when. This is teaching material, not legal advice.
- Security lessons are defensive. Explain how an attack works at the level needed to defend against it. No working exploit steps.
- Nothing about any real company's internal process beyond what its own public writing in the facts files says.

## Style reminders

All of `docs/AUTHORING.md`'s style rules apply: plain words, short sentences, second person, no em dashes or en dashes, no middle dots, no emoji, labels without closing periods, spell out a short form the first time in each lesson. Explain every technical word the first time it appears in a lesson, in the same sentence, even if it is in the glossary.

## Before you hand in

1. `node tools/validate.mjs <your module ids>` ends with `0 errors`, and warnings are cleared.
2. Every number ties to a facts file, to `docs/EXAMPLE.md`, or is a labelled example. Redo the arithmetic.
3. Every lesson teaches everything in its `covers` line.
4. Count the visuals in each lesson. Fewer than 4 in a 10 minute lesson is a sign to turn a paragraph into a figure.
5. Read each quiz question as the learner. Exactly one choice is right, and the right answer's position varies.
