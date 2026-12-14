#!/usr/bin/env python3
"""Build search/essay-search-standalone.html: index.html with data.js inlined, so ONE file works anywhere."""
from pathlib import Path
S = Path(__file__).resolve().parents[2] / "search"
html = (S / "index.html").read_text(encoding="utf-8")
data = (S / "data.js").read_text(encoding="utf-8").replace("</", "<\\/")
tag = '<script src="data.js"></script>'
assert html.count(tag) == 1
(S / "essay-search-standalone.html").write_text(html.replace(tag, "<script>\n" + data + "\n</script>"), encoding="utf-8")
print("wrote", S / "essay-search-standalone.html")
