"""Run python code blocks from a lesson file; compare trailing '# ' comment lines with stdout.
QC/DC blocks: print output for manual check against first QO/DO option."""
import re, subprocess, sys
path = sys.argv[1]
lines = open(path, encoding="utf-8").read().splitlines()
i = 0; key = None; title = ""; n_ok = n_bad = 0
while i < len(lines):
    l = lines[i]
    if l.startswith("## "): title = l[3:]
    m = re.match(r"^(EX|PC|QC|DC|XE|DS|IC):\s*(.*)$", l)
    if m:
        key, label = m.group(1), m.group(2)
        j = i + 1
        while not lines[j].strip().startswith("```"): j += 1
        k = j + 1; buf = []
        while not lines[k].strip().startswith("```"): buf.append(lines[k]); k += 1
        i = k
        code = "\n".join(buf)
        if key == "XE" and label.lower() not in ("python", "py", "numpy", "pandas"): i += 1; continue
        if re.match(r"^\s*(\$|\[|>>>)", code) or "Traceback" in code or "SKIPRUN" in code: i += 1; continue
        exp = []
        for b in reversed(buf):
            if b.startswith("# "): exp.insert(0, b[2:])
            else: break
        if key in ("DS", "IC"): 
            r = subprocess.run([sys.executable, "-I", "-c", code], capture_output=True, text=True, timeout=60)
            if r.returncode: print("ERR", title, key, r.stderr.strip().splitlines()[-1]); n_bad += 1
            i += 1; continue
        r = subprocess.run([sys.executable, "-I", "-c", code], capture_output=True, text=True, timeout=120)
        out = r.stdout.rstrip("\n").splitlines()
        if r.returncode and "ModuleNotFoundError" in r.stderr:
            print("SKIP (module missing)", title, key, r.stderr.strip().splitlines()[-1]); i += 1; continue
        if r.returncode and not exp:
            print("ERR", title, key, (r.stderr.strip().splitlines() or ["?"])[-1]); n_bad += 1
        elif exp:
            if [o.rstrip() for o in out] == [e.rstrip() for e in exp]: n_ok += 1
            else:
                n_bad += 1; print("MISMATCH", title, key); print("  expected:", exp); print("  got     :", out, r.stderr.strip()[-200:])
        else:
            nxt = lines[i + 1] if i + 1 < len(lines) else ""
            print("CHECK", title, key, "->", out, "|", nxt[:90])
    i += 1
print("ok", n_ok, "bad", n_bad)
