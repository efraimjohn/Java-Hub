#!/usr/bin/env python3
"""Java Hub build (2026-11-12: + supplements deck, code drills, interview bank, exam banks).

Run:    python3 build.py            (from the java-hub folder; idempotent)
Reads:  lessons/<deck>.txt, then lessons/<deck>-2.txt, -3 … (numeric order)   decks: java jee sql spring design ai py aws algo sup gaps
        lessons/interview.txt, interview-2.txt …   interview-only questions (rounds: 0 coding, 1 system design, 2 behavioural)
        lessons/exam-<bank>.txt, exam-<bank>-2.txt …   mock-exam question banks (banks: ocp, spring, aws)
        Ids depend on file order: add content in a NEW higher-numbered file, never by renaming or reordering files.
        src/deck-body.html + src/deck.css   deck template (installed into the #deck-src template)
        src/prep.css + src/prep.js          hub Prepare section (interview prep, certifications, mock exams)
Also rewrites part J of the HANDOFF NOTES (DESIGN RULES §19) with the current counts and file list.
Writes: java-hub.html  (#jh-data block: window.JH = {<deck>: {pts, quiz, look, iq}, iv: {iq}, exam: {<bank>: []}})

Lesson source format (one key per line; code blocks are ``` fenced on the lines after the key)
  @ <chapter index>        0-based, matches DECKS[].topics
  ## <point title>         starts a point (id = <deck>-<chapter+1>.<n>, n counts in file order —
                           append new points at the end of a chapter so ids stay stable)
  Q:   lead question shown under the title (optional)
  TAG: often | core | write          L: M | S | X          V: Java 21 | Boot 3 | EE 9
  K:   key idea (1–2 sentences)
  - item  (a line right after K, S, W, IA, PF, QF, DF, MF or LH adds a list item to that text; the app shows
          each item on its own line. Use it whenever the text lists several things. Added 2026-11-26.)
  H:   Label: text         a labelled step (repeat, 2–4)
  T:   a | b | c           table row; first T row is the header
  PC:  ```code```  PO: right || wrong || …   PF: feedback      (Predict first)
  EX:  ```code```          example
  XE:  label ```code```    extra example, shown as a tab next to the first one (repeat)
  W:   watch out           I: investigate bullet (repeat)        S: say it
  F:   interview follow-up (repeat)       LG: legacy way
  CK:  prompt || answer    (Check yourself; also the Daily Review cue)
  X:   cheat-sheet line    R: ref-id, ref-id
  O:   display weight (e.g. 0.1) to show a point earlier in its chapter; the
       shown number (1.1, 1.2…) follows display order, the id and QP never change
Adding to an existing point from a later file
  AT:  <n>                 re-opens point n of the current @ chapter (n = the id's last number, as in QP);
                           the DR / XE / IQ lines that follow are added to it
Code drills (belong to the current point; repeat)
  DR:  out | bug | write : prompt
  DC:  ```code```          (out and bug need it)
  DO:  right || wrong || …  (out only)
  DS:  ```solution```      (bug and write)        DF: explanation
Interview questions (belong to the current point; before any point in a chapter they are chapter-level)
  IQ:  often | follow : M | S : question
  IA:  short answer        IE: explain bullet (repeat)
  IC:  ```code```          IN: what the interviewer asks next (repeat)
Chapter quiz (belongs to the current @ chapter)
  QZ:  pick|out|bug|explain : often|follow|code : prompt
  QC:  ```code```   QO: right || wrong || …   QF: feedback   QP: point n it teaches
  QK:  key point || key point || …   (explain only)
Look-alikes (deck level)
  LA:  A || B    LD: about A || about B    LC: ```code```   LH: hook
  LQ:  question || right || wrong
Mock-exam bank (lessons/exam-*.txt; @ <objective index> matches CERTS[].obj in src/prep.js)
  MQ:  prompt              MC: ```code```
  MO:  *right || wrong || *right || …   (a leading * marks a correct option; 1–3 correct)
  MF:  explanation         MV: 21 (question needs Java 21 — left out of the Java 17 exam)
Never put a double pipe inside text: it is the option separator.
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).parent
HTML = ROOT / "app" / "java-hub.html"
SRC = ROOT / "src"
DECKS = ["java", "jee", "sql", "spring", "design", "ai", "py", "aws", "algo", "sup", "gaps"]
BANKS = ["ocp", "spring", "aws"]
SIMPLE = {"Q": "q", "TAG": "tag", "L": "l", "V": "v", "K": "k", "PF": "pf", "W": "w", "S": "s",
          "LG": "lg", "X": "x", "QF": "fb", "LH": "hook"}
FENCED = {"PC": "pc", "EX": "ex", "QC": "qc", "LC": "lc"}
ALL = set(SIMPLE) | set(FENCED) | set("H T I F PO QO QK CK LD LQ R QP O QZ LA XE DR DC DO DS DF IQ IA IE IC IN MQ MC MO MF MV AT".split())

def split(v): return [x.strip() for x in v.split("||")]

def parse(path, key, st):
    pts, quiz, look, iq, mq = st["pts"], st["quiz"], st["look"], st["iq"], st["mq"]
    cur = pt = dr = qi = mcur = None; chap = st.get("chap", 0)
    pending = fence = None; buf = []; last = None     # last = (obj, field) that "- item" lines extend
    for ln, raw in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        s = raw.rstrip(); where = f"{path.name}:{ln}"
        if pending:
            if not s.strip(): continue
            if not s.strip().startswith("```"): raise SystemExit(f"{where}: expected ``` after code key")
            fence, pending, buf = pending, None, []
            continue
        if fence:
            if s.strip().startswith("```"):
                obj, field, label = fence; code = "\n".join(buf).rstrip()
                if label is None: obj[field] = code
                else: obj.setdefault(field, []).append([label, code])
                fence = None
            else: buf.append(s)
            continue
        t = s.strip()
        if not t or t.startswith("//"): continue
        if t.startswith("- ") and last:
            o, f = last; o[f] = o[f] + "\n- " + t[2:].strip(); continue
        last = None
        if t.startswith("@"):
            chap = int(t[1:].split()[0]); st["chap"] = chap; cur = pt = dr = qi = mcur = None; continue
        if t.startswith("## "):
            n = sum(1 for p in pts if p["c"] == chap) + 1
            cur = pt = {"id": f"{key}-{chap + 1}.{n}", "c": chap, "n": n, "t": t[3:].strip()}
            dr = qi = None; pts.append(cur); continue
        m = re.match(r"^([A-Z]{1,3}):\s?(.*)$", t)
        if not m or m.group(1) not in ALL: raise SystemExit(f"{where}: bad line {t!r}")
        k, v = m.group(1), m.group(2).strip()
        def need(o, what):
            if o is None: raise SystemExit(f"{where}: {k} before {what}")
            return o
        if k == "AT":   # re-open an existing point of this chapter to add drills, examples or interview questions
            hit = [p for p in pts if p["c"] == chap and p["n"] == int(v)]
            if not hit: raise SystemExit(f"{where}: AT {v}: no such point in chapter {chap}")
            cur = pt = hit[0]; dr = qi = None; continue
        # ── code drills ──
        if k == "DR":
            typ, _, prompt = v.partition(":"); typ = typ.strip()
            if typ not in ("out", "bug", "write"): raise SystemExit(f"{where}: bad drill type")
            dr = {"k": typ, "q": prompt.strip()}; need(pt, "a point").setdefault("dr", []).append(dr); continue
        if k == "DC": pending = (need(dr, "DR"), "c", None); continue
        if k == "DS": pending = (need(dr, "DR"), "sol", None); continue
        if k == "DO": need(dr, "DR")["o"] = split(v); continue
        if k == "DF": need(dr, "DR")["fb"] = v; last = (dr, "fb"); continue
        # ── interview questions ──
        if k == "IQ":
            tag, lv, q = [x.strip() for x in v.split(":", 2)]
            if tag not in ("often", "follow") or lv not in ("M", "S"): raise SystemExit(f"{where}: IQ needs often|follow : M|S : question")
            base = pt["id"] if pt else f"{key}-c{chap + 1}"
            n = sum(1 for x in iq if x["id"].startswith(base + "#")) + 1
            qi = {"id": f"{base}#{n}", "c": chap, "tag": tag, "l": lv, "q": q}
            if pt: qi["pt"] = pt["id"]
            iq.append(qi); continue
        if k == "IA": need(qi, "IQ")["a"] = v; last = (qi, "a"); continue
        if k == "IE": need(qi, "IQ").setdefault("e", []).append(v); continue
        if k == "IN": need(qi, "IQ").setdefault("n", []).append(v); continue
        if k == "IC": pending = (need(qi, "IQ"), "code", None); continue
        # ── mock-exam bank ──
        if k == "MQ":
            n = sum(1 for x in mq if x["o"] == chap) + 1
            mcur = {"id": f"{chap}.{n}", "o": chap, "q": v}; mq.append(mcur); continue
        if k == "MC": pending = (need(mcur, "MQ"), "code", None); continue
        if k == "MO":
            opts = split(v); need(mcur, "MQ")
            mcur["ok"] = [i for i, x in enumerate(opts) if x.startswith("*")]
            mcur["opts"] = [x.lstrip("*").strip() for x in opts]; continue
        if k == "MF": need(mcur, "MQ")["fb"] = v; last = (mcur, "fb"); continue
        if k == "MV": need(mcur, "MQ")["v"] = int(v); continue
        # ── lessons, quiz, look-alikes ──
        if k == "QZ":
            typ, tag, prompt = [x.strip() for x in v.split(":", 2)]
            if typ not in ("pick", "out", "bug", "explain"): raise SystemExit(f"{where}: bad quiz type")
            cur = {"c": chap, "k": typ, "tag": tag, "q": prompt}; quiz.append(cur); continue
        if k == "LA":
            a, b = split(v); cur = {"a": a, "b": b}; look.append(cur); continue
        need(cur, "a point/quiz/look-alike")
        if k in FENCED: pending = (cur, FENCED[k], None); continue
        if k == "XE": pending = (cur, "xe", v or "More"); continue
        if k == "H":
            lab, _, txt = v.partition(": "); cur.setdefault("h", []).append([lab.strip(), txt.strip()]); continue
        if k == "T": cur.setdefault("tb", []).append([x.strip() for x in v.split("|")]); continue
        if k in ("I", "F"): cur.setdefault(k.lower(), []).append(v); continue
        if k in ("PO", "QO"): cur["o"] = split(v); continue
        if k == "QK": cur["kp"] = split(v); continue
        if k == "CK":
            a, _, b = v.partition("||"); cur["ck"] = [a.strip(), b.strip()]; continue
        if k == "LD": cur["ad"], cur["bd"] = split(v); continue
        if k == "LQ": cur["lq"] = split(v); continue
        if k == "R": cur["r"] = [x.strip() for x in v.split(",") if x.strip()]; continue
        if k == "QP": cur["pt"] = int(v); continue
        if k == "O": cur["ord"] = float(v); continue
        cur[SIMPLE[k]] = v
        if k in ("K", "S", "W", "PF", "QF", "LH"): last = (cur, SIMPLE[k])
    if fence or pending: raise SystemExit(f"{path.name}: unclosed fence")

def check(key, d):
    for p in d["pts"]:
        for need in ("k", "x", "ck"):
            if not p.get(need): raise SystemExit(f"{p['id']} {p['t']}: missing {need}")
        if "pc" in p and not p.get("o"): raise SystemExit(f"{p['id']}: predict without PO")
        for r in p.get("dr", []):
            if r["k"] == "out" and not (r.get("c") and len(r.get("o", [])) >= 2): raise SystemExit(f"{p['id']}: out drill needs DC + DO")
            if r["k"] == "bug" and not (r.get("c") and r.get("sol")): raise SystemExit(f"{p['id']}: bug drill needs DC + DS")
            if r["k"] == "write" and not r.get("sol"): raise SystemExit(f"{p['id']}: write drill needs DS")
    for q in d["quiz"]:
        if q["k"] == "explain":
            if not q.get("kp"): raise SystemExit(f"explain quiz without QK: {q['q']}")
        elif not (q.get("o") and len(q["o"]) >= 2): raise SystemExit(f"quiz without QO: {q['q']}")
        if q["k"] in ("out", "bug") and not q.get("qc"): raise SystemExit(f"quiz {q['k']} needs QC: {q['q']}")
        if "pt" in q and not any(p["c"] == q["c"] and p["n"] == q["pt"] for p in d["pts"]):
            raise SystemExit(f"{key}: bad QP {q['pt']} in: {q['q']}")
    for l in d["look"]:
        for need in ("ad", "lq"):
            if not l.get(need): raise SystemExit(f"look-alike {l['a']}: missing {need}")
    for q in d["iq"]:
        if not q.get("a"): raise SystemExit(f"{key}: interview question without IA: {q['q']}")
    for q in d["mq"]:
        if not q.get("opts") or not q.get("ok") or not q.get("fb"): raise SystemExit(f"{key}: exam question needs MO (with *) and MF: {q['q']}")
        if len(q["ok"]) >= len(q["opts"]): raise SystemExit(f"{key}: every option is marked correct: {q['q']}")

def load(key, files):
    st = {"pts": [], "quiz": [], "look": [], "iq": [], "mq": []}
    for p in files:
        if p.exists(): parse(p, key, st)
    st.pop("chap", None)
    # display order: optional O weight, else file order; ids (n) never change
    st["pts"].sort(key=lambda p: (p["c"], p.get("ord", p["n"]), p["n"]))
    seen = {}
    for p in st["pts"]:
        seen[p["c"]] = seen.get(p["c"], 0) + 1; p["d"] = seen[p["c"]]
    check(key, st)
    return st

def parts(L, base):
    """<base>.txt first, then <base>-2.txt, <base>-3.txt … in NUMERIC order, so ids never shift when files are added."""
    def num(p):
        m = re.fullmatch(re.escape(base) + r"-(\d+)", p.stem)
        return int(m.group(1)) if m else None
    rest = sorted((p for p in L.glob(base + "-*.txt") if num(p) is not None), key=num)
    return [L / (base + ".txt")] + rest

def between(s, start, end, body):
    if start not in s or end not in s: raise SystemExit(f"marker not found: {start}")
    i = s.index(start); j = s.index(end, i)
    return s[:i] + start + "\n" + body.strip() + "\n" + s[j:]

def main():
    s = HTML.read_text(encoding="utf-8")
    # deck template
    body = (SRC / "deck-body.html").read_text(encoding="utf-8")
    code_js = (SRC / "code.js").read_text(encoding="utf-8"); code_css = (SRC / "code.css").read_text(encoding="utf-8")
    body = body.replace("/*@CODE-JS@*/", code_js)        # code boxes: one source for decks and Prepare (2026-11-26)
    a = s.index("<!-- ============ HOME ============ -->")
    b = s.index("<\\/script>\n</body>", a) + len("<\\/script>\n</body>")
    s = s[:a] + body.rstrip().removesuffix("</html>").rstrip() + s[b:]
    s = between(s, "/* ==DECK-CARD-CSS== */", "/* ==END-DECK-CARD-CSS== */", (SRC / "deck.css").read_text(encoding="utf-8") + "\n" + code_css)
    # hub Prepare section
    s = between(s, "/* ==PREP-CSS== */", "/* ==END-PREP-CSS== */", (SRC / "prep.css").read_text(encoding="utf-8") + "\n" + code_css)
    s = between(s, "/* ==PREP-JS== */", "/* ==END-PREP-JS== */", (SRC / "prep.js").read_text(encoding="utf-8").replace("/*@CODE-JS@*/", code_js))
    L = ROOT / "lessons"
    data, tot = {}, {"points": 0, "quiz": 0, "look": 0, "drills": 0, "iq": 0}
    for key in DECKS:
        st = load(key, parts(L, key))
        st.pop("mq")
        data[key] = st
        dr = sum(len(p.get("dr", [])) for p in st["pts"])
        print(f"{key:7} points {len(st['pts']):4}  quiz {len(st['quiz']):4}  look-alikes {len(st['look']):3}  drills {dr:3}  interview {len(st['iq']):3}")
        tot["points"] += len(st["pts"]); tot["quiz"] += len(st["quiz"]); tot["look"] += len(st["look"]); tot["drills"] += dr; tot["iq"] += len(st["iq"])
    iv = load("iv", parts(L, "interview"))
    data["iv"] = {"iq": iv["iq"]}
    data["exam"] = {}
    for bank in BANKS:
        st = load(bank, parts(L, f"exam-{bank}"))
        data["exam"][bank] = st["mq"]
    print("totals", tot, " interview-only", len(iv["iq"]), " exam", {k: len(v) for k, v in data["exam"].items()})
    # §19 J: keep the handoff notes' content summary true on every build
    import datetime
    rows = [f"      Built {datetime.date.today().isoformat()} by build.py from {len(list(L.glob('*.txt')))} lesson files."]
    for key in DECKS:
        st = data[key]; dr = sum(len(p.get("dr", [])) for p in st["pts"])
        rows.append(f"      {key:7} {len(st['pts']):3} points · {len(st['quiz']):3} quiz · {len(st['look']):2} look-alikes · {dr:3} drills · {len(st['iq']):3} interview questions")
    rnd = [sum(1 for q in iv["iq"] if q["c"] == c) for c in range(3)]
    rows.append(f"      Interview-only rounds: {rnd[0]} coding · {rnd[1]} system design · {rnd[2]} behavioural")
    rows.append("      Exam banks: " + " · ".join(f"{k} {len(v)}" for k, v in data["exam"].items()))
    rows.append("      Lesson files: " + ", ".join(sorted(p.stem for p in L.glob("*.txt"))))
    wrapped = []
    for row in rows:      # keep comment lines short
        while len(row) > 76:
            cut = row.rfind(" ", 0, 76); wrapped.append(row[:cut]); row = "        " + row[cut + 1:]
        wrapped.append(row)
    a0, a1 = "      [AUTO-STATUS]\n", "      [END AUTO-STATUS]"
    if a0 not in s or a1 not in s: raise SystemExit("AUTO-STATUS markers not found in the DESIGN RULES comment (§19 J)")
    i = s.index(a0) + len(a0); j = s.index(a1, i)
    s = s[:i] + "\n".join(wrapped) + "\n" + s[j:]
    js = "window.JH = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + ";"
    block = f'<script id="jh-data">\n/* Lesson data — generated by build.py from lessons/*.txt. Shape: DESIGN RULES §8. */\n{js}\n</script>\n'
    # match only the real block at the start of a line (never mentions inside comments)
    m = re.search(r'^<script id="(?:cards|jh)-data">\n.*?^</script>\n', s, re.S | re.M)
    if not m: raise SystemExit("data block not found")
    s = s[:m.start()] + block + s[m.end():]
    HTML.write_text(s, encoding="utf-8")

main()
