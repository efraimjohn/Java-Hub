/* ═════ CODE CARDS (2026-11-26) — source: src/code.js, installed by build.py into the deck template AND the Prepare code ═════
   codeCard(src, hint, fallback) → a framed code box: language label, line count, Copy button, numbered lines, colour-coded tokens.
   hint = a language name or alias ("Python", "sql"…) that wins when it is one; otherwise the language is guessed from
   the code, and fallback (default "java") is used when nothing matches.
   Token classes t-k keyword, t-s string, t-c comment, t-n number, t-t type, t-f function, t-a annotation,
   t-g tag, t-at attribute. Colours are CSS variables --hl-* (src/code.css; looks may override them). */
const CB_SRC = [];
const CB_NAMES = { java:"Java", ts:"TypeScript", js:"JavaScript", python:"Python", sql:"SQL", bash:"Shell", json:"JSON", html:"HTML", xml:"XML",
  css:"CSS", yaml:"YAML", properties:"Properties", docker:"Dockerfile", nginx:"nginx", text:"Text" };
const CB_ALIAS = { java:"java", typescript:"ts", ts:"ts", javascript:"js", js:"js", node:"js", "node.js":"js", python:"python", py:"python", sql:"sql",
  shell:"bash", bash:"bash", sh:"bash", terminal:"bash", json:"json", html:"html", xml:"xml", css:"css", yaml:"yaml", yml:"yaml",
  properties:"properties", dockerfile:"docker", docker:"docker", nginx:"nginx", text:"text" };
function cbLang(src, hint, fb){
  const h = String(hint || "").toLowerCase().trim();
  if (CB_ALIAS[h]) return CB_ALIAS[h];
  const s = String(src), t = s.trim();
  if (/^<\?xml|^<[a-z][\w:-]*[^>]*xmlns/i.test(t)) return "xml";
  if (/^<(!DOCTYPE|!--|html|head|body|div|p|span|a\s|ul|ol|li|form|input|button|main|section|nav|header|footer|script|style|meta|link|label|img|table|template|app-|router|ng-|h[1-6])/i.test(t)) return "html";   /* first line decides: TS components hold templates too */
  if (/^</.test(t) && !/;\s*$/m.test(t)) return "xml";
  const t2 = t.replace(/^(\s*(\/\/|#)[^\n]*\n)+/, "").trim();
  const nc = s.split("\n").filter(l => !/^\s*(#|\/\/|!)/.test(l)).join("\n");   /* code lines only */    /* a leading comment line does not hide JSON */
  if (/^[{[]/.test(t2) && /"[^"\n]+"\s*:/.test(t2) && !/;\s*$/m.test(t2) && !/=>/.test(t2)) return "json";
  if (/^\s*(def |class \w+(\([^)]*\))?:|import \w+\s*$|from [\w.]+ import|print\(|@app\.|if __name__)/m.test(s) && !/;\s*$/m.test(s)) return "python";

  if (/^\s*(server|location|http|events|upstream)\b[^\n]*\{/m.test(s) && !/\b(public\s+(class|static|void)|class\s+\w+\s*\{|function|const)\b/.test(s)) return "nginx";
  if (/^\s*(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|WITH|BEGIN|EXPLAIN|DROP|GRANT|MERGE|DECLARE)\b/im.test(s) && !/\b(public|class|void|=>|@Query|String)\b/.test(s)) return "sql";
  if (/^\s*FROM\s+\S+(\s+AS\s+\w+)?\s*$/m.test(s) && /^\s*(RUN|COPY|ADD|ENTRYPOINT|CMD|WORKDIR|EXPOSE|USER)\s/m.test(s)) return "docker";
  if (/^[\w.-]+=[^\n]*$/m.test(nc) && !/[;{}()]/.test(nc) && !/^\s*\w+ /m.test(nc)) return "properties";
  if (/^\s*(\$ |#!|git |docker |kubectl |cd |echo |export |sudo |mvn |\.\/mvnw|npm |npx |ng |node |curl |ls |cat |grep |chmod |chown |systemctl |journalctl |pip |python |java |jshell|ollama |for \w+ in |if \[\[|while read|set -|nohup |tsc |jq |xmllint |ssh |scp |tar |unzip |mkdir |rm |cp |mv |helm |aws |sam |cdk |eksctl |openssl |keytool |awk |sed |find |xargs |wc |head |tail |sort |printf |source |which |ps |kill |pgrep |edit |nginx |certbot |npm |yarn |pnpm |make |gradle |\.\/gradlew )/m.test(s) && !/;\s*$/m.test(nc)) return "bash";
  if (/^[^\n{;]*\{\s*(\/\*.*\*\/)?\s*$/m.test(s) && /^\s+-{0,2}[\w-]+:\s*[^;\n]+;\s*$/m.test(s) && !/\b(public|class|function|const|let|return|interface|switch|case|System|void|yield)\b|\btype \w+ =/.test(s.replace(/\/\*[\s\S]*?\*\//g, ""))) return "css";
  if (/^\s*[\w.-]+:(\s+\S.*)?$/m.test(s) && /^\s{2,}[\w.-]+:/m.test(s) && !/[;{}]/.test(s)) return "yaml";
  if (/:\s*(string|number|boolean)\b|\binterface \w+(<[^>]*>)? \{\s*\n\s+(readonly )?\w+\??:|\btype \w+(<[^>]*>)? =/.test(s) && !/\b(public|private) (static |final )*[A-Z]\w*(<[^>]*>)? \w+\s*[=;(]/.test(s)) return "ts";
  if (/\b(const|let)\s+[\w{}[\], ]+\s*=|=>|console\.|import\s*\{|export (default|const|function|class|interface|type)|function\s+\w+\s*\(|require\(/.test(s))
    return /:\s*(string|number|boolean|void|any)\b|\binterface \w+ \{|\btype \w+(<[^>]*>)? =|private readonly|\bsignal<|@Component|@Injectable/.test(s) ? "ts" : "js";
  if (/^\s*(\$ |#)/m.test(s) && !/;\s*$/m.test(s)) return "bash";
  /* prompts, SSE streams, plain notes: no line ends like code, and there are sentences */
  const np = s.replace(/\{\{?\w+\}?\}/g, "x");   /* {placeholder} in prompt templates */
  if (!/[;{}()\]>]\s*$|^\s*(@|import |package |public |private |class |def |return )/m.test(np) && (s.match(/^[^\n]*\b[A-Za-z]+ [a-z]+ [a-z]+ [a-z]+/gm) || []).length >= 2 || /^data: /m.test(s)) return "text";
  return CB_ALIAS[fb] || "java";
}
const CB_KW = {
  java:"abstract|assert|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|enum|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|native|new|non-sealed|package|permits|private|protected|public|record|return|sealed|short|static|strictfp|super|switch|synchronized|this|throw|throws|transient|try|var|void|volatile|when|while|yield|true|false|null|module|requires|exports|opens|provides|uses|to|with",
  ts:"abstract|any|as|async|await|boolean|break|case|catch|class|const|constructor|continue|declare|default|delete|do|else|enum|export|extends|false|finally|for|from|function|get|if|implements|import|in|infer|instanceof|interface|keyof|let|new|null|number|of|private|protected|public|readonly|return|set|static|string|super|switch|this|throw|true|try|type|typeof|undefined|unknown|var|void|while|yield",
  python:"and|as|assert|async|await|break|class|continue|def|del|elif|else|except|False|finally|for|from|global|if|import|in|is|lambda|None|nonlocal|not|or|pass|raise|return|True|try|while|with|yield|self",
  sql:"select|from|where|join|left|right|inner|outer|full|cross|on|group|by|having|order|as|and|or|not|in|is|null|exists|union|all|distinct|insert|into|values|update|set|delete|with|recursive|over|partition|case|when|then|else|end|limit|offset|fetch|next|first|rows|row|only|create|table|index|unique|primary|key|foreign|references|constraint|default|check|begin|commit|rollback|savepoint|for|procedure|function|return|returns|declare|cursor|loop|if|alter|add|drop|view|materialized|grant|revoke|explain|analyze|asc|desc|between|like|lateral|returning|conflict|do|nothing|merge|using|matched|sequence|trigger|truncate|lock|nowait|skip|locked|isolation|level|read|committed|repeatable|serializable|transaction|int|integer|bigint|numeric|decimal|varchar|char|text|date|timestamp|boolean|serial|identity|generated|always|count|sum|avg|min|max|coalesce|row_number|rank|dense_rank|lag|lead",
  bash:"if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|local|export|readonly|set|unset|source|exit|break|continue|echo|cd|sudo|time",
  css:"!important|@media|@import|@keyframes|@supports|@font-face|@layer|@container",
  docker:"FROM|RUN|COPY|ADD|CMD|ENTRYPOINT|WORKDIR|ENV|ARG|EXPOSE|USER|VOLUME|LABEL|HEALTHCHECK|ONBUILD|SHELL|STOPSIGNAL|AS",
  nginx:"server|location|http|events|upstream|listen|server_name|root|alias|index|try_files|proxy_pass|proxy_set_header|return|rewrite|include|ssl_certificate|ssl_certificate_key|ssl_protocols|add_header|expires|gzip|gzip_types|worker_processes|worker_connections|error_page|limit_req|limit_req_zone|client_max_body_size|keepalive_timeout|access_log|error_log|if|set|default_server|ssl",
  json:"true|false|null", yaml:"true|false|null|yes|no|on|off"
};
CB_KW.js = CB_KW.ts;
function cbRules(lang){
  const STR = String.raw`"""[\s\S]*?"""|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'`, NUM = String.raw`\b(?:0x[\da-fA-F_]+|\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?[lLfFdD]?)\b`;
  const kw = w => String.raw`\b(?:${w})\b`;
  switch (lang){
    case "java": return [["c", String.raw`\/\/[^\n]*|\/\*[\s\S]*?\*\/`], ["s", STR], ["a", String.raw`@[A-Za-z][\w.]*`], ["n", NUM], ["k", kw(CB_KW.java)], ["f", String.raw`\b[a-z_]\w*(?=\s*\()`], ["t", String.raw`\b[A-Z]\w*\b`]];
    case "ts": case "js": return [["c", String.raw`\/\/[^\n]*|\/\*[\s\S]*?\*\/`], ["s", STR + "|`(?:[^`\\\\]|\\\\.)*`"], ["a", String.raw`@[A-Za-z]\w*`], ["n", NUM], ["k", kw(CB_KW.ts)], ["f", String.raw`\b[a-zA-Z_$][\w$]*(?=\s*\()`], ["t", String.raw`\b[A-Z]\w*\b`]];
    case "python": return [["c", String.raw`#[^\n]*`], ["s", String.raw`[rbfu]?(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')`], ["a", String.raw`@[A-Za-z][\w.]*`], ["n", NUM], ["k", kw(CB_KW.python)], ["f", String.raw`\b[a-zA-Z_]\w*(?=\s*\()`], ["t", String.raw`\b[A-Z]\w*\b`]];
    case "sql": return [["c", String.raw`--[^\n]*|\/\*[\s\S]*?\*\/`], ["s", String.raw`'(?:[^']|'')*'`], ["a", String.raw`:[a-zA-Z]\w*|\?`], ["n", NUM], ["k", "(?i)" + kw(CB_KW.sql)], ["f", String.raw`\b[a-zA-Z_]\w*(?=\s*\()`]];
    case "bash": return [["c", String.raw`(?:^|(?<=\s))#[^\n]*`], ["s", String.raw`"(?:[^"\\]|\\.)*"|'[^']*'`], ["t", String.raw`\$\{[^}]*\}|\$\w+|\$[?#@*0-9]`], ["k", String.raw`(?<![\w./-])(?:${CB_KW.bash})(?![\w./-])`], ["f", String.raw`(?:^|(?<=[|;&]\s?)|(?<=\$\s))[a-zA-Z][\w.-]*`], ["a", String.raw`(?<=\s)--?[a-zA-Z][\w-]*`], ["n", String.raw`\b\d+\b`]];
    case "json": return [["t", String.raw`"(?:[^"\\\n]|\\.)*"(?=\s*:)`], ["s", String.raw`"(?:[^"\\\n]|\\.)*"`], ["n", String.raw`-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b`], ["k", kw(CB_KW.json)]];
    case "html": case "xml": return [["c", String.raw`<!--[\s\S]*?-->`], ["k", String.raw`<!\[CDATA\[|\]\]>|<\?xml|\?>|<!DOCTYPE`], ["g", String.raw`<\/?[A-Za-z][\w:.-]*|\/?>`], ["s", String.raw`"[^"\n]*"|'[^'\n]*'`], ["at", String.raw`(?<=\s)[@*#()[\]\w:.-]+(?==)|(?<=\s)@(?:if|for|else|switch|case|default|empty|defer)\b`], ["a", String.raw`\{\{[^}]*\}\}|&\w+;`]];
    case "css": return [["c", String.raw`\/\*[\s\S]*?\*\/`], ["s", STR], ["k", String.raw`@[\w-]+|!important`], ["f", String.raw`(?<=^|[{;]\s*|\s)-{0,2}[a-zA-Z][\w-]*(?=\s*:(?!:)[^;{}\n]*(?:;|$|\}))`], ["n", String.raw`#[\da-fA-F]{3,8}\b|-?\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|fr|s|ms|deg|dvh)?`], ["t", String.raw`[.#][a-zA-Z][\w-]*|::?[a-z-]+(?:\([^)]*\))?`], ["a", String.raw`var\(--[\w-]+[^)]*\)|--[\w-]+`]];
    case "yaml": return [["c", String.raw`#[^\n]*`], ["t", String.raw`^\s*-?\s*[\w.$-]+(?=\s*:)`], ["s", STR], ["n", NUM], ["k", kw(CB_KW.yaml)]];
    case "properties": return [["c", String.raw`^\s*[#!][^\n]*`], ["t", String.raw`^\s*[\w.\[\]-]+(?=\s*[=:])`], ["a", String.raw`\$\{[^}]*\}`], ["n", NUM]];
    case "docker": return [["c", String.raw`#[^\n]*`], ["s", STR], ["k", String.raw`^\s*(?:${CB_KW.docker})\b|\bAS\b`], ["t", String.raw`\$\{?\w+\}?`], ["n", String.raw`\b\d+\b`]];
    case "nginx": return [["c", String.raw`#[^\n]*`], ["s", STR], ["k", String.raw`(?:^|(?<=[{;]\s*))\s*(?:${CB_KW.nginx})\b`], ["t", String.raw`\$\w+`], ["a", String.raw`[~^=*]+(?=\s)`], ["n", String.raw`\b\d+[smhdkKmM]?\b`]];
    default: return [];
  }
}
const CB_RE = {};
function cbRe(lang){
  if (CB_RE[lang]) return CB_RE[lang];
  const rules = cbRules(lang), ci = rules.some(r => r[1].startsWith("(?i)"));
  const re = rules.length ? new RegExp(rules.map(r => "(" + r[1].replace("(?i)", "") + ")").join("|"), "gm" + (ci ? "i" : "")) : null;
  return CB_RE[lang] = [re, rules.map(r => r[0])];
}
const cbEsc = s => s.replace(/[&<>]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;" }[c]));
/* returns one HTML string per source line; a token that spans lines (block comment, text block) is closed and reopened per line */
function cbLines(src, lang){
  const [re, cls] = cbRe(lang), lines = [""];
  const put = (text, c) => text.split("\n").forEach((part, i) => {
    if (i) lines.push("");
    if (part) lines[lines.length - 1] += c ? `<span class="t-${c}">${cbEsc(part)}</span>` : cbEsc(part);
  });
  if (!re){ put(src, null); return lines; }
  let last = 0, m; re.lastIndex = 0;
  while ((m = re.exec(src))){
    if (!m[0]){ re.lastIndex++; continue; }
    put(src.slice(last, m.index), null);
    const g = m.slice(1).findIndex(x => x !== undefined);
    put(m[0], cls[g]); last = m.index + m[0].length;
  }
  put(src.slice(last), null);
  return lines;
}
function codeCard(src, hint, fb){
  if (!src) return "";
  src = String(src).replace(/\s+$/, "");
  const lang = cbLang(src, hint, fb), lines = cbLines(src, lang), i = CB_SRC.push(src) - 1;
  return `<div class="cb" data-lang="${lang}"><div class="cb-bar"><span class="cb-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="cb-lang">${CB_NAMES[lang] || "Code"}</span><span class="cb-n">${lines.length} line${lines.length === 1 ? "" : "s"}</span><button type="button" class="cb-copy" onclick="cbCopy(${i},this)">Copy</button></div><pre class="cb-pre${lines.length > 2 ? " cb-num" : ""}"><code>${lines.map(l => `<span class="ln">${l}</span>`).join("")}</code></pre></div>`;
}
function cbCopy(i, btn){
  const txt = CB_SRC[i], done = ok => { btn.textContent = ok ? "Copied" : "Copy failed"; btn.classList.toggle("ok", ok); setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("ok"); }, 1600); };
  const fallback = () => { try{ const ta = document.createElement("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); const ok = document.execCommand("copy"); ta.remove(); done(ok); }catch(e){ done(false); } };
  try{ if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(() => done(true), fallback); else fallback(); }catch(e){ fallback(); }
}
