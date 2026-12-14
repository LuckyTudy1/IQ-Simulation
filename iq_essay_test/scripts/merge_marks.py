import csv, os, glob
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
order = open(f"{BASE}/marks/order.txt").read().split()
cols = ["essay_id","A_response","B_argument","C_evidence","D_structure","E_expression","total","grade","comment"]
mx = dict(A_response=10,B_argument=15,C_evidence=10,D_structure=8,E_expression=7)
def grade(t): return "A*" if t>=44 else "A" if t>=38 else "B" if t>=32 else "C" if t>=26 else "D" if t>=20 else "E" if t>=14 else "U"
def load(path):
    out = {}
    for r in csv.reader(open(path, newline="", encoding="utf-8")):
        if not r or r[0] == "essay_id": continue
        r = r[:8] + [",".join(r[8:])] if len(r) > 9 else r
        if len(r) < 9: r += [""]*(9-len(r))
        out.setdefault(r[0], dict(zip(cols, r)))
    return out
marks = {}
for p in sorted(glob.glob(f"{BASE}/marks/parts/part_*.csv")):
    for k, v in load(p).items(): marks.setdefault(k, v)
issues = []
rows = []
for i in order:
    if i not in marks: issues.append((i, "missing")); continue
    r = marks[i]
    try:
        for c in mx:
            r[c] = int(r[c])
            if not 0 <= r[c] <= mx[c]: issues.append((i, f"{c} out of range {r[c]}"))
        s = sum(r[c] for c in mx)
        if int(r["total"]) != s: issues.append((i, f"total {r['total']} != sum {s}, corrected")); 
        r["total"] = s
        if r["grade"] != grade(s): issues.append((i, f"grade {r['grade']} != {grade(s)}, corrected"))
        r["grade"] = grade(s)
        r["comment"] = r["comment"].strip().strip('"')
        if len(r["comment"].split()) > 25: issues.append((i, "comment >25 words"))
        rows.append(r)
    except Exception as e:
        issues.append((i, f"parse error {e}"))
with open(f"{BASE}/marks/marks.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=cols, quoting=csv.QUOTE_MINIMAL); w.writeheader(); w.writerows(rows)
print("rows:", len(rows), "unique:", len({r['essay_id'] for r in rows}), "extra ids not in order:", len(set(marks) - set(order)))
print("issues:", len(issues))
for x in issues[:30]: print(x)
