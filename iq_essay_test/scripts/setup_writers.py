"""Reproducible (seed 42) generation of the 1,000 writers and the writer batch files.
Writes _sealed/writers.csv (the IQ key) and _writer_batches/batch_NN.csv (writer-only inputs)."""
import random, csv, os, string
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rng = random.Random(42)
N = 1000
EDU = ["none", "left school early", "GCSEs", "A-levels", "degree", "postgrad"]

iqs = [rng.randint(1, 140) for _ in range(N)]          # uniform integers 1..140 inclusive

ids, seen = [], set()
alphabet = string.ascii_uppercase + string.digits
while len(ids) < N:
    i = "E-" + "".join(rng.choice(alphabet) for _ in range(5))
    if i not in seen:
        seen.add(i); ids.append(i)

def education(iq, age):
    # latent score: IQ-driven plus substantial real-world noise (bright early leavers, average graduates)
    z = (iq - 70) / 25.0 + rng.gauss(0, 1.0) - (0.25 if age > 50 else 0)
    cuts = [-1.7, -0.9, 0.0, 0.7, 1.5]
    lvl = sum(z > c for c in cuts)
    # age feasibility: nobody has a degree at 17
    cap = 2 if age < 18 else 3 if age < 21 else 4 if age < 23 else 5
    return EDU[min(lvl, cap)]

def pick(weights):
    r, acc = rng.random(), 0.0
    for k, w in weights:
        acc += w
        if r < acc: return k
    return weights[-1][0]

rows = []
for iq, i in zip(iqs, ids):
    age = rng.randint(16, 70)
    rows.append(dict(essay_id=i, iq=iq, age=age, education=education(iq, age),
                     effort=pick([("low", .20), ("medium", .55), ("high", .25)]),
                     interest=pick([("low", .30), ("medium", .45), ("high", .25)])))
rng.shuffle(rows)
os.makedirs(f"{BASE}/_sealed", exist_ok=True)
with open(f"{BASE}/_sealed/writers.csv", "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)

# Loose, ignorable nudges so writers don't converge on one stance/opening (not part of the key)
AREAS = ["work and jobs", "education and schools", "health and medicine", "friendships and family",
         "social media and mental health", "politics and news", "the environment", "entertainment and gaming",
         "transport and travel", "shopping and money", "crime, privacy and surveillance", "war and weapons",
         "farming and food", "sport", "elderly people and care", "communication / phones"]
OPEN = ["a personal anecdote", "restating the statement in own words", "a blunt one-line opinion",
        "a sweeping claim about the past", "a question to the reader", "a definition of technology",
        "an everyday scene", "a comparison with how things used to be", "straight into one example",
        "a concession before the opinion", "a short quote-like saying or common phrase", "a statistic or fact (possibly vague)"]
STANCE = [("agree", .22), ("disagree", .18), ("mixed", .60)]
hrng = random.Random(4242)
hints = []
for r in rows:
    x, acc, st = hrng.random(), 0, "mixed"
    for k, w in STANCE:
        acc += w
        if x < acc: st = k; break
    hints.append(dict(essay_id=r["essay_id"], stance_hint=st,
                      areas_hint=" / ".join(hrng.sample(AREAS, 3)), opening_hint=hrng.choice(OPEN)))
with open(f"{BASE}/_sealed/writer_hints.csv", "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=list(hints[0].keys())); w.writeheader(); w.writerows(hints)

os.makedirs(f"{BASE}/_writer_batches", exist_ok=True)
for b in range(N // 25):
    chunk = rows[b*25:(b+1)*25]
    with open(f"{BASE}/_writer_batches/batch_{b+1:02d}.csv", "w", newline="") as f:
        cols = ["essay_id", "iq", "age", "education", "effort", "interest", "stance_hint", "areas_hint", "opening_hint"]
        w = csv.DictWriter(f, fieldnames=cols); w.writeheader()
        for r, h in zip(chunk, hints[b*25:(b+1)*25]):
            w.writerow({**r, **{k: h[k] for k in ("stance_hint", "areas_hint", "opening_hint")}})
print("done", len(rows))
