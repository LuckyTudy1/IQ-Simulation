# IQ vs blind-marked essay score: results report

*1,000 simulated candidates (assigned IQ 1–140, uniform), one 75-minute essay question, written by writer sub-agents and marked blind by fresh judge sub-agents against a 50-mark scheme. The IQ key was opened only after all marking was finished.*

## Headline

- **Pearson r = 0.966, Spearman ρ = 0.969** between IQ and total mark (n = 1,000). IQ alone explains 93% of the variance in marks.
- Every criterion tracks IQ almost as tightly (r = 0.94–0.96); Evidence (C) and Structure (D) are the weakest links, Response (A) and Expression (E) the strongest.
- **Read this number with care: it is mostly a measure of the experiment's design, not of real people.** The writers were told that IQ is the main driver of quality and were given word-count and skill bands per IQ range; the judge then marked what was on the page. A near-perfect correlation shows the pipeline is internally consistent (the judge recovers the band the writer was asked to write in). It is not evidence about how real IQ relates to real essay marks. See "Caveats".

## Correlations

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

## Mark by IQ band

![IQ vs mark](iq_vs_mark.png)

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

### Grades by IQ band (counts)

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

### Mean criterion mark by band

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

## Effort, interest, education and age at similar IQs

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

## The 10 biggest surprises (largest gap between mark and IQ-expected mark)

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

## Zero scores

- **139 essays scored 0** on every criterion.
- IQ range of the zeros: 1–35. By band: 1–19: 130 of 131 (the one non-zero was a stray character scoring 1), 20–34: 8 of 107, 35–49: 1 of 93; none at IQ 50 or above.
- Zeros at IQ ≥ 20 (judged to contain nothing relevant): E-R0FM2 (IQ 21), E-485W6 (IQ 22), E-EMU52 (IQ 22), E-PPQNO (IQ 22), E-4B9UO (IQ 23), E-Y3X80 (IQ 24), E-CYZ7S (IQ 27), E-W7SFQ (IQ 33), E-PJ1TV (IQ 35).
- In practice the exam cannot tell IQ 1 from IQ 34: both bands score ≈ 0–3 (means 0.0 and 2.9).

## Judge drift (consistency re-marks)

Five earlier scripts were re-marked blind at each of the five checkpoints (positions ~200, 400, 600, 800, 1000; 25 re-marks in all). Full table is appended to `marks/calibration.md`.

- Mean difference (re-mark − original): **+0.04 marks**; mean absolute difference **1.56 marks**; 23 of 25 within ±3.
- **Two differences exceeded 3 marks**, both with the re-mark higher: E-8WAVA (28 → 33, +5, checkpoint 600) and E-PTHDP (30 → 36, +6, checkpoint 800). Four more were exactly ±3.
- No systematic drift up or down across the run; the noise is of the size you'd expect from different examiners on borderline C/B scripts. Original marks were kept.

## Method and judgement calls

- **Writers:** 40 fresh agents × 25 essays; each given the question, its 25 profile rows (IQ, age, education, effort, interest) and the writer rules. I added three loose, ignorable per-person nudges (stance, three possible areas, an opening style, in `_sealed/writer_hints.csv`) to stop 1,000 essays converging on the same openings; writers were told lower bands could ignore them.
- **Education vs age:** drawn from IQ + noise (SD 1.0), then capped by age (nobody under 18 has more than GCSEs, under 21 more than A-levels, under 23 no postgrad).
- **Leak scan:** zero hits for "IQ", "intelligence quotient", "intellectual disability", "simulat", headers or metadata. Eleven essays used "profile" (social-media sense) or "intelligen-" (artificial intelligence); a review agent judged all 11 legitimate and changed none.
- **Order:** new shuffle in `marks/order.txt` (only 2 of 1,000 positions coincide with writing order).
- **Calibration:** one fresh judge read 30 random scripts (no IQ info) and wrote 13 anchors. The random sample contained only two A*-standard scripts (best anchor 46/50) and none near the very top, so the A*/A boundary guidance is partly derived from the scheme.
- **Marking:** 29 fresh judge agents (14 × 35, 15 × 34), run in parallel rather than strictly sequentially. To avoid concurrent writes to one file, each wrote `marks/parts/part_NN.csv` and I merged them into `marks/marks.csv` in order.txt order. Validation: all 1,000 present once, sub-scores in range, totals equal the sum of criteria. One grade label inconsistent with its total (E-GYU6Y: judge wrote U for a 14–19 total) was corrected from the boundaries; 25 comments run a few words over the 25-word limit and were left as written.
- **Drift re-marks:** the re-mark judges were told to mark afresh; originals were in separate files they were told not to open. Re-marks were chosen from non-anchor scripts with ≥ 100 words (blank scripts re-marking would show nothing).

## Caveats

1. **Circularity.** The writer was instructed to make quality track IQ (with word-count bands), so a high correlation is largely built in. The result tests simulation consistency plus the judge's ability to read quality, not the real IQ–achievement link.
2. **Floor and ceiling.** About 24% of scripts (IQ < 35) are blank or a few words, which inflates r. Among IQ ≥ 100 the correlation falls to 0.67.
3. **Uniform IQ 1–140** is not a population distribution (it over-represents very low and very high IQs).
4. **Effort and interest effects** reflect how the writers were told to treat those fields; they are not independent empirical estimates.
5. **Judge calibration** had few anchors at the top (random 30-script sample), so top-band marks lean more on the mark-scheme descriptors.
6. LLM writers and LLM judges likely share stylistic assumptions about what "good" and "weak" writing look like, which can make the judge's ranking unusually easy to recover.
