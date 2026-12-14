"""Phase 3: unblind (join writers.csv to marks.csv) and analyse. Run only after all marking is done."""
import os, json, numpy as np, pandas as pd
from scipy import stats
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(BASE)
w = pd.read_csv("_sealed/writers.csv"); m = pd.read_csv("marks/marks.csv")
assert len(w) == len(m) == 1000 and set(w.essay_id) == set(m.essay_id)
d = w.merge(m, on="essay_id").rename(columns={"comment": "judge_comment"})
d = d.sort_values(["iq", "essay_id"]).reset_index(drop=True)
out_cols = ["essay_id","iq","age","education","effort","interest","A_response","B_argument","C_evidence","D_structure","E_expression","total","grade","judge_comment"]
d[out_cols].to_csv("results/iq_scores.csv", index=False)

BANDS = [(1,19),(20,34),(35,49),(50,69),(70,84),(85,99),(100,114),(115,129),(130,140)]
def band(iq):
    for lo, hi in BANDS:
        if lo <= iq <= hi: return f"{lo}–{hi}"
d["band"] = d.iq.map(band)
bl = [f"{lo}–{hi}" for lo, hi in BANDS]

# readable table
with open("results/iq_scores.md", "w") as f:
    f.write("# IQ vs essay score (sorted by IQ, lowest to highest)\n\n")
    f.write("| essay_id | IQ | age | education | effort | interest | A/10 | B/15 | C/10 | D/8 | E/7 | total/50 | grade | judge comment |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n")
    for r in d.itertuples():
        f.write(f"| {r.essay_id} | {r.iq} | {r.age} | {r.education} | {r.effort} | {r.interest} | {r.A_response} | {r.B_argument} | {r.C_evidence} | {r.D_structure} | {r.E_expression} | {r.total} | {r.grade} | {str(r.judge_comment).replace('|','/')} |\n")

# compact chat list grouped by band
with open("results/chat_list.txt", "w") as f:
    for b in bl:
        sub = d[d.band == b]
        f.write(f"\n**IQ {b}** ({len(sub)})\n")
        for r in sub.itertuples():
            f.write(f"IQ {r.iq} | {r.total}/50 | {r.grade} | {r.essay_id}\n")

R = {}
# correlations
crit = ["A_response","B_argument","C_evidence","D_structure","E_expression","total"]
R["corr"] = {c: dict(pearson=float(stats.pearsonr(d.iq, d[c])[0]), spearman=float(stats.spearmanr(d.iq, d[c])[0])) for c in crit}
# band table
bt = d.groupby("band").total.agg(n="count", mean="mean", median="median", sd="std", min="min", max="max").reindex(bl)
R["bands"] = bt.round(2).reset_index().to_dict("records")
bc = d.groupby("band")[crit[:-1]].mean().reindex(bl).round(2)
R["band_criteria"] = bc.reset_index().to_dict("records")
gb = pd.crosstab(d.band, d.grade).reindex(bl).reindex(columns=["A*","A","B","C","D","E","U"]).fillna(0).astype(int)
R["grades_by_band"] = gb.reset_index().to_dict("records")
R["grade_totals"] = d.grade.value_counts().to_dict()

# expected total given IQ: rolling median over ±4 IQ points (model-free)
def expected(iq):
    s = d[(d.iq >= iq-4) & (d.iq <= iq+4)].total
    return s.median()
d["expected"] = d.iq.map(expected); d["resid"] = d.total - d.expected
# effort / education / interest at similar IQ
levels = ["low","medium","high"]
eff = d.groupby("effort").resid.agg(["count","mean"]).reindex(levels)
R["effort_resid"] = eff.round(2).reset_index().to_dict("records")
edu_order = ["none","left school early","GCSEs","A-levels","degree","postgrad"]
edr = d.groupby("education").resid.agg(["count","mean"]).reindex(edu_order)
R["edu_resid"] = edr.round(2).reset_index().to_dict("records")
intr = d.groupby("interest").resid.agg(["count","mean"]).reindex(levels)
R["interest_resid"] = intr.round(2).reset_index().to_dict("records")
# effort effect within mid-high bands (where there is room to vary)
sub = d[d.iq >= 70]
R["effort_by_band"] = sub.pivot_table(index="band", columns="effort", values="total", aggfunc="mean").reindex([b for b in bl if b in set(sub.band)])[levels].round(1).reset_index().to_dict("records")
R["edu_by_band"] = sub.pivot_table(index="band", columns="education", values="total", aggfunc="mean").reindex([b for b in bl if b in set(sub.band)]).reindex(columns=edu_order).round(1).reset_index().to_dict("records")
# OLS: total ~ iq + effort + interest + education(ordinal) + age
X = pd.DataFrame({"iq": d.iq, "eff_med": (d.effort=="medium")*1, "eff_high": (d.effort=="high")*1,
                  "int_med": (d.interest=="medium")*1, "int_high": (d.interest=="high")*1,
                  "edu": d.education.map({e:i for i,e in enumerate(edu_order)}), "age": d.age})
Xc = np.column_stack([np.ones(len(X)), X.values]); beta, *_ = np.linalg.lstsq(Xc, d.total.values, rcond=None)
pred = Xc @ beta; r2 = 1 - ((d.total-pred)**2).sum()/((d.total-d.total.mean())**2).sum()
R["ols"] = dict(zip(["const"]+list(X.columns), [round(float(b),3) for b in beta])); R["ols"]["R2"] = round(float(r2),3)
r2_iq = float(stats.pearsonr(d.iq, d.total)[0]**2); R["r2_iq_only"] = round(r2_iq,3)
# same OLS restricted to iq>=70 (where the exam can discriminate)
s2 = d.iq >= 70
X2 = np.column_stack([np.ones(s2.sum()), X[s2].values]); b2, *_ = np.linalg.lstsq(X2, d.total[s2].values, rcond=None)
R["ols_iq70plus"] = dict(zip(["const"]+list(X.columns), [round(float(b),3) for b in b2]))
R["corr_iq70plus"] = dict(pearson=float(stats.pearsonr(d.iq[s2], d.total[s2])[0]), spearman=float(stats.spearmanr(d.iq[s2], d.total[s2])[0]))
# surprises
d["abs_resid"] = d.resid.abs()
sur = d.sort_values("abs_resid", ascending=False).head(10)
R["surprises"] = sur[["essay_id","iq","age","education","effort","interest","total","grade","expected","resid","judge_comment"]].round(1).to_dict("records")
# zeros
z = d[d.total == 0]
R["zeros"] = dict(n=int(len(z)), iq_min=int(z.iq.min()), iq_max=int(z.iq.max()), by_band=z.band.value_counts().reindex(bl).fillna(0).astype(int).to_dict(),
                  nonzero_below_20=int(((d.iq<20)&(d.total>0)).sum()), n_below_20=int((d.iq<20).sum()),
                  zero_iq_ge_20=z[z.iq>=20][["essay_id","iq","total"]].to_dict("records"))
R["max_total"] = int(d.total.max()); R["min_nonzero_iq_gt0"] = int(d[d.total>0].iq.min())
R["top_iq_for_each_total_ge_44"] = d[d.total>=44][["essay_id","iq","total"]].to_dict("records")[:5]
R["a_star_iq_range"] = [int(d[d.grade=="A*"].iq.min()), int(d[d.grade=="A*"].iq.max()), int((d.grade=="A*").sum())]
R["iq_at_first_nonzero_rate"] = None
json.dump(R, open("results/_stats.json","w"), indent=1, default=str)
d.to_pickle("results/_joined.pkl")

# scatter plot (dataviz skill: thin marks, recessive grid, single hue, surface ring; text in text tokens)
SURF, TXT, TXT2, S1, GRID = "#ffffff", "#191919", "#666666", "#257de0", "#e6e6e6"
fig, ax = plt.subplots(figsize=(9.2, 5.8), dpi=200, facecolor=SURF)
ax.set_facecolor(SURF)
rng = np.random.default_rng(42)
ax.scatter(d.iq + rng.uniform(-0.25, 0.25, len(d)), d.total + rng.uniform(-0.25, 0.25, len(d)), s=16, color=S1, alpha=0.55, edgecolor=SURF, linewidth=0.5, label="One essay (n = 1,000; small jitter)", zorder=3)
mid = [(lo+hi)/2 for lo, hi in BANDS]
ax.plot(mid, bt["median"].values, color=TXT, lw=2, marker="o", ms=5, mfc=SURF, mec=TXT, mew=1.5, label="Median mark in each IQ band", zorder=4)
for lo, hi in BANDS[1:]: ax.axvline(lo-0.5, color=GRID, lw=0.8, zorder=1)
ax.axvline(19.5, color=GRID, lw=0.8, zorder=1)
for yy, g in [(44,"A*"),(38,"A"),(32,"B"),(26,"C"),(20,"D"),(14,"E")]:
    ax.axhline(yy-0.5, color=GRID, lw=0.8, ls=(0,(3,3)), zorder=1)
    ax.text(141.2, yy+2.2 if g=="A*" else yy+2.5, g, color=TXT2, fontsize=8, va="center", ha="left")
ax.text(141.2, 6.5, "U", color=TXT2, fontsize=8, va="center", ha="left")
ax.set_xlim(0, 141); ax.set_ylim(-1.5, 51)
ax.set_xlabel("Writer IQ (assigned)", color=TXT, fontsize=10); ax.set_ylabel("Blind-marked total (out of 50)", color=TXT, fontsize=10)
ax.set_title("Essay mark rises with IQ, with wide scatter in the middle bands", color=TXT, fontsize=12, loc="left", pad=22)
ax.text(0, 1.025, f"Pearson r = {R['corr']['total']['pearson']:.2f}, Spearman ρ = {R['corr']['total']['spearman']:.2f}. Dashed lines are grade boundaries; vertical lines are IQ bands.", transform=ax.transAxes, color=TXT2, fontsize=8.5)
ax.set_xticks([0,20,35,50,70,85,100,115,130,140]); ax.tick_params(colors=TXT2, labelsize=8.5, length=0)
for s in ["top","right","left","bottom"]: ax.spines[s].set_visible(False)
ax.grid(axis="y", color=GRID, lw=0.6, zorder=0)
leg = ax.legend(loc="upper left", frameon=False, fontsize=8.5, labelcolor=TXT); 
plt.tight_layout(); fig.savefig("results/iq_vs_mark.png", facecolor=SURF); print("done")
