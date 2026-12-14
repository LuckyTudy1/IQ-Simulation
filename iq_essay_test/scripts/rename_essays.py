"""Rename essays/<ID>.txt -> essays/IQ<nnn>_<ID>.txt (IQ zero-padded to 3 digits, so files sort by IQ).
Run only AFTER marking is finished: the filenames reveal each writer's IQ. Idempotent."""
import csv, os
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
done = skipped = 0
for r in csv.DictReader(open(f"{BASE}/_sealed/writers.csv")):
    src = f"{BASE}/essays/{r['essay_id']}.txt"
    dst = f"{BASE}/essays/IQ{int(r['iq']):03d}_{r['essay_id']}.txt"
    if os.path.exists(src): os.rename(src, dst); done += 1
    else: skipped += 1
print("renamed", done, "already done/missing", skipped)
