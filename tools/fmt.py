"""Split code lines that hold several statements into one statement per line (lesson fences only).
Usage: python3 fmt.py <lessons dir> [--write]   Prints every change and every suspect line it leaves for hand editing."""
import re, sys, pathlib

def mask(s):
    """Replace string/char literal contents and comments with placeholders so ; and {} inside them are ignored. Returns masked text."""
    out=[]; i=0; n=len(s)
    while i<n:
        c=s[i]
        if c in '"\'`':
            q=c; out.append(c); i+=1
            while i<n and s[i]!=q:
                if s[i]=='\\' and i+1<n: out.append('__'); i+=2; continue
                out.append('_'); i+=1
            if i<n: out.append(q); i+=1
        elif s.startswith('/*',i) or s.startswith('//',i) or (LANG in ('bash','python','docker') and s.startswith('#',i) and (i==0 or s[i-1] in ' \t')) or s.startswith('--',i) and LANG=='sql':
            out.append('\x00'*(n-i)); break
        else: out.append(c); i+=1
    return ''.join(out)

def split_top(body, mbody, sep=';'):
    """split body at top-level separators (outside () [] {}) using the masked copy for structure."""
    parts=[]; depth=0; start=0
    for i,c in enumerate(mbody):
        if c in '([{': depth+=1
        elif c in ')]}': depth-=1
        elif c==sep and depth==0:
            parts.append(body[start:i+1].strip()); start=i+1
    rest=body[start:].strip()
    if rest: parts.append(rest)
    return parts

LANG='java'
def expand(line, step):
    """Return list of lines, or None if unchanged."""
    m=mask(line)
    code_end=m.find('\x00'); 
    comment=line[code_end:].strip() if code_end>=0 else ''
    mc=m[:code_end] if code_end>=0 else m
    lc=line[:len(mc)].rstrip(); mc=mc.rstrip()
    ind=re.match(r'\s*',line).group(0)
    if not lc.strip(): return None
    if re.search(r'</\w|<!--|&\w+;|^\s*<\w', line): return None   # HTML / XML lines: leave as written
    if LANG in('bash','sql','python'): 
        if LANG=='python': return None
        # split simple statement lists; keep `; then` `; do` `;;` and bash control lines for hand edits
        if re.search(r'\b(then|do|done|fi|else|esac|case)\b|;;', mc): return None
        parts=split_top(lc, mc)
        if len(parts)<2: return None
        if LANG=='sql': parts=[p for p in parts]
        else: parts=[p.rstrip(';').rstrip() if not p.endswith(';;') else p for p in parts]
        res=[ind+p for p in parts]
        if comment: res[0]=res[0]+'   '+comment
        return res
    # switch labels: "case 3: a(); break;" -> label, then one statement per line
    cm=re.match(r'(\s*)((?:case\s[^:]+|default)\s*:)\s*(.+)$', lc)
    if cm and '->' not in lc:
        mrest=mc[len(mc)-len(cm.group(3)):] if len(mc)>=len(cm.group(3)) else cm.group(3)
        parts=split_top(cm.group(3), mask(cm.group(3)))
        if len(parts)>=2:
            res=[ind+cm.group(2).strip()]+[ind+step+x for x in parts]
            if comment: res[0]+='   '+comment
            return res
        return None
    # C-like: one brace pair on the line: head { body } tail
    if re.match(r'\s*for\s*\(', mc) and mc.count('{')==0: return None
    o=mc.find('{'); 
    if o<0:
        parts=split_top(lc, mc)
        parts=[p for p in parts if p]
        if len(parts)>=2 and not re.match(r'\s*for\s*\(',mc):
            res=[ind+p for p in parts]
            if comment: res[0]+='   '+comment
            return res
        return None
    # find matching close for first {
    depth=0; c=-1
    for i in range(o,len(mc)):
        if mc[i]=='{': depth+=1
        elif mc[i]=='}':
            depth-=1
            if depth==0: c=i; break
    if c<0: return None
    head=lc[:o].rstrip(); body=lc[o+1:c]; mbody=mc[o+1:c]; tail=lc[c+1:].strip()
    if '{' in mbody: return None              # nested: hand edit
    if ';' not in mbody: return None          # array initialisers, empty bodies, enum lists
    if re.search(r'=\s*$', head): return None # array initialiser with ; ? leave
    if tail and not re.fullmatch(r'[)\];,]*', tail):
        # e.g. "} catch (X e) { ... }" or "} else {" : hand edit
        return None
    stmts=split_top(body, mbody)
    res=[ind+(head.strip()+' {' if head.strip() else '{')]
    if comment: res[0]+='   '+comment
    res+= [ind+step+s for s in stmts]
    res.append(ind+'}'+tail)
    return res

def step_of(lines):
    inds=sorted({len(re.match(r' *',l).group(0)) for l in lines if l.strip()})
    diffs=[b-a for a,b in zip(inds,inds[1:]) if b-a>0]
    return ' '*(min(diffs) if diffs and min(diffs) in (2,4) else 4)

def lang_of(fname, chapter, lines):
    t='\n'.join(lines)
    deck=pathlib.Path(fname).name.split('-')[0].split('.')[0]
    if deck=='sql': return 'sql'
    if re.search(r'^\s*(def |import \w+$|from \w+ import|print\()', t, re.M) and ';' not in t: return 'python'
    if re.search(r'^\s*(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|BEGIN|COMMIT)\b', t, re.M|re.I) and deck!='java': return 'sql'
    if deck=='sup' and chapter in (0,1,2): 
        if re.search(r'^\s*(FROM|RUN|COPY|CMD|ENTRYPOINT)\b',t,re.M): return 'docker'
        return 'bash'
    if re.search(r'^\s*(\$ |git |docker |kubectl |curl |echo |cd |export |mvn |npm |ng |ollama |pip |python -m)', t, re.M) and not re.search(r'[{};]\s*$', t, re.M): return 'bash'
    return 'java'

def main():
    global LANG
    root=pathlib.Path(sys.argv[1]); write='--write' in sys.argv
    changed=0; left=[]
    for f in sorted(root.glob('*.txt')):
        L=f.read_text().split('\n'); out=[]; i=0; ch=-1; fchg=0
        while i<len(L):
            line=L[i]
            m=re.match(r'@\s*(\d+)',line)
            if m: ch=int(m.group(1))
            if line.strip()=='```':
                j=i+1
                while j<len(L) and L[j].strip()!='```': j+=1
                block=L[i+1:j]; LANG=lang_of(f.name,ch,block); step=step_of(block)
                nb=[]
                for k,ln in enumerate(block):
                    r=None if LANG in('docker','python') else expand(ln,step)
                    if r:
                        # second pass for lines produced (one level only)
                        print(f'{f.name}:{i+2+k} [{LANG}]\n  - {ln}\n'+'\n'.join('  + '+x for x in r)); changed+=1; fchg+=1
                        nb+=r
                    else:
                        nb.append(ln)
                        mm=mask(ln); cut=mm.find('\x00'); mm=mm[:cut] if cut>=0 else mm
                        if LANG not in ('python','docker') and (mm.count(';')>=2 and not re.match(r'\s*for\s*\(',mm) or re.search(r'\{[^{}]*;',mm) and mm.count('{')>=1 and re.search(r';\s*\S',mm.rstrip(' });'))):
                            left.append(f'{f.name}:{i+2+k} [{LANG}] {ln.strip()}')
                out.append(line); out+=nb; out.append(L[j] if j<len(L) else ''); i=j+1; continue
            out.append(line); i+=1
        if write and fchg: f.write_text('\n'.join(out))
    print('\nCHANGED', changed); print('LEFT FOR HAND EDIT', len(left)); print('\n'.join(left))
main()
