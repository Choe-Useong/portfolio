"""Turn the two index methodology documents into page data for the site.

Source: notes/portfolio/index/ of the public quant-trading-system repository (the same files GitHub shows).
Output: assets/index_methods.js (window.INDEX_METHODS) and the figures the documents use, in assets/index/.

    py tools/build_index_methods.py <quant-trading-system>/notes/portfolio/index
    py tools/build_index_methods.py <same folder> --check   # exit 1 if the page data is older than the documents
"""
from __future__ import annotations

import hashlib
import json
import re
import shutil
import sys
from pathlib import Path

from markdown_it import MarkdownIt

DOCS = {"cap": "methodology.md", "value": "value_methodology.md"}
SITE = Path(__file__).resolve().parents[1]
OUT_JS = SITE / "assets" / "index_methods.js"
OUT_FIG = SITE / "assets" / "index"


def render(text: str) -> tuple[str, str, list[dict[str, str]], list[str]]:
    md = MarkdownIt("commonmark", {"html": False}).enable("table")
    tokens = md.parse(text)
    title, toc, figures, n = "", [], [], 0
    for i, tok in enumerate(tokens):
        if tok.type == "heading_open" and tok.tag in ("h1", "h2"):
            label = tokens[i + 1].content.strip()
            if tok.tag == "h1":
                title = label
                continue
            n += 1
            tok.attrSet("id", f"m{n}")
            toc.append({"id": f"m{n}", "label": label})
        if tok.type == "inline":
            for child in tok.children or []:
                if child.type == "image":
                    src = child.attrGet("src") or ""
                    figures.append(src)
                    child.attrSet("src", f"assets/index/{src}")
    html = md.renderer.render(tokens, md.options, {})
    html = re.sub(r"<h1>.*?</h1>\n?", "", html, count=1)  # the page header shows the title
    # wide tables scroll inside their own box on phones
    html = html.replace("<table>", '<div class="report-table-scroll"><table class="report-metrics method-table">').replace("</table>", "</table></div>")
    return title, html, toc, figures


def build(src_dir: Path) -> dict:
    data = {}
    for key, name in DOCS.items():
        raw = (src_dir / name).read_bytes()
        title, html, toc, figures = render(raw.decode("utf-8"))
        data[key] = {"title": title, "source": name, "sha256": hashlib.sha256(raw).hexdigest(), "toc": toc, "html": html, "figures": figures}
    return data


def main() -> int:
    src_dir = Path(sys.argv[1])
    data = build(src_dir)
    if "--check" in sys.argv:
        old = OUT_JS.read_text(encoding="utf-8") if OUT_JS.exists() else ""
        stale = [k for k, v in data.items() if v["sha256"] not in old]
        print("up to date" if not stale else f"stale: {', '.join(DOCS[k] for k in stale)}")
        return 1 if stale else 0
    OUT_FIG.mkdir(parents=True, exist_ok=True)
    for v in data.values():
        for fig in v["figures"]:
            shutil.copyfile(src_dir / fig, OUT_FIG / fig)
    OUT_JS.write_text("window.INDEX_METHODS=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8", newline="\n")
    print("wrote", OUT_JS, {k: (len(v["toc"]), v["figures"]) for k, v in data.items()})
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
