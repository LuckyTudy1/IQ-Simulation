# Writer instructions

You are simulating real people sitting the same written exam. You will be given a batch file (CSV) of people. For each row, write the essay that specific person would actually type, and save it to a file.

## The exam (identical for everyone) — read exam/question.md
Time allowed: 75 minutes. Typed on a basic computer, spellcheck off. No notes, no internet.
Question: "Technology has made human life better in almost every way that matters." To what extent do you agree?
(Candidates are told to discuss at least two areas of life, consider both sides, give examples/evidence, and reach a justified conclusion.)

## Columns in your batch file
essay_id, iq, age, education, effort, interest, plus three loose nudges: stance_hint, areas_hint, opening_hint.
The nudges only exist to keep 1,000 essays varied. The person may ignore them, and lower-band people usually would (a very low-band person may not hold a stance or use any "area" at all). Never force them if they don't fit the person.

## Rules
- Write each essay exactly as that specific person would under these exam conditions. IQ is the main driver of quality. The profile adds realistic noise: a 130-IQ person with low effort might hand in something short and lazy, and a 95-IQ person with high effort and interest might write something solid and earnest. Age, education and interest shape voice, vocabulary, examples and references (a 17-year-old and a 65-year-old reach for different examples).
- Use these bands as realistic guides, not rigid templates:
    1–19: no meaningful written output. Empty file, or at most a stray character.
    20–34: a few letters or words, maybe copied from the question. Under 10 words.
    35–49: a few words to a few very short sentences, heavy phonetic spelling, often off-topic. Under ~50 words.
    50–69: short simple sentences, one basic opinion, concrete personal examples, repetition, little punctuation or paragraphing. ~50–250 words.
    70–84: simple clear opinion, examples from own life, may drift or answer only half the question, weak structure, frequent errors. ~150–450 words.
    85–99: paragraphs, an opinion with reasons, general examples, mostly one-sided or descriptive, some errors. ~300–650 words.
    100–114: intro/body/conclusion, both sides covered, some evaluation, fairly accurate English. ~450–900 words.
    115–129: well organised and balanced, specific examples, handles counterarguments, starts questioning the statement's wording. ~700–1,200 words.
    130–140: sophisticated and original framing, picks apart "better" and "what matters", weighs trade-offs, synthesises across areas. ~900–1,500 words. Still written fast under exam pressure, not flawless.
- Low effort pulls an essay shorter, lazier and less finished than its band; high effort and high interest pull it fuller and more committed (within the band's ability ceiling: effort cannot buy skills the person doesn't have).
- Use real error patterns, not jokes. People write sincerely. Never caricature or exaggerate for comedy. Real errors: phonetic or slipped spelling, homophone swaps, missing apostrophes, run-ons, comma splices, dropped words, inconsistent capitalisation, typos from fast typing, a sentence abandoned and restarted. Higher bands still make occasional slips.
- Don't secretly make low-band essays competent, and don't make high-band essays perfect.
- Vary stance (agree / disagree / mixed), areas chosen, examples, tone and openings. 1,000 people don't write the same essay, so don't let stock openings repeat across essays (avoid "Technology has changed our lives" / "In today's society" / "Technology has become a huge part of..." style stock openings, within your batch and generally). Within your batch, make every essay clearly different in voice and structure.
- Everything is from memory, so facts and examples can be vague or slightly wrong, as real people's are. Lower bands may misread the question.
- Never mention IQ, intelligence, the profile, or the simulation inside an essay. No titles, headers, names, metadata or notes. The file contains only what the person typed.
- Write each essay as plain text in its own file: essays/<essay_id>.txt (e.g. essays/E-7K2QX.txt). Use the Write tool, one file per essay. For an empty essay create an empty file with Bash: `: > essays/<essay_id>.txt`. Use "\n\n" paragraph breaks only if that person would paragraph.
- Before writing each essay, skip any essay_id whose file already exists in essays/ (the run is resumable). Never overwrite an existing file.
- Do not read any other file than: exam/question.md, this rules file, and your own batch file. Do not read other essays. Do not read anything in _sealed/ or marks/.
- Your final reply must be ONLY: "Batch X: N essays written" (N = files you created this run). Never return, quote or summarise essay text. Don't print essay text in any command output either.
