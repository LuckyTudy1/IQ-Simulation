"""Create marks/order.txt (a NEW shuffle, different from writing order) and judge batch lists + calibration sample."""
import csv, random, os
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ids = [r["essay_id"] for r in csv.DictReader(open(f"{BASE}/_sealed/writers.csv"))]   # writing order
rng = random.Random(1001)
order = ids[:]
while order == ids or sum(a == b for a, b in zip(order, ids)) > 20:
    rng.shuffle(order)
open(f"{BASE}/marks/order.txt", "w").write("\n".join(order) + "\n")
# calibration sample: 30 random essays
cal = rng.sample(order, 30)
open(f"{BASE}/marks/_calibration_sample.txt", "w").write("\n".join(cal) + "\n")
# 29 marking batches (14 of 35, 15 of 34), in order.txt order
sizes = [35]*14 + [34]*15
assert sum(sizes) == 1000
pos = 0
os.makedirs(f"{BASE}/marks/batches", exist_ok=True)
for b, s in enumerate(sizes, 1):
    open(f"{BASE}/marks/batches/batch_{b:02d}.txt", "w").write("\n".join(order[pos:pos+s]) + "\n"); pos += s
print("order written; same-position matches with writing order:", sum(a == b for a, b in zip(order, ids)))
