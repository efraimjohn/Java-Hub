#!/usr/bin/env python3
"""Java Hub build helper.
Card sources live in content/<deck>.txt (one card per `Q:` block). This script parses them and
writes them into java-hub.html inside <script id="cards-data">. It also (idempotently) installs the
deck template body and its CSS. The HTML stays the single deliverable; the .txt files are the
editable source.

Files: content/<deck>.txt, then content/<deck>-2.txt, -3 … (append-only: ids are numbered in
file order, so never insert cards above existing ones — add a new file or append at the end).

Card source format
  @ <topic index>          set topic for following cards (0-based, matches DECKS[].topics)
  Q:  question (one line)          L:  M | S | X   (Mid / Senior / Staff)
  V:  Java 21 | Boot 3 | EE 9      R:  ref-id, ref-id
  A:  answer   W: why   G: gotcha   S: say it   LG: legacy way
  QC: / AC:  followed by a ``` fenced block (question code / answer code)
  Z:  pick :: right || wrong || wrong || wrong
      out  :: right || wrong ...      (What prints? uses QC)
      bug  :: right || wrong ...      (Spot the bug, uses QC)
      fill :: answer|alt              (QC has ___)
      write                           (reference = AC)
"""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).parent
HTML = ROOT / "java-hub.html"
SCR = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
DECK_ORDER = ["java", "jee", "sql", "spring", "design"]

def parse(path, key, start=0):
    cards, cur, topic, fence, fence_key, buf, pending = [], None, 0, False, None, [], None
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.rstrip("\n")
        if pending:
            if not line.strip(): continue
            if not line.strip().startswith("```"): raise SystemExit(f"{path.name}: expected ``` after {pending}")
            fence, fence_key, buf, pending = True, pending, [], None
            continue
        if fence:
            if line.strip().startswith("```"):
                cur[fence_key] = "\n".join(buf).rstrip(); fence = False; buf = []
            else: buf.append(line)
            continue
        s = line.strip()
        if not s or s.startswith("//"): continue
        if s.startswith("@"):
            topic = int(s[1:].split()[0]); continue
        m = re.match(r"^(Q|A|W|G|S|LG|L|V|R|Z|QC|AC):\s?(.*)$", s)
        if not m: raise SystemExit(f"{path.name}: bad line: {s!r}")
        k, v = m.group(1), m.group(2).strip()
        if k == "Q":
            cur = {"t": topic, "q": v}; cards.append(cur); continue
        if cur is None: raise SystemExit(f"{path.name}: field before Q: {s!r}")
        if k in ("QC", "AC"):
            pending = k.lower(); continue
        if k == "R": cur["r"] = [x.strip() for x in v.split(",") if x.strip()]; continue
        if k == "Z":
            kind, _, rest = v.partition("::"); kind = kind.strip()
            if kind in ("pick", "out", "bug"):
                opts = [o.strip() for o in rest.split("||")]
                assert len(opts) >= 2, (path.name, cur["q"])
                cur.setdefault("z", []).append({"k": kind, "o": opts})
            elif kind == "fill": cur.setdefault("z", []).append({"k": "fill", "x": rest.strip()})
            elif kind == "write": cur.setdefault("z", []).append({"k": "write"})
            else: raise SystemExit(f"bad Z kind {kind}")
            continue
        cur[k.lower()] = v
    if fence: raise SystemExit(f"{path.name}: unclosed fence")
    for i, c in enumerate(cards, start + 1):
        c["id"] = f"{key}-{i:03d}"
        for need in ("q", "a"):
            assert c.get(need), (path.name, c)
        for z in c.get("z", []):
            if z["k"] in ("out", "bug", "fill"): assert c.get("qc"), ("needs QC", c["q"])
            if z["k"] == "write": assert c.get("ac"), ("write needs AC", c["q"])
    # key order for readability
    order = ["id", "t", "l", "v", "q", "qc", "a", "ac", "w", "g", "s", "lg", "z", "r"]
    return [{k: c[k] for k in order if k in c} for c in cards]

def main():
    s = HTML.read_text(encoding="utf-8")
    # 1) deck body
    if SCR:
        body = (SCR / "deck-body.html").read_text(encoding="utf-8")
        a = s.index("<!-- ============ HOME ============ -->")
        b = s.index("<\\/script>\n</body>", a) + len("<\\/script>\n</body>")
        s = s[:a] + body.rstrip().removesuffix("</html>").rstrip() + s[b:]
        css = (SCR / "deck.css").read_text(encoding="utf-8")
        start, end = "/* ==DECK-CARD-CSS== */", "/* ==END-DECK-CARD-CSS== */"
        block = start + "\n" + css.strip() + "\n" + end + "\n"
        if start in s:
            i = s.index(start); j = s.index(end) + len(end) + 1
            s = s[:i] + block + s[j:]
        else:
            anchor = "</style>\n<style id=\"looks\">/*__LOOKS__*/</style>"
            assert s.count(anchor) == 1
            s = s.replace(anchor, block + anchor)
    # 2) cards
    data, counts = {}, {}
    for key in DECK_ORDER:
        files = [ROOT / "content" / f"{key}.txt"] + sorted((ROOT / "content").glob(f"{key}-*.txt"))
        cards = []
        for p in files:
            if p.exists(): cards += parse(p, key, len(cards))
        # ids follow file order (stable); display order groups by topic
        cards.sort(key=lambda c: c["t"])
        data[key] = cards
        counts[key] = len(cards)
    js = "window.CARDS = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + ";"
    block = f'<script id="cards-data">\n/* Card data — generated by build.py from content/*.txt. Shape: DESIGN RULES §8. */\n{js}\n</script>\n'
    m = re.search(r'<script id="cards-data">.*?</script>\n', s, re.S)
    if m: s = s[:m.start()] + block + s[m.end():]
    else:
        anchor = "<script>\n/* ═════════════════ DECKS"
        assert s.count(anchor) == 1
        s = s.replace(anchor, block + "\n" + anchor)
    HTML.write_text(s, encoding="utf-8")
    print("cards:", counts, "total", sum(counts.values()))

main()
