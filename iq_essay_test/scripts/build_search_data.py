"""Build search/data.js (all 1,000 essays + marks + profiles) for the offline search page, search/index.html.
Run after rename_essays.py. Reads results/iq_scores.csv and essays/IQ<nnn>_<ID>.txt."""
import csv, json, os, re, statistics
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
T = f"{ROOT}/iq_essay_test"
rows = list(csv.DictReader(open(f"{T}/results/iq_scores.csv", encoding="utf-8")))
files = {}
for f in os.listdir(f"{T}/essays"):
    m = re.match(r"IQ(\d{3})_(E-[A-Z0-9]{5})\.txt$", f)
    if m: files[m.group(2)] = f
assert len(files) == len(rows) == 1000, (len(files), len(rows))
iqs = [int(r["iq"]) for r in rows]; totals = [int(r["total"]) for r in rows]
def expected(iq):   # same model-free baseline as the analysis: median mark of essays within +/-4 IQ points
    return statistics.median(t for i, t in zip(iqs, totals) if abs(i - iq) <= 4)
out = []
for r in rows:
    f = files[r["essay_id"]]
    text = open(f"{T}/essays/{f}", encoding="utf-8", errors="replace").read()
    iq, tot = int(r["iq"]), int(r["total"]); exp = expected(iq)
    out.append(dict(id=r["essay_id"], file=f, iq=iq, age=int(r["age"]), edu=r["education"], effort=r["effort"],
        interest=r["interest"], a=int(r["A_response"]), b=int(r["B_argument"]), c=int(r["C_evidence"]),
        d=int(r["D_structure"]), e=int(r["E_expression"]), total=tot, grade=r["grade"], comment=r["judge_comment"],
        words=len(text.split()), exp=exp, gap=round(tot - exp, 1), text=text))
data = dict(version=1, n=len(out), rows=out)
os.makedirs(f"{ROOT}/search", exist_ok=True)
with open(f"{ROOT}/search/data.js", "w", encoding="utf-8") as fh:
    fh.write("window.ESSAY_DATA = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029") + ";\n")
print("rows", len(out), "bytes", os.path.getsize(f"{ROOT}/search/data.js"))
