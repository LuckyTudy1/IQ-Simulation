# IQ vs essay marks: a blind-marked simulation of 1,000 exam scripts

> **Note:** this repository previously held the Passfield Stores website. That site was replaced by this experiment; it is still in git history (restore from commit `28d0d00`, or `git revert 467408f`).

## 🔎 [**Open the essay search engine**](https://htmlpreview.github.io/?https://github.com/LuckyTudy1/passfieldstores/blob/claude/passfield-stores-website-nbln38/search/essay-search-standalone.html)

Click the link above to search and read all 1,000 essays in your browser: no download or install. (It opens through the free *htmlpreview.github.io* viewer, which just displays this repo's [`essay-search-standalone.html`](search/essay-search-standalone.html); give it a few seconds to load.) Other ways to open it are in [Search the essays](#search-the-essays).

Everything here is **simulated**. No real people, scripts or IQ scores are involved. The experiment asks one question: *if 1,000 imaginary people with IQs from 1 to 140 all sat the same 75-minute essay exam, and every script was marked blind by a strict examiner who knew nothing about them, how closely would marks follow IQ?*

## The story in one page

**The setup.** One exam question for everyone: *"Technology has made human life better in almost every way that matters. To what extent do you agree?"* It is marked out of 50 across five criteria (response, argument, evidence, structure, written expression) with grade boundaries from U to A\*. A script (`iq_essay_test/exam/`) holds the question and the mark scheme word for word.

**The people.** A Python script with a fixed seed (42) drew 1,000 IQs, uniformly from 1 to 140, and gave each person a random ID such as `E-7K2QX` (nothing in the ID encodes IQ). Each person also got a light profile so people with the same IQ would not write identically: age (16–70), education level (loosely tied to IQ, with realistic noise, so there are bright early-leavers and average graduates, and capped by age), effort on the day (low / medium / high, about 20 / 55 / 25%) and interest in the topic. The IQ key was locked in a "sealed" file that the markers were never given.

**The writers.** Forty separate AI "writer" agents each wrote 25 essays, one file per person. Each was told to write exactly as that person would under exam conditions: IQ is the main driver of quality, the profile adds realistic noise (a bright but lazy person hands in something short; an average but keen person might write something solid), and each IQ band came with a rough guide, from "no meaningful output" at IQ 1–19 to "sophisticated, original framing" at IQ 130–140. Writers were told to use real error patterns and never to caricature, and never to mention IQ or the experiment inside an essay. They were not allowed to return essay text; essays live only in files.

**The checks.** Before marking, I confirmed all 1,000 files existed and scanned every one for leaks ("IQ", "intelligence quotient", "intellectual disability", "simulat", "profile", headers, metadata). Eleven essays used "profile" (social-media sense) or "intelligen-" (artificial intelligence); a review agent judged all eleven legitimate and none was changed. Median word counts by band came out as intended: 0, 5, 37, 162, 272, 360, 488, 598 and 767 words from the lowest band to the highest. A *new* shuffle (different from the writing order) set the marking order.

**The judges.** The markers were completely separate fresh agents that were only ever shown the exam question, the mark scheme, a calibration file and the scripts, never the IQ key, the profiles or what the experiment was testing. They were briefed as "an experienced, strict-but-fair examiner". First, a calibration examiner read 30 random scripts and picked 13 anchor scripts across the grade bands. Then 29 further examiners each marked about 35 scripts in order, reading the calibration notes first. To check consistency, at every 200 scripts the examiner also re-marked 5 earlier scripts blind (25 re-marks in all).

**The reveal.** Only after all 1,000 marks were in was the sealed key opened and joined to the marks. What came out is below: a very tight link between IQ and mark (r ≈ 0.97), a total floor effect at the bottom, a ceiling at the top, and effort that matters far more when it is missing than when it is abundant.

**The honest reading.** The writers were told that IQ drives quality, so a strong correlation is partly baked in. The result mostly shows that the writer-to-judge pipeline is internally consistent (the blind judge recovers the quality level the writer was asked for). It is **not** evidence about how real IQ relates to real exam performance. See *Caveats* at the end.

## The exam and mark scheme

| Criterion | Marks |
|---|---|
| A. Response to the question | 10 |
| B. Argument and evaluation | 15 |
| C. Evidence and examples | 10 |
| D. Structure and coherence | 8 |
| E. Written expression | 7 |
| **Total** | **50** |

Grade boundaries: **A\*** 44–50 · **A** 38–43 · **B** 32–37 · **C** 26–31 · **D** 20–25 · **E** 14–19 · **U** 0–13. Whole marks only; a blank or irrelevant script scores 0 on every criterion.

## Results

### Headline

- **Pearson r = 0.966, Spearman ρ = 0.969** between IQ and total mark (n = 1,000). IQ alone explains 93% of the variance in marks.
- Every criterion tracks IQ almost as tightly (r = 0.94–0.96); Evidence (C) and Structure (D) are the weakest links, Response (A) and Expression (E) the strongest.
- **Read this number with care: it is mostly a measure of the experiment's design, not of real people.** The writers were told that IQ is the main driver of quality and were given word-count and skill bands per IQ range; the judge then marked what was on the page. A near-perfect correlation shows the pipeline is internally consistent (the judge recovers the band the writer was asked to write in). It is not evidence about how real IQ relates to real essay marks. See "Caveats".

### Correlations

| Measure | Pearson | Spearman |
|---|---|---|
| A response | 0.964 | 0.965 |
| B argument | 0.958 | 0.965 |
| C evidence | 0.942 | 0.944 |
| D structure | 0.943 | 0.952 |
| E expression | 0.963 | 0.963 |
| total | 0.966 | 0.969 |

The correlation is strongest where the exam has a floor and ceiling to stretch across: the bottom third of IQs produce blank or near-blank scripts, which stretches the range. Restricting to the part of the range where scripts contain real argument:

| Subset | n | Pearson | Spearman |
|---|---|---|---|
| All | 1,000 | 0.966 | 0.969 |
| IQ ≥ 35 | 762 | 0.930 | 0.937 |
| IQ ≥ 50 | 669 | 0.903 | 0.910 |
| IQ ≥ 70 | 507 | 0.841 | 0.852 |
| IQ ≥ 100 | 295 | 0.670 | 0.722 |

Between IQ 50 and 140 the fitted slope is about 0.33 marks per IQ point (≈ 3.3 marks per 10 IQ points).

### Mark by IQ band

![IQ vs mark](iq_essay_test/results/iq_vs_mark.png)

| IQ band | n | mean /50 | median | SD | min | max |
|---|---|---|---|---|---|---|
| 1–19 | 131 | 0.0 | 0 | 0.1 | 0 | 1 |
| 20–34 | 107 | 2.9 | 3 | 1.1 | 0 | 7 |
| 35–49 | 93 | 8.1 | 9 | 3.1 | 0 | 17 |
| 50–69 | 162 | 19.8 | 20 | 4.5 | 4 | 29 |
| 70–84 | 116 | 26.6 | 27 | 4.2 | 17 | 37 |
| 85–99 | 96 | 31.7 | 32 | 4.6 | 22 | 43 |
| 100–114 | 110 | 36.2 | 37 | 4.7 | 20 | 45 |
| 115–129 | 110 | 40.7 | 41 | 3.6 | 28 | 47 |
| 130–140 | 75 | 44.8 | 46 | 3.1 | 28 | 48 |

Spread (SD) is smallest at the extremes (floor at 0, ceiling in the high 40s) and largest in the middle (IQ 50–114, SD ≈ 4.2–4.7), which is where effort, interest and education matter most.

#### Grades by IQ band (counts)

| IQ band | A* | A | B | C | D | E | U |
|---|---|---|---|---|---|---|---|
| 1–19 | 0 | 0 | 0 | 0 | 0 | 0 | 131 |
| 20–34 | 0 | 0 | 0 | 0 | 0 | 0 | 107 |
| 35–49 | 0 | 0 | 0 | 0 | 0 | 3 | 90 |
| 50–69 | 0 | 0 | 0 | 18 | 64 | 72 | 8 |
| 70–84 | 0 | 0 | 14 | 60 | 33 | 9 | 0 |
| 85–99 | 0 | 9 | 46 | 30 | 11 | 0 | 0 |
| 100–114 | 4 | 48 | 41 | 14 | 3 | 0 | 0 |
| 115–129 | 26 | 69 | 13 | 2 | 0 | 0 | 0 |
| 130–140 | 61 | 12 | 1 | 1 | 0 | 0 | 0 |

Overall: U 336, E 84, D 111, C 125, B 115, A 138, A* 91. Nobody below IQ 85 reached an A; A* first appears at IQ 105 and the top mark was 48/50 (never full marks).

#### Mean criterion mark by band

| IQ band | A /10 | B /15 | C /10 | D /8 | E /7 |
|---|---|---|---|---|---|
| 1–19 | 0.01 | 0.0 | 0.0 | 0.0 | 0.0 |
| 20–34 | 0.93 | 0.76 | 0.31 | 0.01 | 0.93 |
| 35–49 | 2.09 | 1.74 | 1.81 | 0.68 | 1.77 |
| 50–69 | 4.36 | 4.39 | 4.22 | 3.54 | 3.28 |
| 70–84 | 5.75 | 6.08 | 5.44 | 5.16 | 4.16 |
| 85–99 | 6.68 | 7.71 | 6.21 | 5.95 | 5.17 |
| 100–114 | 7.53 | 9.25 | 6.97 | 6.56 | 5.91 |
| 115–129 | 8.57 | 10.97 | 7.51 | 7.13 | 6.49 |
| 130–140 | 9.64 | 12.73 | 7.83 | 7.67 | 6.95 |

### Effort, interest, education and age at similar IQs

"Residual" below = total mark minus the median mark of all essays within ±4 IQ points, so it isolates the effect of the profile at a given IQ.

| Effort | n | mean residual (marks) |
|---|---|---|
| low | 204 | -3.27 |
| medium | 542 | +0.20 |
| high | 254 | +1.33 |

| Interest | n | mean residual |
|---|---|---|
| low | 327 | -1.08 |
| medium | 432 | -0.17 |
| high | 241 | +0.83 |

Mean total by effort within IQ band (IQ ≥ 70, where there is enough text to be affected):

| IQ band | low effort | medium | high effort |
|---|---|---|---|
| 70–84 | 23.0 | 27.1 | 28.4 |
| 85–99 | 27.2 | 32.3 | 33.9 |
| 100–114 | 29.8 | 37.3 | 38.4 |
| 115–129 | 37.6 | 41.6 | 41.9 |
| 130–140 | 42.1 | 45.5 | 45.9 |

Mean total by education within IQ band (blank = no one in that cell):

| IQ band | none | left early | GCSEs | A-levels | degree | postgrad |
|---|---|---|---|---|---|---|
| 70–84 | 28.5 | 23.0 | 25.6 | 27.5 | 27.4 | 30.3 |
| 85–99 |  | 28.5 | 28.7 | 31.4 | 33.0 | 33.3 |
| 100–114 |  | 33.0 | 32.6 | 34.8 | 36.2 | 38.6 |
| 115–129 |  | 39.0 | 38.8 | 38.8 | 40.0 | 41.6 |
| 130–140 |  |  | 46.0 | 43.5 | 44.1 | 45.0 |

Regression of total on IQ + effort + interest + education level (0–5) + age:

| Term | all (n=1,000) | IQ ≥ 70 (n=507) |
|---|---|---|
| IQ (per point) | +0.341 | +0.262 |
| effort medium (vs low) | +3.66 | +4.55 |
| effort high (vs low) | +4.76 | +6.09 |
| interest medium (vs low) | +1.07 | +1.51 |
| interest high (vs low) | +2.05 | +2.98 |
| education (per level) | +1.02 | +1.40 |
| age (per year) | +0.000 | -0.004 |

R² rises only from 0.933 (IQ alone) to 0.950 with the whole profile.

- **Effort is asymmetric.** Low effort costs about 3.5–7.5 marks against medium effort at the same IQ (IQ ≥ 100 mean: low 36.3, medium 41.0, high 41.4), whereas high effort adds only 0.3–1.6 marks over medium. Under-delivering is far costlier than over-delivering, partly because a diligent writer is capped by ability and by the ceiling.
- **Interest** is worth about +1 to +1.5 marks (medium) and +2 to +3 marks (high) vs low.
- **Education** adds roughly one mark per level at fixed IQ and effort (postgrad vs left-school-early is about +3 to +6 marks within the 85–129 bands). Education also tracks IQ in the key, so its raw gap overstates its independent effect.
- **Age** has no effect.

### The 10 biggest surprises (largest gap between mark and IQ-expected mark)

| # | essay | IQ | profile | mark | expected | gap | judge comment |
|---|---|---|---|---|---|---|---|
| 1 | E-VXSN7 | 138 | age 66, degree, effort low, interest low | 28 (C) | 46 | -18 | Clear agreeing position with reservations; relevant examples in entertainment, news and elderly care, but short and reasoning fairly simple. |
| 2 | E-AQL06 | 65 | age 60, left school early, effort low, interest medium | 4 (U) | 22 | -18 | Brief agreement citing a few everyday conveniences; on topic but undeveloped, no counter-argument and no structure. |
| 3 | E-3M3FQ | 106 | age 56, degree, effort low, interest low | 20 (D) | 37 | -17 | Short four-area response with simple good and bad points and general examples; basic structure, conclusion states mixed view only. |
| 4 | E-MSTP3 | 111 | age 18, A-levels, effort low, interest low | 21 (D) | 38 | -17 | Clear but informal mixed-bag position over three areas with simple balanced points and general examples; undeveloped reasoning and frequent errors. |
| 5 | E-73UAA | 114 | age 42, GCSEs, effort low, interest medium | 25 (D) | 38 | -13 | Short but clear intro, two areas with a specific workplace example and some balance; reasoning stays simple and conclusion is generic. |
| 6 | E-5YHP5 | 131 | age 68, postgrad, effort low, interest high | 32 (B) | 45 | -13 | Opens by questioning the neatness of the statement, handles environment and shopping with counter-points; health under-developed and examples fairly general. |
| 7 | E-4EOYF | 59 | age 41, A-levels, effort low, interest medium | 5 (U) | 18 | -13 | Very brief disagreement supported by one personal anecdote and a passing remark on cars; barely developed, no structure, errors throughout. |
| 8 | E-J0N06 | 125 | age 68, degree, effort low, interest low | 29 (C) | 42 | -13 | Short but clear partial agreement with specific generational examples across care and travel; counterpoints noted though weighing is brief. |
| 9 | E-JA0BO | 85 | age 37, degree, effort high, interest medium | 40 (A) | 29 | +11 | Balanced, well-evidenced across communication, food and social media; personal and green revolution examples drive points, with some weighing and a qualified verdict on what matters. |
| 10 | E-DMRKS | 110 | age 33, postgrad, effort low, interest low | 27 (C) | 38 | -11 | Three areas with some counter-points and relevant examples; position mixed and clear but weighing is thin and tone is casual. |

Nine of the ten are **low-effort** scripts from able writers marked far below their IQ peers (short, plain, under-developed). The one positive surprise in the top ten (ninth) is E-JA0BO: IQ 85, degree, high effort, scoring 40 (an A) against ~29 expected. Strong positive residuals (E-JA0BO +11, E-F93AX +10, E-GZGU9 +9) all belong to high-effort writers.

### Zero scores

- **139 essays scored 0** on every criterion.
- IQ range of the zeros: 1–35. By band: 1–19: 130 of 131 (the one non-zero was a stray character scoring 1), 20–34: 8 of 107, 35–49: 1 of 93; none at IQ 50 or above.
- Zeros at IQ ≥ 20 (judged to contain nothing relevant): E-R0FM2 (IQ 21), E-485W6 (IQ 22), E-EMU52 (IQ 22), E-PPQNO (IQ 22), E-4B9UO (IQ 23), E-Y3X80 (IQ 24), E-CYZ7S (IQ 27), E-W7SFQ (IQ 33), E-PJ1TV (IQ 35).
- In practice the exam cannot tell IQ 1 from IQ 34: both bands score ≈ 0–3 (means 0.0 and 2.9).

### Judge drift (consistency re-marks)

Five earlier scripts were re-marked blind at each of the five checkpoints (positions ~200, 400, 600, 800, 1000; 25 re-marks in all). Full table is appended to `marks/calibration.md`.

- Mean difference (re-mark − original): **+0.04 marks**; mean absolute difference **1.56 marks**; 23 of 25 within ±3.
- **Two differences exceeded 3 marks**, both with the re-mark higher: E-8WAVA (28 → 33, +5, checkpoint 600) and E-PTHDP (30 → 36, +6, checkpoint 800). Four more were exactly ±3.
- No systematic drift up or down across the run; the noise is of the size you'd expect from different examiners on borderline C/B scripts. Original marks were kept.

### Caveats

1. **Circularity.** The writer was instructed to make quality track IQ (with word-count bands), so a high correlation is largely built in. The result tests simulation consistency plus the judge's ability to read quality, not the real IQ–achievement link.
2. **Floor and ceiling.** About 24% of scripts (IQ < 35) are blank or a few words, which inflates r. Among IQ ≥ 100 the correlation falls to 0.67.
3. **Uniform IQ 1–140** is not a population distribution (it over-represents very low and very high IQs).
4. **Effort and interest effects** reflect how the writers were told to treat those fields; they are not independent empirical estimates.
5. **Judge calibration** had few anchors at the top (random 30-script sample), so top-band marks lean more on the mark-scheme descriptors.
6. LLM writers and LLM judges likely share stylistic assumptions about what "good" and "weak" writing look like, which can make the judge's ranking unusually easy to recover.

## How it was done, step by step

1. **Setup** (`iq_essay_test/scripts/setup_writers.py`, seed 42): 1,000 IQs and random IDs, profiles, shuffled rows saved to `_sealed/writers.csv`. Loose per-person nudges (stance, three possible topics, an opening style) were added to the writer batch files to stop essays converging on the same openings, and writers were told lower bands could ignore them.
2. **Phase 1, writing:** 40 writer agents × 25 essays in parallel, resumable (skip any ID whose file exists).
3. **Phase 1 check:** file count, leak scan, new marking order (`marks/order.txt`; only 2 of 1,000 positions coincide with the writing order).
4. **Phase 2, calibration:** 30 random scripts read by one fresh examiner, producing `marks/calibration.md` (13 anchors; few at the very top).
5. **Phase 2, marking:** 29 fresh examiners (14 batches of 35, 15 of 34), run in parallel. Each wrote its own `marks/parts/part_NN.csv`, which I merged into `marks/marks.csv` in order.txt order and validated: every ID once, sub-scores in range, totals equal to the sum of the criteria. One grade label inconsistent with its total (the judge wrote U for a total in the 14–19 range) was corrected from the boundaries; 25 comments run a few words over the 25-word limit and were left as written. No marks were altered.
6. **Phase 2, drift check:** 25 blind re-marks (5 at each of 5 checkpoints); results logged in `marks/calibration.md`.
7. **Phase 3, unblinding and analysis** (`scripts/analyse.py`): joined key and marks, correlations, band tables, effort/education analysis, surprises, zeros, chart.

## Repository map

```
iq_essay_test/
  exam/            question.md, mark_scheme.md
  essays/          1,000 essays, one .txt per person, named IQ<nnn>_<ID>.txt (e.g. IQ087_E-7K2QX.txt); essay text only
  marks/           marks.csv (judge output), calibration.md (anchors + drift log),
                   order.txt (marking order), parts/ remarks/ batches/ (working files)
  _sealed/         writers.csv = the IQ key (opened only after marking), writer_hints.csv
  _writer_batches/ the 40 writer input files and the writer rules
  results/         iq_scores.csv / iq_scores.md (all 1,000 rows, sorted by IQ),
                   report.md (full analysis), iq_vs_mark.png (chart), chat_list.txt
  scripts/         setup_writers.py, make_order.py, merge_marks.py, analyse.py,
                   rename_essays.py, build_search_data.py, make_standalone.py, search_essays.py (CLI)
search/            index.html + data.js (search engine), essay-search-standalone.html (same thing in one file)
index.html         redirects to search/ when served as a website
```

The full table of every essay (ID, IQ, profile, five criterion marks, total, grade, judge comment) is in [`iq_essay_test/results/iq_scores.md`](iq_essay_test/results/iq_scores.md) and as CSV in [`iq_essay_test/results/iq_scores.csv`](iq_essay_test/results/iq_scores.csv).

## Search the essays

**Three ways to open the search engine**

0. **Click and use (no download):** [open the search engine in your browser](https://htmlpreview.github.io/?https://github.com/LuckyTudy1/passfieldstores/blob/claude/passfield-stores-website-nbln38/search/essay-search-standalone.html). It is shown through the free htmlpreview.github.io viewer; if that service is ever down, use one of the options below.
1. **Download one file (easiest):** open [`search/essay-search-standalone.html`](search/essay-search-standalone.html) on GitHub, click the **Download raw file** button (the down-arrow icon, top right of the file view), then double-click the downloaded file. It is self-contained and works offline.
2. **Download the whole repo:** green **Code** button, **Download ZIP**, unzip, open `search/index.html`.
3. **As a website (GitHub Pages):** if Pages is switched on (repo **Settings → Pages → Deploy from a branch → branch `claude/passfield-stores-website-nbln38`, folder `/ (root)`**), the search runs at <https://luckytudy1.github.io/passfieldstores/>. Viewing `index.html` in GitHub's normal file view only shows its source code, which is why Pages or a download is needed.

Open [`search/index.html`](search/index.html) in a browser (download or clone the repo, then double-click it; it works offline, no server needed, and `data.js` must sit next to it). It holds all 1,000 essays and their marks.

- **Search box:** words (all must appear), `"exact phrase"`, `phone OR mobile`, `-exclude`, wildcards (`tech*`, `wom?n`), an optional typo-tolerant mode (the essays contain real misspellings) and a choice of whole-word / word-start / anywhere matching. Search essay text, judge comments, and/or the ID and file name (`E-7K2QX`, `IQ087`).
- **Field filters in the box:** `iq:80..100`, `iq:>=120`, `total:>40`, `grade:A*`, `grade:A,B`, `-grade:U`, `edu:degree`, `effort:low`, `interest:high`, `age:30..40`, `words:0`, `words:<50`, `gap:<-8`, and per-criterion `response:>=8`, `argument:<5`, `evidence`, `structure`, `expression`.
- **Side panel:** IQ range and band chips, mark range, grade / education / effort / interest checkboxes, age, word count (with *empty* / *short* / *long* presets), criterion ranges, and a "much lower / higher than IQ peers" gap filter.
- **Sorting:** IQ, total, any single criterion, mark vs IQ-expected, surprise size, word count, age, ID or file name, ascending or descending, or best match first when you are searching text.
- **Results:** live count, mean/median mark, grade distribution and an IQ-vs-mark scatter that highlights the current results; highlighted snippets; click a row for the full essay, criterion bars, the judge's comment and previous / next (arrow keys); CSV and JSON export; your search is kept in the URL so it can be bookmarked; press `/` to focus the search box.

Command line equivalent (prints metadata only, never essay text):

```bash
python3 iq_essay_test/scripts/search_essays.py --iq 100-114 --grade A,B --sort total --desc --limit 10
python3 iq_essay_test/scripts/search_essays.py --text "social media" --effort low
```

`gap` = total mark minus the median mark of all essays within ±4 IQ points (negative = marked lower than IQ peers). `build_search_data.py` regenerates `search/data.js` from the results and essays.

**File names:** while writing and marking, the essay files were named by random ID only (`E-7K2QX.txt`), so the judges could not see IQ. After marking and unblinding, `scripts/rename_essays.py` renamed them to `IQ<nnn>_<ID>.txt`. The ID is the serial code and links every file to its row in the results.

## Reproducing it

The IQ/profile draw, the order, the merge and the analysis are deterministic scripts and rerun exactly. The essays and marks come from AI agents, so re-running the writer and judge phases will give different essays and slightly different marks.

## Notes on privacy and publication

This repository is public. The "sealed" IQ key and all simulated essays are therefore public too. They are fictional, but "sealed" now only means that the judges never saw the key during the experiment.
