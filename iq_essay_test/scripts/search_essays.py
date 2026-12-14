#!/usr/bin/env python3
"""Command-line search over the IQ essay results (metadata + optional text search).

Examples (run from anywhere):
  python3 iq_essay_test/scripts/search_essays.py --iq 100-114 --grade A,B --sort total --desc --limit 10
  python3 iq_essay_test/scripts/search_essays.py --text "social media" --effort low
  python3 iq_essay_test/scripts/search_essays.py --id 7K2QX
  python3 iq_essay_test/scripts/search_essays.py --gap-max -8 --count
  python3 iq_essay_test/scripts/search_essays.py --words 0-0 --csv > empty.csv

Prints metadata and the judge's comment only. Essay text is searched but never printed.
"""
import argparse, csv, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ESS = ROOT / "essays"

def rng(s):
    if s is None: return (None, None)
    m = re.fullmatch(r"\s*(-?\d+(?:\.\d+)?)?\s*[-:..]{1,2}\s*(-?\d+(?:\.\d+)?)?\s*", s) if re.search(r"\d\s*(-|:|\.\.)", s) else None
    if m: return (float(m.group(1)) if m.group(1) else None, float(m.group(2)) if m.group(2) else None)
    return (float(s), float(s))

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--iq"); ap.add_argument("--total"); ap.add_argument("--age"); ap.add_argument("--words")
    ap.add_argument("--gap-min", type=float); ap.add_argument("--gap-max", type=float)
    ap.add_argument("--grade"); ap.add_argument("--edu"); ap.add_argument("--effort"); ap.add_argument("--interest")
    ap.add_argument("--id", help="substring of essay ID or file name")
    ap.add_argument("--text", action="append", default=[], help="word/phrase that must appear (repeatable, case-insensitive)")
    ap.add_argument("--not-text", action="append", default=[], help="word/phrase that must NOT appear")
    ap.add_argument("--in-comment", action="store_true", help="--text also matches the judge comment")
    ap.add_argument("--sort", default="iq", choices=["iq","total","gap","words","age","id","a","b","c","d","e"])
    ap.add_argument("--desc", action="store_true"); ap.add_argument("--limit", type=int, default=25)
    ap.add_argument("--count", action="store_true"); ap.add_argument("--csv", action="store_true")
    a = ap.parse_args()

    rows = list(csv.DictReader(open(ROOT / "results/iq_scores.csv", encoding="utf-8")))
    files = {p.name.split("_", 1)[1][:-4]: p for p in ESS.glob("IQ*_*.txt")}
    medians = {}
    def exp(iq):
        if iq not in medians:
            t = sorted(int(r["total"]) for r in rows if abs(int(r["iq"]) - iq) <= 4)
            n = len(t); medians[iq] = t[n//2] if n % 2 else (t[n//2-1] + t[n//2]) / 2
        return medians[iq]
    sets = lambda v: {x.strip().lower() for x in v.split(",")} if v else None
    G, E, F, I = sets(a.grade), sets(a.edu), sets(a.effort), sets(a.interest)
    def inr(v, r):
        lo, hi = r; return (lo is None or v >= lo) and (hi is None or v <= hi)
    R_iq, R_t, R_age, R_w = rng(a.iq), rng(a.total), rng(a.age), rng(a.words)
    out = []
    for r in rows:
        iq, tot, age = int(r["iq"]), int(r["total"]), int(r["age"])
        f = files[r["essay_id"]]; txt = f.read_text(encoding="utf-8", errors="replace")
        words = len(txt.split()); gap = tot - exp(iq)
        if not (inr(iq, R_iq) and inr(tot, R_t) and inr(age, R_age) and inr(words, R_w)): continue
        if a.gap_min is not None and gap < a.gap_min: continue
        if a.gap_max is not None and gap > a.gap_max: continue
        if G and r["grade"].lower() not in G: continue
        if E and r["education"].lower() not in E: continue
        if F and r["effort"].lower() not in F: continue
        if I and r["interest"].lower() not in I: continue
        if a.id and a.id.lower() not in f.name.lower(): continue
        hay = txt.lower() + ("\n" + r["judge_comment"].lower() if a.in_comment else "")
        if any(t.lower() not in hay for t in a.text) or any(t.lower() in hay for t in a.not_text): continue
        out.append(dict(file=f.name, iq=iq, total=tot, grade=r["grade"], gap=gap, words=words, age=age, edu=r["education"],
                        effort=r["effort"], interest=r["interest"], id=r["essay_id"], a=int(r["A_response"]), b=int(r["B_argument"]),
                        c=int(r["C_evidence"]), d=int(r["D_structure"]), e=int(r["E_expression"]), comment=r["judge_comment"]))
    out.sort(key=lambda x: (x[a.sort], x["iq"], x["id"]), reverse=a.desc)
    if a.count: print(len(out)); return
    shown = out if a.csv else out[:a.limit]
    if a.csv:
        w = csv.writer(sys.stdout); w.writerow(["file","iq","total","grade","gap","words","age","education","effort","interest","comment"])
        for x in shown: w.writerow([x["file"],x["iq"],x["total"],x["grade"],x["gap"],x["words"],x["age"],x["edu"],x["effort"],x["interest"],x["comment"]])
        return
    for x in shown:
        print(f'{x["file"]:<24} IQ {x["iq"]:>3}  {x["total"]:>2}/50 {x["grade"]:<2} gap {x["gap"]:+5.1f}  {x["words"]:>4}w  age {x["age"]} {x["edu"]}, effort {x["effort"]}, interest {x["interest"]}')
    print(f"-- {len(shown)} shown of {len(out)} matches")

if __name__ == "__main__":
    main()
