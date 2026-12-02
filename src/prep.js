/* ═════════════════ PREPARE (§18) — source: src/prep.js, installed by build.py ═════════════════
   Senior interview prep · Certifications · mock exams · Mock Interview. One layer (#prepLayer) with a screen stack.
   Storage (hub-owned): jh_prep_iv  {questionId: {s: ladder step, d: next date, g: last grade}}
                        jh_prep_ex  {ok: {bank: {questionId: 1}}, hist: {cert: [{d, right, n, pct}]}}
                        jh_prep_run the exam in progress (so a closed tab resumes)                              */
const PSTEPS = [1, 3, 7, 14, 30, 60];
const wr = (k, v) => { try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} };
const plusDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const pmd1 = s => esc(s == null ? "" : s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
const pmd = s => { const parts = String(s == null ? "" : s).split("\n- "); return parts.length < 2 ? pmd1(parts[0]) : (parts[0].trim() ? pmd1(parts[0]) : "") + `<ul class="lx-ul">${parts.slice(1).map(x => `<li>${pmd1(x)}</li>`).join("")}</ul>`; };   /* "- item" lists, 2026-11-26 */
/*@CODE-JS@*/
const pcode = (src, hint) => codeCard(src, hint, "java");    /* code boxes: src/code.js */
const jq = s => JSON.stringify(s).replace(/'/g, "&#39;");
const pshuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const PI = {
  mic:'<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  cert:'<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/></svg>',
  clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>',
  code:'<svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg>',
  back:'<svg viewBox="0 0 24 24"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>'
};

/* ───── interview bank ─────
   Three sources: (1) hand-written IQ questions in the lesson files (tag often | follow),
   (2) one "Explain: <point>" question per lesson point, answered by its Say it / Key idea / steps / example,
   (3) interview-only rounds from lessons/interview*.txt (coding, system design, behavioural).           */
const ROUNDS = [
  { key:"tech",   name:"Technical",     ico:PI.code, c:"#a84a26", s:"Java, Spring, JPA, SQL, design" },
  { key:"code",   name:"Coding round",  ico:"{ }",   c:"#2c5d8f", s:"Live-coding tasks with solutions" },
  { key:"design", name:"System design", ico:"SD",    c:"#9e3650", s:"Design prompts with walk-throughs" },
  { key:"beh",    name:"Behavioural",   ico:PI.mic,  c:"#5c6b1e", s:"STAR prompts for seniors" }
];
const BANK = [], BQ = {};
(function buildBank(){
  DECKS.forEach(d => {
    const pts = {}; d.data.pts.forEach(p => pts[p.id] = p);
    (d.data.iq || []).forEach(q => BANK.push(Object.assign({ deck: d.key, round: "tech", p: pts[q.pt] }, q)));
    if (d.sup) return;      /* supplements: hand-written questions only, no automatic "Explain" prompts */
    d.data.pts.forEach(p => BANK.push({
      id: p.id, deck: d.key, c: p.c, round: "tech", auto: true, p, tag: p.tag === "often" ? "often" : "core", l: p.l || "M",
      q: p.q || "Explain: " + p.t, a: p.s || p.k,
      e: (p.h || []).map(h => h[1] ? "**" + h[0] + ":** " + h[1] : h[0]).concat(p.w ? ["**Watch out:** " + p.w] : []),
      code: p.ex, n: p.f
    }));
  });
  const R = ["code", "design", "beh"];
  (((window.JH || {}).iv || {}).iq || []).forEach(q => BANK.push(Object.assign({ deck: "iv", round: R[q.c] || "beh" }, q)));
  BANK.forEach(q => BQ[q.id] = q);
})();
const ivState = () => rd("jh_prep_iv", {});
const ivDue = () => { const s = ivState(), t = today(); return BANK.filter(q => s[q.id] && s[q.id].d <= t).map(q => q.id); };
const ivDone = ids => { const s = ivState(); return ids.filter(i => s[i]).length; };
const ids = f => BANK.filter(f).map(q => q.id);
function top50(){
  /* hand-written "asked often" first, then the "Asked often" lesson points, dealt round-robin across decks */
  const by = {}; BANK.filter(q => q.round === "tech" && q.tag === "often").forEach(q => (by[q.deck] = by[q.deck] || []).push(q));
  Object.values(by).forEach(a => a.sort((x, y) => (x.auto ? 1 : 0) - (y.auto ? 1 : 0)));
  const out = [], keys = ["java", "java", "spring", "jee", "sql", "design"];
  for (let i = 0; out.length < 50 && i < 400; i++){ const a = by[keys[i % keys.length]]; if (a && a.length) out.push(a.shift().id); }
  return out;
}

/* ───── certifications ─────
   Facts checked 2026-11-12: Oracle exam syllabus pages (questions, minutes, pass mark, price) and the
   Broadcom "Spring Professional Develop" exam guide (items, minutes, scaled pass mark, sections).
   obj.ch = hub chapters that teach the objective (deck key + 0-based chapter index).                      */
const OCPOBJ = [
  { t:"Date, time, text, numeric and boolean values", ch:[["java",0],["java",1],["java",13]] },
  { t:"Controlling program flow", ch:[["java",0],["java",2]] },
  { t:"Object-oriented concepts", ch:[["java",0],["java",2],["java",12]] },
  { t:"Handling exceptions", ch:[["java",6]] },
  { t:"Arrays and collections", ch:[["java",3],["java",4]] },
  { t:"Streams and lambda expressions", ch:[["java",1],["java",5]] },
  { t:"Packaging and deploying (modules)", ch:[["java",14],["java",11]] },
  { t:"Concurrent code execution", ch:[["java",7],["java",8],["java",9]] },
  { t:"Java I/O API", ch:[["java",14]] },
  { t:"Localization", ch:[["java",14]] },
  { t:"Databases with JDBC", ch:[["java",14],["sql",5]] }
];
const CERTS = [
  { key:"ocp21", bank:"ocp", name:"Java SE 21 Developer Professional", cert:"Oracle Certified Professional: Java SE 21 Developer", badge:"OCP<br>21", c:"#c74634",
    provider:"Oracle", code:"1Z0-830", n:50, min:120, pass:68, price:"US$245", objs:[0,1,2,3,4,5,6,7,8,9], maxV:21,
    steps:[
      "**Who gives it:** Oracle (Oracle University). The exam is **1Z0-830**; passing it earns *Oracle Certified Professional: Java SE 21 Developer*. No prerequisite exam.",
      "**Buy:** sign in with an Oracle account on Oracle University (education.oracle.com), find exam 1Z0-830 and buy an exam attempt. List price is about **US$245**; the local price varies by country.",
      "**Book and sit:** schedule it from your Oracle learning account. It is proctored online: webcam, ID check, quiet room, no notes. **50 multiple-choice questions in 120 minutes.**",
      "**Pass:** **68%** (34 of 50). Many questions are choose-two or choose-three, and you need every correct option for the mark.",
      "**After:** the result is emailed and appears in Oracle CertView, where you download the certificate and digital badge."],
    links:[["Oracle University — exam 1Z0-830","https://education.oracle.com/java-se-21-developer-professional/pexam_1Z0-830"],["Oracle CertView","https://certview.oracle.com/"],["Java SE 21 documentation","https://docs.oracle.com/en/java/javase/21/"],["Java Language Specification, SE 21","https://docs.oracle.com/javase/specs/jls/se21/html/index.html"]] },
  { key:"ocp17", bank:"ocp", name:"Java SE 17 Developer", cert:"Oracle Certified Professional: Java SE 17 Developer", badge:"OCP<br>17", c:"#a5402f",
    provider:"Oracle", code:"1Z0-829", n:50, min:90, pass:68, price:"US$245", objs:[0,1,2,3,4,5,6,7,8,10,9], maxV:17,
    steps:[
      "**Who gives it:** Oracle (Oracle University). Exam **1Z0-829**; earns *Oracle Certified Professional: Java SE 17 Developer*.",
      "**Why pick it:** your team runs Java 17, or a job post names it. Otherwise take the Java 21 exam: same price, 30 more minutes, newer syllabus.",
      "**Buy and book:** same steps as the Java 21 exam, on Oracle University, about **US$245**, proctored online.",
      "**Format:** **50 multiple-choice questions in 90 minutes**, pass mark **68%**. Tighter on time than the Java 21 exam.",
      "**Differs from Java 21:** it includes JDBC; it has no virtual threads, record patterns, pattern matching for switch or sequenced collections."],
    links:[["Oracle University — exam 1Z0-829","https://education.oracle.com/java-se-17-developer/pexam_1Z0-829"],["Java SE 17 documentation","https://docs.oracle.com/en/java/javase/17/"]] },
  { key:"spring", bank:"spring", name:"Spring Certified Professional", cert:"Spring Certified Professional 2024", badge:"SPRING<br>PRO", c:"#2f7a3e",
    provider:"Broadcom (VMware Tanzu)", code:"2V0-72.22", n:60, min:130, pass:76, passTxt:"300 scaled", price:"US$250", objs:[0,1,2,3,4,5],
    steps:[
      "**Who gives it:** Broadcom, through VMware Education (Spring belongs to VMware Tanzu). The exam is **2V0-72.22 Spring Professional Develop**; passing it earns *Spring Certified Professional*.",
      "**Register:** create a Broadcom certification account, request the exam there, then pay and schedule with **Pearson VUE** (a test centre or online proctoring). Broadcom's exam page lists the price as **US$250**.",
      "**Format:** **60 items in 130 minutes**, multiple choice and multiple select, closed book.",
      "**Pass:** a scaled score of **300** (scale 100–500). The hub uses 76% as the practice target because the raw mark is not published.",
      "**Study base:** the exam follows the *Spring: Core Training* course outline: container, AOP, JDBC, transactions, MVC and REST, testing, security, Boot and Actuator.",
      "**Version gap:** the exam guide's references are **Spring Framework 5.3 and Spring Boot 2.5** (guide last updated January 2024), while the current Spring docs describe Boot 4. Where behaviour changed (graceful shutdown now on by default, `@MockBean` replaced by `@MockitoBean`, `RestTemplate` deprecated, `WebSecurityConfigurerAdapter` removed), the explanations here name both; for the exam, answer with the older behaviour."],
    links:[["Broadcom exam page — Spring Professional Develop","https://www.broadcom.com/support/education/vmware/certification/spring-pro-develop-exam"],["Broadcom exam guide (PDF)","https://docs.broadcom.com/doc/vmw-spring-professional-develop-exam-guide"],["Pearson VUE — Broadcom/VMware exams","https://home.pearsonvue.com/vmware"],["Spring Framework reference","https://docs.spring.io/spring-framework/reference/"],["Spring Boot reference","https://docs.spring.io/spring-boot/"]],
    obj:[
      { t:"Spring Core (container, configuration, lifecycle, AOP)", ch:[["spring",0],["spring",2]] },
      { t:"Data Management (JDBC, transactions, Spring Data)", ch:[["spring",6]] },
      { t:"Spring MVC and REST", ch:[["spring",5]] },
      { t:"Testing", ch:[["spring",8],["spring",9]] },
      { t:"Security", ch:[["spring",7]] },
      { t:"Spring Boot (auto-configuration, properties, Actuator)", ch:[["spring",3]] } ] },
  { key:"dva03", bank:"aws", short:"AWS Developer", name:"AWS Developer – Associate", cert:"AWS Certified Developer – Associate", badge:"AWS<br>DVA", c:"#c26a00",
    provider:"Amazon Web Services", code:"DVA-C03", n:65, min:130, pass:72, passTxt:"720 scaled", price:"US$150", checked:"2026-11-26", objs:[0,1,2,3,4,5,6,7,8,9,10,11],
    steps:[
      "**Who gives it:** AWS Training and Certification. **DVA-C03** replaces DVA-C02 from **1 December 2026** (DVA-C02's last day is 30 November 2026). Passing earns *AWS Certified Developer – Associate*, valid for three years.",
      "**Register:** sign in to AWS Certification (aws.training / AWS Skill Builder), choose the exam, then pay and schedule with **Pearson VUE**, at a test centre or online with a proctor. Price **US$150**.",
      "**Format:** **65 questions in 130 minutes** (50 scored, 15 unscored and not marked). Multiple choice (one answer) and multiple response (two or more answers, all needed for credit). No penalty for guessing.",
      "**Pass:** a scaled score of **720** (scale 100–1,000), compensatory across domains. The hub uses 72% as the practice target.",
      "**Domains:** Development with AWS Services 30% · Security 26% · Testing and Deployment 22% · Troubleshooting and Optimization 22%. New in C03: AI-assisted development, integrating managed AI services, and **Task 2.3: AI security** (model access, guardrails, agent tool authorisation, private connectivity, protecting logs).",
      "**Study path:** the AWS for Java developers deck chapter by chapter, then this bank's objective drills, then full mocks; AWS Skill Builder's free official practice question set before booking. Check the exam guide again before booking: facts read 2026-11-26."],
    links:[["AWS exam guide — DVA-C03","https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html"],["AWS Certified Developer – Associate","https://aws.amazon.com/certification/certified-developer-associate/"],["AWS Skill Builder","https://skillbuilder.aws/"]],
    obj:[
      { t:"1.1 Develop code for applications hosted on AWS (decoupling, APIs, SDKs, events, streams, AI services)", ch:[["aws",5],["aws",8],["aws",14],["aws",12]] },
      { t:"1.2 Develop code for AWS Lambda (VPC access, configuration, errors, destinations, event sources)", ch:[["aws",6]] },
      { t:"1.3 Use data stores (S3 lifecycle, DynamoDB keys and consistency, caching)", ch:[["aws",3],["aws",4]] },
      { t:"2.1 Authentication and authorization (IAM, roles, STS, federation, Cognito, presigned URLs)", ch:[["aws",1],["aws",3]] },
      { t:"2.2 Encryption and sensitive data (KMS, certificates, secrets, PII masking)", ch:[["aws",10]] },
      { t:"2.3 Security risks of AI services (model access, privacy, guardrails, agent security, logs)", ch:[["aws",12]] },
      { t:"3.1 Prepare application artifacts (dependencies, ECR images, environment config, API stages)", ch:[["aws",7],["aws",9]] },
      { t:"3.2 Implement and automate testing (SAM, CDK, mocks, test events, environments, AI-assisted tests)", ch:[["aws",9]] },
      { t:"3.3 Deploy with AWS CI/CD services (Lambda packaging, ECS/EKS, IaC, CodeDeploy, CodePipeline, strategies, rollback)", ch:[["aws",9],["aws",7]] },
      { t:"4.1 Assist in root cause analysis (logs, metrics, traces, deployment failures, AI troubleshooting)", ch:[["aws",11]] },
      { t:"4.2 Logging, monitoring and observability (structured logs, custom metrics, alarms, tracing, health checks)", ch:[["aws",11],["aws",14]] },
      { t:"4.3 Optimize applications (concurrency, memory, messaging, caching, bottlenecks)", ch:[["aws",11],["aws",6],["aws",8]] } ] }
];
const certBy = k => CERTS.find(c => c.key === k);
const certObj = (c, o) => (c.obj || OCPOBJ)[o];
const certQs = c => (((window.JH || {}).exam || {})[c.bank] || []).filter(q => c.objs.includes(q.o) && (!q.v || !c.maxV || q.v <= c.maxV));
const exState = () => { const s = rd("jh_prep_ex", {}); s.ok = s.ok || {}; s.hist = s.hist || {}; return s; };
function certCov(c, o){ const qs = certQs(c).filter(q => o == null || q.o === o), ok = exState().ok[c.bank] || {}; return [qs.filter(q => ok[q.id]).length, qs.length]; }
const chName = ch => { const d = DECKS.find(x => x.key === ch[0]); return d ? d.name + " › " + d.topics[ch[1]] : ""; };

/* ───── layer + screen stack ───── */
const PREP = { stack: [], run: null, tab: "how", res: null, timer: null };
function prepOpen(s, a){ PREP.stack.push({ s, a }); history.pushState({ prep: PREP.stack.length }, ""); document.getElementById("prepLayer").classList.add("show"); prepShow(true); }
function prepSwap(s, a){ PREP.stack[PREP.stack.length - 1] = { s, a }; prepShow(true); }
function prepPop(){
  PREP.stack.pop(); clearInterval(PREP.timer);
  if (!PREP.stack.length){ document.getElementById("prepLayer").classList.remove("show"); renderHub(); } else prepShow(true);
}
function prepBack(){ history.back(); }
function prepShow(top){
  const cur = PREP.stack[PREP.stack.length - 1]; if (!cur) return;
  clearInterval(PREP.timer);
  const v = PSCREENS[cur.s](cur.a) || {};
  const L = document.getElementById("prepLayer");
  L.style.setProperty("--c", v.c || "#2c5d8f");
  L.innerHTML = `<div class="tbar" style="--c:${v.c || "#2c5d8f"}"><button class="icon-btn" onclick="prepBack()" aria-label="${v.x ? "Close" : "Back"}">${v.x ? PI.x : PI.back}</button><h1>${esc(v.title || "")}</h1>${v.right || '<span class="sp"></span>'}</div><div class="wrap pp${v.wide ? " wide" : ""}" id="ppBody">${v.html || ""}</div>`;
  if (top) L.scrollTop = 0;
  if (v.after) v.after();
}
const row = (ico, c, t, s, on, extra) => `<button class="pp-row" onclick="${on}"><span class="pp-ico" style="background:${c}">${ico}</span><span class="pp-g"><span class="pp-t">${t}</span><span class="pp-s">${s}</span>${extra || ""}</span><span class="pp-chev">›</span></button>`;
const bar = (a, b) => `<span class="pp-bar"><i style="width:${b ? Math.round(a / b * 100) : 0}%"></i></span>`;


/* ───── mastery projects (refined 2026-11-26 after reviewing every deck) ─────
   Owner: "ideal project to make to apply what are learned in each deck subgroup or one app per deck to show mastery".
   One project per deck (Supplements: one per group), Algorithms practice sets, and a capstone.
   ms = [text, where, [chapter numbers in the project's deck (1-based)]]; where: "tablet" | "pc" | "colab".
   done = acceptance checks ("done when"); stretch = optional extras. Ticks: jh_prep_proj {projectKey: {milestoneIndex: 1}}
   (milestone order changed on 2026-11-26; earlier ticks on drafts may point at different milestones).                    */
const PROJECTS = [
  { key:"java", deck:"java", name:"Ledger engine", goal:"A command-line ledger that imports transactions, checks them, and prints reports, written in modern Java.",
    skills:["records and sealed types","collections and generics","streams","exceptions","BigDecimal and java.time","virtual threads","patterns and SOLID","JUnit"],
    ms:[["Model Account, Transaction (record) and a sealed TransactionType with pattern-matching switch", "tablet", [1, 3, 13]],
        ["Money with BigDecimal (scale, RoundingMode) and dates with java.time, no double for amounts", "tablet", [14]],
        ["Import a CSV file with NIO Files.lines; reject bad rows with a custom checked-vs-unchecked exception policy", "tablet", [7, 15]],
        ["Keep accounts in the right collections (Map by id, sorted views) with a generic Repository<T, ID>", "tablet", [4, 5]],
        ["Reports with streams: balance per account, monthly totals with groupingBy, top 5 spenders", "tablet", [6]],
        ["Import several files in parallel with virtual threads and a thread-safe aggregator", "tablet", [8, 10]],
        ["Strategy pattern for report formats (text, CSV, JSON) behind one interface", "tablet", [13]],
        ["JUnit tests for rules and reports; run on Java 21 and note what would change on 17", "tablet", [12]]],
    done:["No double anywhere money is handled", "Bad input never crashes the run; every rejected row is reported with a reason", "Reports match a hand-checked sample file", "Tests pass; you can explain every record, sealed type and stream in it"],
    stretch:["Measure the parallel import with JFR and explain the result (chapter 11)"] },
  { key:"spring", deck:"spring", name:"Orders REST service", goal:"A secured, tested Spring Boot API for products and orders, ready to deploy.",
    skills:["IoC and configuration","Boot auto-configuration and profiles","REST and clients","Data JPA and transactions","Security","testing slices and Testcontainers","Actuator"],
    ms:[["Boot 3 project with profiles (dev, prod) and @ConfigurationProperties records", "pc", [1, 4]],
        ["Products and orders endpoints with validation and RFC 9457 problem details", "pc", [6]],
        ["Spring Data JPA with Flyway migrations, @Transactional service, optimistic locking on orders", "pc", [7]],
        ["Call a stock service with RestClient, timeouts and a retry", "pc", [6]],
        ["Spring Security: JWT resource server, roles, method security", "pc", [8]],
        ["Unit tests (JUnit 5, Mockito), @WebMvcTest and @DataJpaTest slices, Testcontainers PostgreSQL", "pc", [9, 10]],
        ["Actuator health groups (liveness, readiness), metrics, graceful shutdown", "pc", [4]],
        ["A one-page note: what an AOP proxy does for @Transactional and why self-invocation skips it", "tablet", [3]]],
    done:["All endpoints covered by tests; integration tests run against a real database", "Unauthenticated and wrong-role calls are rejected with the right status", "Concurrent order updates cannot overwrite each other", "The app starts with prod settings from environment variables only"],
    stretch:["Upgrade notes from Boot 2 to 3 for a fictional old version of this app (chapter 5)"] },
  { key:"jee", deck:"jee", name:"Orders service on Jakarta EE", goal:"The same orders service on Jakarta EE, to compare the stacks you meet in enterprise jobs.",
    skills:["Jakarta REST","CDI","Bean Validation","JPA mappings, fetching and locking","transactions","messaging"],
    ms:[["Project on a Jakarta EE 10 server (WildFly or Payara); note javax → jakarta changes", "pc", [1, 2]],
        ["REST resources with JAX-RS, exception mappers and Bean Validation", "pc", [5, 6]],
        ["CDI services with scopes and an interceptor for timing", "pc", [4]],
        ["JPA entities with relationships; fix an N+1 with a fetch join or entity graph", "pc", [7, 8, 9]],
        ["Optimistic locking and a pessimistic lock where needed; second-level cache for products", "pc", [10]],
        ["Transactions across order and stock; publish OrderPlaced over JMS and consume it", "pc", [11, 12]],
        ["Write-up: what Spring and Jakarta EE each made easier", "tablet", []]],
    done:["Same API contract as the Spring project (same tests pass against both)", "No N+1 queries in the order list (checked in SQL logs)", "A failed stock update rolls back the order"],
    stretch:["Add MicroProfile Health and Config and compare with Actuator"] },
  { key:"sql", deck:"sql", name:"Shop reporting database", goal:"A schema, migrations and the reports a business would actually ask for.",
    skills:["joins and NULLs","aggregation","window functions","CTEs","indexes and EXPLAIN","transactions and isolation","schema design","dialects"],
    ms:[["Design the schema with keys, constraints and correct types (money, dates)", "tablet", [8]],
        ["Load sample data in SQLite on the tablet", "tablet", []],
        ["Reports with joins and aggregation, including customers with no orders (outer joins, NULLs)", "tablet", [1, 2]],
        ["Window functions: running totals, rank per category, month-over-month change", "tablet", [3]],
        ["CTEs: a recursive category tree and a gaps-and-islands report", "tablet", [4, 10]],
        ["Indexes: read EXPLAIN before and after for the three slowest reports", "tablet", [5]],
        ["Show a lost update under READ COMMITTED and fix it (locking or isolation)", "pc", [6]],
        ["Run the same reports on PostgreSQL and note dialect differences (and Oracle where you can)", "pc", [7, 9]]],
    done:["Every report has a test query with a known answer", "Each index is justified by an EXPLAIN plan", "You can say why each isolation level would or would not prevent the anomaly"],
    stretch:["A PL/SQL or PL/pgSQL procedure for month-end closing"] },
  { key:"design", deck:"design", name:"Checkout design doc", goal:"A design document for a checkout system, defended like a senior system-design interview.",
    skills:["architecture styles","DDD","distributed data and sagas","resilience","caching and rate limiting","messaging","API design"],
    ms:[["Requirements, non-functional targets and back-of-envelope numbers", "tablet", [8]],
        ["Bounded contexts and aggregates (cart, order, payment, inventory)", "tablet", [2]],
        ["Architecture choice (modular monolith vs services) with trade-offs", "tablet", [1]],
        ["API design: resources, idempotency keys, versioning, errors", "tablet", [7]],
        ["Order-stock-payment saga with compensations and the outbox pattern", "tablet", [3, 6]],
        ["Failure plan: timeouts, retries, circuit breakers, bulkheads; caching and rate limits", "tablet", [4, 5]],
        ["Three ADRs, and one piece built for real (for example the outbox in the Spring project)", "pc", []]],
    done:["Every decision has a stated trade-off", "A failure in any one service has a described behaviour", "You can present it in 15 minutes and answer three follow-ups"],
    stretch:["Redo the design for 100x traffic and list what changes"] },
  { key:"ai", deck:"ai", name:"Support assistant (Java)", goal:"A Spring AI assistant that answers from your documents, looks up orders and is measured, safe and affordable.",
    skills:["calling models","prompting","Spring AI","RAG and advanced retrieval","tools and agents","evals","production concerns"],
    ms:[["Chat endpoint with Spring AI: system prompt, streaming, chat memory", "pc", [2, 3, 4]],
        ["Ingest policy documents; RAG with pgvector and citations", "pc", [6, 7]],
        ["Better retrieval: query rewriting, hybrid search, reranking, recall@k measured", "pc", [14]],
        ["An order-lookup tool that uses the logged-in user's permissions", "pc", [8, 15]],
        ["Golden set of 50 questions, judge-based checks, CI gate on pass rate", "pc", [16]],
        ["Token budget, caching, rate limits, fallback model, prompt-injection tests", "pc", [9, 13]],
        ["One-page note: how the model works inside and when you would fine-tune instead", "tablet", [12, 17]]],
    done:["Answers cite sources and say 'I don't know' when they should", "A user can never see another user's orders", "Pass rate and cost per 100 questions are known and tracked"],
    stretch:["Expose the order tool as an MCP server (chapter 15) and call it from an assistant"] },
  { key:"py", deck:"py", name:"Data to model to service (Python)", goal:"Go from raw data to a trained model served to the Java side, plus a small AI app in Python.",
    skills:["Python fundamentals","pandas","scikit-learn","PyTorch","Hugging Face","FastAPI","evals"],
    ms:[["A typed, tested Python package (pyproject, ruff, mypy, pytest)", "tablet", [1, 7]],
        ["Clean and explore a dataset with pandas; charts in a notebook", "colab", [9, 10]],
        ["Train and compare models in a scikit-learn pipeline with cross-validation", "colab", [11]],
        ["Export to ONNX and get the same predictions from Java", "pc", [11]],
        ["Serve the model with FastAPI (pydantic in and out, version in the response)", "pc", [17]],
        ["A tiny PyTorch model trained in Colab (or Karpathy's makemore)", "colab", [12]],
        ["A small RAG notebook with sentence-transformers and an eval of recall@k", "colab", [14, 15]]],
    done:["Same predictions in Python and Java for 100 test rows", "No leakage: preprocessing fitted on training data only", "The API rejects bad input with clear errors"],
    stretch:["Fine-tune a 0.5B model with LoRA on a few hundred examples and compare with the base (chapter 18)"] },
  { key:"aws", deck:"aws", name:"Orders on AWS", goal:"Run the Orders service on AWS the way a production team would, with everything in code.",
    skills:["IAM least privilege","CDK in Java","ECS on Fargate","RDS / DynamoDB","SQS and EventBridge","CloudWatch and X-Ray","Bedrock","cost control"],
    ms:[["Budget alarm, Identity Center user, CloudShell access; no root keys", "tablet", [1, 2]],
        ["A CDK app in Java: VPC (public, private, isolated subnets), ECR, ECS Fargate service, ALB", "pc", [6, 8, 10]],
        ["Aurora PostgreSQL or DynamoDB for orders; secrets from Secrets Manager; S3 presigned uploads for invoices", "pc", [4, 5, 11]],
        ["OrderPaid events through EventBridge to an SQS consumer (Lambda or ECS) with a DLQ and idempotency", "pc", [7, 9]],
        ["Pipeline (CodePipeline or GitHub Actions with OIDC) with blue/green and alarm rollback", "pc", [10]],
        ["Dashboards, alarms, structured logs and traces; one practice incident investigated", "pc", [12, 15]],
        ["The support assistant on Bedrock with a Guardrail and a VPC endpoint", "pc", [13]],
        ["A Well-Architected review and a cost estimate for 1,000 orders a day", "tablet", [14]]],
    done:["Everything is created and destroyed by code (cdk deploy / destroy)", "No long-lived access keys anywhere", "Alarms fire in a test and the deploy rolls back", "Monthly cost estimate written down"],
    stretch:["Take the DVA-C03 mock exams until you pass twice in a row"] },
  { key:"algo", deck:"algo", name:"Pattern practice sets", goal:"Show you can recognise and code the common interview patterns in Java under time pressure.",
    skills:["complexity","two pointers and sliding window","hashing","stacks and queues","binary search","trees and graphs","dynamic programming","the interview method"],
    ms:[["10 array, string and hashing problems with complexities written down", "tablet", [1, 2, 3]],
        ["6 stack, queue and linked-list problems", "tablet", [4, 5]],
        ["5 binary-search problems, including binary search on the answer", "tablet", [6]],
        ["6 backtracking and tree problems", "tablet", [7, 8]],
        ["5 heap and graph problems (top-k, BFS, topological sort, Dijkstra)", "tablet", [9, 10]],
        ["8 dynamic-programming and greedy problems", "tablet", [11, 12, 13]],
        ["3 timed mock interviews (45 minutes each), thinking out loud", "tablet", [16]]],
    done:["Each problem solved without hints, with tests and the time and space complexity", "Medium problems in about 25 minutes", "You can name the pattern within the first two minutes"],
    stretch:["Re-solve 10 problems a week later from a blank file"] },
  { key:"devops", deck:"sup", name:"Ship it (DevOps & command line)", goal:"Package, run and deliver the orders service the way a team would.",
    skills:["bash","git workflow","Docker","nginx","CI"],
    ms:[["A bash script that checks the service health and exits non-zero on failure", "tablet", [1]],
        ["A clean git history: feature branch, rebase, PR, a recovered mistake (reflog)", "tablet", [2]],
        ["Multi-stage Dockerfile and docker compose with the database", "pc", [3]],
        ["nginx in front with HTTPS, gzip and a rate limit", "pc", [4]],
        ["A CI pipeline: build, test, image, push", "pc", []]],
    done:["A new developer can start everything with one command", "The image runs as a non-root user and is under a size you set", "CI fails on a failing test"],
    stretch:["Deploy the image to AWS (Orders on AWS project)"] },
  { key:"formats", deck:"sup", name:"Import / export (Data formats)", goal:"Move order data in and out safely.",
    skills:["JSON","JSON Schema","XML","XSD validation"],
    ms:[["Export orders as JSON with a published JSON Schema", "tablet", [5]],
        ["Import partner XML and validate it against an XSD", "tablet", [6]],
        ["Reject and report bad records without stopping the import", "tablet", [5, 6]]],
    done:["Schema validation runs in a test with good and bad samples", "Every rejected record has a reason"],
    stretch:["Stream a 1 GB file without loading it into memory"] },
  { key:"frontend", deck:"sup", name:"Shop UI (Frontend)", goal:"An Angular app on top of the orders API.",
    skills:["HTML and accessibility","CSS layout","TypeScript","Angular routing, forms and signals","Node tooling"],
    ms:[["Semantic HTML pages with keyboard access", "pc", [7]],
        ["Responsive layout with grid and flexbox", "pc", [8]],
        ["Typed API client in TypeScript", "pc", [9]],
        ["Product list and detail routes; checkout with reactive forms and validation", "pc", [10]],
        ["Cart state with signals; build and serve with the Node toolchain", "pc", [10, 11]]],
    done:["Works on a phone and with a keyboard only", "Form errors match the API's validation messages"],
    stretch:["Add the support assistant chat with streaming"] },
  { key:"capstone", deck:null, name:"Capstone: full-stack shop", goal:"Join the projects into one system you can demo in an interview.",
    skills:["everything above"],
    ms:[["Angular UI → Spring API → PostgreSQL, running with docker compose", "pc", []],
        ["Deployed on AWS with CDK, CI/CD and alarms", "pc", []],
        ["The AI support assistant inside the shop", "pc", []],
        ["A design doc, an architecture diagram and a 10-minute demo script", "tablet", []]],
    done:["Live demo in 10 minutes without notes", "You can answer 'what would you change at 10x scale?'"],
    stretch:["A short write-up you could share on LinkedIn or a portfolio site"] }
];
const projState = () => rd("jh_prep_proj", {});
const projDone = p => { const s = projState()[p.key] || {}; return p.ms.filter((_, i) => s[i]).length; };
function projTick(k, i){ const all = projState(), s = all[k] = all[k] || {}; if (s[i]) delete s[i]; else s[i] = 1; wr("jh_prep_proj", all); prepShow(); }
const PWHERE = { tablet: "Tablet", pc: "PC", colab: "Colab" };

const PSCREENS = {
  /* ── Mastery projects: list ── */
  pj(){
    const rows = PROJECTS.map(p => { const d = DECKS.find(x => x.key === p.deck), c = d ? d.color : "#24272d", n = projDone(p);
      return row(d ? esc(d.code) : "★", c, esc(p.name), `${esc(d ? d.name : "All decks")} · ${n} / ${p.ms.length} milestones`, `prepOpen('pjd','${p.key}')`, bar(n, p.ms.length)); }).join("");
    return { title: "Mastery projects", c: "#3d5a3c", wide: true, html: `<div class="pp-lead">One project per deck (Supplements: one per group), Algorithms practice sets, and a capstone. Each milestone names the chapters it applies; "Done when" says how you know the project proves mastery.</div><div class="pp-cols">${rows}</div>` };
  },
  /* ── one project ── */
  pjd(k){
    const p = PROJECTS.find(x => x.key === k), d = DECKS.find(x => x.key === p.deck), st = projState()[k] || {};
    const chs = m => (m[2] || []).length && d ? " · " + (m[2].length > 1 ? "Chapters " : "Chapter ") + m[2].join(", ") + ": " + m[2].map(c => d.topics[c - 1]).filter(Boolean).join(", ") : "";
    const ms = p.ms.map((m, i) => `<button class="pp-cov" onclick="projTick('${k}',${i})"><span>${st[i] ? "☑" : "☐"} ${esc(m[0])}<small>${PWHERE[m[1]] || ""}${esc(chs(m))}</small></span></button>`).join("");
    return { title: p.name, c: d ? d.color : "#3d5a3c", html: `<div class="pp-lead">${esc(p.goal)}</div>
      <div class="pp-h">Skills it proves</div><div class="pp-chips">${p.skills.map(x => `<span class="pp-pill">${esc(x)}</span>`).join("")}</div>
      <div class="pp-h">Milestones</div><div class="pp-box">${ms}</div>
      ${p.done ? `<div class="pp-h">Done when</div><ul class="pp-refs">${p.done.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${p.stretch ? `<div class="pp-h">Stretch</div><ul class="pp-refs">${p.stretch.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      <div class="pp-note">Every milestone ticked, every "done when" true, and you can explain each design choice out loud.${d ? ` Lessons: the ${esc(d.name)} deck.` : ""}</div>` };
  },
  /* ── Senior interview prep: home ── */
  iv(){
    const due = ivDue().length;
    const rounds = ROUNDS.map(r => { const q = ids(x => x.round === r.key); return `<button class="pp-sb" ${q.length ? `onclick="ivRound('${r.key}')"` : "disabled"}><span class="pp-ico" style="background:${r.c}">${r.ico}</span><b>${r.name}</b><span class="pp-s">${r.s} · ${q.length ? ivDone(q) + " / " + q.length : "none yet"}</span></button>`; }).join("");
    const decks = DECKS.filter(d => ids(x => x.deck === d.key).length).map(d => { const q = ids(x => x.deck === d.key); return row(d.code, d.color, esc(d.name), `${d.topics.length} chapters · ${q.length} questions · ${ivDone(q)} practised`, `prepOpen('ivdeck','${d.key}')`, bar(ivDone(q), q.length)); }).join("");
    const fu = ids(x => x.tag === "follow" || (x.round === "tech" && x.l === "S" && !x.auto));
    const qd = (t, s, list, pill, cls) => `<button class="pp-row" ${list.length ? `onclick='ivStart(${jq(t)}, PREP.lists[${PREP.lists.push(list) - 1}])'` : "disabled"}><span class="pp-g"><span class="pp-t">${t}</span><span class="pp-s">${s}</span></span><span class="pp-pill ${cls || ""}">${pill}</span></button>`;
    PREP.lists = [];
    return { title: "Senior interview prep", wide: true, html: `
      <div class="pp-lead">Questions asked in senior Java interviews, each with a model answer. Say your answer out loud, open the model answer, then grade yourself. Graded questions come back on a spaced schedule under <b>Due again</b>.</div>
      <div class="pp-lbl">Rounds</div><div class="pp-grid">${rounds}</div>
      <div class="pp-cols two"><div><div class="pp-lbl">Quick drills</div>
        ${qd("Due again", "Questions you graded, back on their review date", ivDue(), due + " due", due ? "g" : "")}
        ${qd("Top 50 most-asked", "The questions that show up in almost every Java interview", top50(), "50", "")}
        ${qd("Senior follow-ups only", "The why and what-if questions after the basics", pshuffle(fu).slice(0, 20), "20 of " + fu.length, "")}
        ${qd("Mock Interview", "10 mixed questions · about 3 minutes each", mockPick(), "10", "")}
      </div><div><div class="pp-lbl">By deck</div>${decks}</div></div>` };
  },
  /* ── chapters of one deck ── */
  ivdeck(key){
    const d = DECKS.find(x => x.key === key); PREP.lists = [];
    const all = ids(x => x.deck === key);
    const rows = d.topics.map((t, c) => { const q = ids(x => x.deck === key && x.c === c); if (!q.length) return "";
      const hand = q.filter(i => !BQ[i].auto).length;
      return `<button class="pp-row" onclick='ivStart(${jq(d.name + " · " + t)}, PREP.lists[${PREP.lists.push(q) - 1}])'><span class="pp-ico" style="background:${d.color}">${c + 1}</span><span class="pp-g"><span class="pp-t">${esc(t)}</span><span class="pp-s">${q.length} questions${hand ? " · " + hand + " with senior follow-ups" : ""} · ${ivDone(q)} practised</span>${bar(ivDone(q), q.length)}</span><span class="pp-chev">›</span></button>`; }).join("");
    return { title: d.name + " interview questions", c: d.color, wide: true, html: `
      <button class="pp-btn" onclick='ivStart(${jq(d.name + " · mixed")}, pshuffle(PREP.lists[${PREP.lists.push(all) - 1}]).slice(0, 15))'>Mixed drill · 15 questions</button>
      <div class="pp-lbl" style="margin-top:16px">By chapter</div><div class="pp-cols">${rows}</div>` };
  },
  /* ── a question session ── */
  ivrun(){
    const R = PREP.run, d = R.ids.length;
    if (R.i >= d){
      const g = R.g, pct = d ? Math.round((g.good + g.easy) / d * 100) : 0;
      return { title: R.title, x: true, html: `<div class="pp-sum"><b class="${pct >= 70 ? "ok" : ""}">${g.good + g.easy} / ${d}</b><span>Missed ${g.again} · Got it ${g.good} · Nailed it ${g.easy}</span></div>
        <div class="pp-note" style="text-align:center">Missed questions come back tomorrow; the others on a longer gap. Find them under Due again.</div>
        ${g.again ? `<button class="pp-btn" onclick="ivStart(PREP.run.title, PREP.run.missed)">Retry the ${g.again} missed</button>` : ""}<button class="pp-btn o" onclick="prepBack()">Done</button>` };
    }
    const q = BQ[R.ids[R.i]], dk = DECKS.find(x => x.key === q.deck), st = ivState()[q.id];
    const chips = [`<span class="pp-pill b">${q.tag === "often" ? "Asked often" : q.tag === "follow" ? "Senior follow-up" : "Core"}</span>`, `<span class="pp-pill">${q.l === "S" ? "Senior" : "Mid"}</span>`];
    if (dk) chips.push(`<span class="pp-pill">${esc(dk.name)} · ${esc(dk.topics[q.c])}</span>`);
    else chips.push(`<span class="pp-pill">${(ROUNDS.find(r => r.key === q.round) || {}).name}</span>`);
    let h = `<div class="pp-xtop"><span>${R.i + 1} / ${d} · say your answer out loud first</span>${st ? `<span>last: ${{ again: "missed", good: "got it", easy: "nailed it" }[st.g]}</span>` : ""}</div>
      <div class="pp-iq"><div class="pp-chips">${chips.join("")}</div><b>${pmd(q.q)}</b></div>`;
    if (!R.open) h += `<button class="pp-btn" onclick="PREP.run.open=true;prepShow()">Show model answer</button><button class="pp-btn q" onclick="ivGrade(null)">Skip</button>`;
    else {
      h += `<div class="pp-ma"><h5>Short answer</h5>${pmd(q.a)}${q.e && q.e.length ? `<h5>Explain</h5><ul>${q.e.map(x => `<li>${pmd(x)}</li>`).join("")}</ul>` : ""}${q.code ? `<h5>Code</h5>${pcode(q.code)}` : ""}${q.n && q.n.length ? `<h5>Expect next</h5><ul>${q.n.map(x => `<li>${pmd(x)}</li>`).join("")}</ul>` : ""}</div>
        <div class="pp-grade"><button class="pp-g1" onclick="ivGrade('again')">Missed<small>tomorrow</small></button><button class="pp-g2" onclick="ivGrade('good')">Got it<small>${ivNext(q.id, 1)}d</small></button><button class="pp-g3" onclick="ivGrade('easy')">Nailed it<small>${ivNext(q.id, 2)}d</small></button></div>`;
      if (q.p) h += `<button class="pp-link" onclick="openDeckAt('${q.deck}','${q.p.id}')">Lesson: ${q.p.c + 1}.${q.p.d} ${esc(q.p.t)} ›</button>`;
    }
    const tm = R.mock ? `<span class="pp-tm" id="ppTm"></span>` : null;
    return { title: R.title, x: true, c: dk ? dk.color : "#2c5d8f", html: h, right: tm, after: R.mock ? () => { const tick = () => { const el = document.getElementById("ppTm"); if (!el) return; const left = Math.round((R.t0 + 180000 - Date.now()) / 1000); el.textContent = (left < 0 ? "+" : "") + fmt(Math.abs(left)); el.classList.toggle("low", left < 0); }; tick(); PREP.timer = setInterval(tick, 1000); } : null };
  },
  /* ── Certifications: list ── */
  ct(){
    const ex = exState();
    const cards = CERTS.map(c => { const h = ex.hist[c.key] || [], best = h.length ? Math.max(...h.map(x => x.pct)) : null, cv = certCov(c);
      return `<button class="pp-cert" onclick="PREP.tab='how';prepOpen('ctd','${c.key}')"><span class="pp-ct"><span class="pp-badge" style="background:${c.c}">${c.badge}</span><span class="pp-g"><span class="pp-t">${esc(c.name)}</span><span class="pp-s">${esc(c.provider)} · exam ${c.code}</span></span><span class="pp-chev">›</span></span>
        <span class="pp-facts"><div><b>${c.n}</b>questions</div><div><b>${c.min}m</b>time</div><div><b>${c.passTxt || c.pass + "%"}</b>to pass</div></span>
        <span class="pp-bar"><i style="width:${cv[1] ? Math.round(cv[0] / cv[1] * 100) : 0}%;background:${c.c}"></i></span><span class="pp-s" style="margin-top:6px">Practice bank ${cv[0]} / ${cv[1]} answered right${best != null ? " · best mock " + best + "%" : " · no mock taken yet"}</span></button>`; }).join("");
    return { title: "Certifications", c: "#8a6410", wide: true, html: `<div class="pp-cols">${cards}</div>
      <div class="pp-note"><b>Jakarta EE:</b> I found no current vendor exam for Jakarta EE when this was checked, so Jakarta EE is covered by the interview track.<br>Checked 2026-11-12. Spring figures come from Broadcom's exam page and exam guide. Oracle's exam pages were down for maintenance, so the OCP figures come from syllabus mirrors and from the indexed text of Oracle's pages; they agree. Prices and rules change: confirm on the provider's page before you pay.</div>` };
  },
  /* ── one certification ── */
  ctd(key){
    const c = certBy(key), t = PREP.tab, qs = certQs(c), ex = exState(), run = rd("jh_prep_run", null);
    const seg = `<div class="pp-seg">${[["how", "How to get it"], ["obj", "Objectives"], ["mock", "Mock exams"]].map(x => `<button class="${t === x[0] ? "on" : ""}" onclick="PREP.tab='${x[0]}';prepShow()">${x[1]}</button>`).join("")}</div>`;
    let h = "";
    if (t === "how") h = `<div class="pp-facts" style="margin:0 0 14px"><div><b>${c.n}</b>questions</div><div><b>${c.min} min</b>time</div><div><b>${c.passTxt || c.pass + "%"}</b>to pass</div><div><b>${c.code}</b>exam code</div><div><b>${c.price}</b>list price</div><div><b>${esc(c.provider.split(" ")[0])}</b>provider</div></div>
      <div class="pp-steps">${c.steps.map(s => `<div><span>${pmd(s).replace(/\*([^*]+)\*/g, "<i>$1</i>")}</span></div>`).join("")}</div>
      <div class="pp-h">Official pages</div><ul class="pp-refs">${c.links.map(l => `<li><a href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])}</a></li>`).join("")}</ul>
      <div class="pp-note">Checked ${c.checked || "2026-11-12"}. Confirm price, rules and retake policy on the provider's page before paying.</div>`;
    else if (t === "obj") h = `<div class="pp-lead">The official exam objectives. The bar is the share of this hub's practice questions for that objective you have answered right at least once. Tap one to drill it.</div><div class="pp-box">${c.objs.map(o => { const ob = certObj(c, o), cv = certCov(c, o);
        return `<button class="pp-cov" ${cv[1] ? `onclick="exStart('${c.key}','obj',${o})"` : "disabled"}><span>${esc(ob.t)}<small>${ob.ch.length ? "Lessons: " + ob.ch.map(chName).map(esc).join("; ") : "No lessons in the hub yet: use the official docs"}</small></span>${bar(cv[0], cv[1])}<b>${cv[1] ? cv[0] + "/" + cv[1] : "—"}</b></button>`; }).join("")}</div>`;
    else {
      const full = Math.min(c.n, qs.length), mins = n => Math.max(5, Math.round(c.min * n / c.n)), hist = (ex.hist[c.key] || []).slice(-6).reverse();
      const weak = c.objs.map(o => [o, certCov(c, o)]).filter(x => x[1][1]).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])[0];
      h = (run && run.cert === c.key ? row(PI.clock, "var(--warn)", "Resume " + (run.kind === "obj" ? "objective drill" : "mock exam"), `Question ${run.i + 1} of ${run.qs.length} · your answers are saved`, "prepOpen('ex')") : "")
        + (qs.length ? row(PI.cert, c.c, "Full mock exam", `${full} questions · ${mins(full)} minutes · pass ${c.pass}%${full < c.n ? " (the real exam has " + c.n + ")" : ""}`, `exStart('${c.key}','mock',${full})`)
        + row(PI.clock, c.c, "Quick mock", `20 questions · ${mins(20)} minutes`, `exStart('${c.key}','mock',20)`)
        + (weak ? row("↓", c.c, "Drill weakest objective", esc(certObj(c, weak[0]).t), `exStart('${c.key}','obj',${weak[0]})`) : "") : `<div class="pp-empty"><b>No questions yet</b>The practice bank for this exam is empty.</div>`)
        + `<div class="pp-note">Each mock draws fresh questions from a bank of ${qs.length}, spread across the objectives and shuffled. Questions are written for this hub in the exam's style; they are not real exam questions.</div>`
        + (hist.length ? `<div class="pp-h">Recent attempts</div><div class="pp-box">${hist.map(x => `<div class="pp-cov"><span>${x.d}<small>${x.kind === "obj" ? "objective drill" : "mock exam"}</small></span>${bar(x.right, x.n)}<b>${x.right}/${x.n}</b></div>`).join("")}</div>` : "");
    }
    return { title: (c.short || (c.key === "spring" ? "Spring Professional" : "OCP Java SE " + c.key.slice(3))), c: c.c, html: seg + h };
  },
  /* ── exam in progress ── */
  ex(){
    const R = rd("jh_prep_run", null); if (!R) return { title: "Mock exam", html: `<div class="pp-empty"><b>No exam in progress</b></div>` };
    const c = certBy(R.cert), bank = {}; certQs(c).forEach(q => bank[q.id] = q);
    const cur = R.qs[R.i], q = bank[cur.id], sel = R.ans[R.i] || [], multi = q.ok.length > 1;
    const unanswered = R.qs.filter((_, i) => !(R.ans[i] || []).length).length;
    const h = `<div class="pp-xtop"><span>Question ${R.i + 1} of ${R.qs.length} · ${esc(certObj(c, q.o).t)}</span><button class="${R.flag[R.i] ? "on" : ""}" onclick="exFlag()">⚑ ${R.flag[R.i] ? "Marked" : "Mark for review"}</button></div>
      <div class="pp-eq">${pmd(q.q)}</div><div class="pp-ch">${multi ? "Choose " + ["", "one", "two", "three", "four"][q.ok.length] + "." : "Choose one."}</div>${pcode(q.code)}
      ${cur.ord.map(j => `<button class="pp-opt${multi ? "" : " rd"}${sel.includes(j) ? " on" : ""}" onclick="exPick(${j})"><i></i><span>${esc(q.opts[j])}</span></button>`).join("")}
      <div class="pp-erow"><button ${R.i ? "" : "disabled"} onclick="exGo(${R.i - 1})">‹ Prev</button><button ${R.i < R.qs.length - 1 ? "" : "disabled"} onclick="exGo(${R.i + 1})">Next ›</button></div>
      <div class="pp-navg">${R.qs.map((_, i) => `<button class="${(R.ans[i] || []).length ? "a" : ""}${R.flag[i] ? " f" : ""}${i === R.i ? " cur" : ""}" onclick="exGo(${i})">${i + 1}</button>`).join("")}</div>
      <button class="pp-btn${unanswered ? " o" : ""}" onclick="exFinish(${unanswered ? "false" : "true"})">${R.sure ? "Tap again to finish with " + unanswered + " unanswered" : unanswered ? "Finish exam · " + unanswered + " unanswered" : "Finish exam"}</button>
      <div class="pp-note">Leaving this screen pauses nothing: the clock keeps running, and your answers are saved so you can resume from the certification page.</div>`;
    return { title: R.kind === "obj" ? "Objective drill" : "Mock exam", x: true, c: c.c, html: h, right: R.end ? `<span class="pp-tm" id="ppTm"></span>` : null,
      after: R.end ? () => { const tick = () => { const el = document.getElementById("ppTm"); if (!el) return; const left = Math.round((R.end - Date.now()) / 1000); if (left <= 0){ clearInterval(PREP.timer); exFinish(true); return; } el.textContent = fmt(left); el.classList.toggle("low", left < 300); }; tick(); PREP.timer = setInterval(tick, 1000); } : null };
  },
  /* ── result ── */
  exres(){
    const S = PREP.res, c = certBy(S.cert), ok = S.pct >= c.pass, wrong = S.items.filter(x => !x.ok).length;
    const by = Object.keys(S.by).map(Number).sort((a, b) => S.by[a][0] / S.by[a][1] - S.by[b][0] / S.by[b][1]);
    const weak = by.find(o => S.by[o][0] < S.by[o][1]);
    return { title: "Result", c: c.c, html: `<div class="pp-sum"><b class="${ok ? "ok" : "no"}">${S.pct}%</b><span>${S.right} / ${S.n} · ${S.kind === "obj" ? "objective drill" : (ok ? "pass" : "below") + " · practice target " + c.pass + "%"}${S.timeout ? " · time ran out" : ""}</span></div>
      <div class="pp-h">By objective</div><div class="pp-box">${by.map(o => { const v = S.by[o], p = v[0] / v[1]; return `<div class="pp-cov"><span>${esc(certObj(c, o).t)}</span><span class="pp-bar"><i style="width:${Math.round(p * 100)}%;background:${p >= .8 ? "var(--right)" : p >= .5 ? "var(--warn)" : "var(--wrong)"}"></i></span><b>${v[0]}/${v[1]}</b></div>`; }).join("")}</div>
      ${wrong ? `<button class="pp-btn" onclick="prepOpen('exrev',true)">Review ${wrong} wrong answer${wrong > 1 ? "s" : ""}</button>` : ""}<button class="pp-btn o" onclick="prepOpen('exrev',false)">Review all ${S.n} questions</button>
      ${weak != null ? `<button class="pp-btn o" onclick="exStart('${c.key}','obj',${weak},true)">Drill weakest: ${esc(certObj(c, weak).t)}</button>` : ""}
      <div class="pp-note">Each explanation names the rule and the lessons that teach it. When the hub and the official docs disagree, trust the docs and tell me.</div>` };
  },
  /* ── review answers ── */
  exrev(onlyWrong){
    const S = PREP.res, c = certBy(S.cert), bank = {}; certQs(c).forEach(q => bank[q.id] = q);
    const items = S.items.filter(x => !onlyWrong || !x.ok);
    return { title: onlyWrong ? "Wrong answers" : "All answers", c: c.c, html: items.map(x => { const q = bank[x.id], ob = certObj(c, q.o);
      return `<div class="pp-rev"><div class="pp-chips"><span class="pp-pill ${x.ok ? "g" : "w"}">${x.ok ? "Right" : x.sel.length ? "Wrong" : "Not answered"}</span><span class="pp-pill">Q${x.n} · ${esc(ob.t)}</span></div><div class="pp-eq">${pmd(q.q)}</div>${pcode(q.code)}
        ${x.ord.map(j => `<div class="pp-opt${q.ok.includes(j) ? " right" : x.sel.includes(j) ? " wrong" : ""}"><i></i><span>${esc(q.opts[j])}${x.sel.includes(j) ? "  ← your answer" : ""}</span></div>`).join("")}
        <div class="pp-fb">${pmd(q.fb)}${ob.ch.length ? `<br><b>Lessons:</b> ${ob.ch.map(chName).map(esc).join("; ")}` : ""}</div></div>`; }).join("") || `<div class="pp-empty"><b>Nothing to review</b></div>` };
  }
};
const fmt = s => (s >= 3600 ? Math.floor(s / 3600) + ":" + String(Math.floor(s % 3600 / 60)).padStart(2, "0") : Math.floor(s / 60)) + ":" + String(s % 60).padStart(2, "0");

/* ───── interview actions ───── */
function ivRound(k){ const q = ids(x => x.round === k); ivStart(ROUNDS.find(r => r.key === k).name, k === "tech" ? pshuffle(q.filter(i => !BQ[i].auto)).concat(pshuffle(q.filter(i => BQ[i].auto))).slice(0, 20) : q); }
function mockPick(){ const w = BANK.filter(q => q.round === "tech" && (!q.auto || q.tag === "often")); const out = pshuffle(w.filter(q => !q.auto)).slice(0, 6).concat(pshuffle(w.filter(q => q.auto)).slice(0, 10)); return pshuffle(out.slice(0, 10)).map(q => q.id); }
function ivStart(title, list, mock){
  if (!list || !list.length) return;
  const run = { title, ids: list.slice(), i: 0, open: false, g: { again: 0, good: 0, easy: 0 }, missed: [], mock: mock || title === "Mock Interview", t0: Date.now() };
  const top = PREP.stack[PREP.stack.length - 1]; PREP.run = run;
  if (top && top.s === "ivrun") prepSwap("ivrun"); else prepOpen("ivrun");
}
function ivNext(id, inc){ const s = (ivState()[id] || { s: 0 }).s; return PSTEPS[Math.min(PSTEPS.length - 1, s + inc - 1)]; }
function ivGrade(g){
  const R = PREP.run, id = R.ids[R.i];
  if (g){ const all = ivState(), cur = all[id] || { s: 0 };
    const s = g === "again" ? 0 : Math.min(PSTEPS.length, cur.s + (g === "easy" ? 2 : 1));
    all[id] = { s, d: plusDays(g === "again" ? 1 : PSTEPS[s - 1]), g }; wr("jh_prep_iv", all);
    R.g[g]++; if (g === "again") R.missed.push(id); }
  R.i++; R.open = false; R.t0 = Date.now(); prepShow(true);
}
function openMock(){ ivStart("Mock Interview", mockPick(), true); }

/* ───── exam actions ───── */
function exStart(key, kind, arg, swap){
  const c = certBy(key); let qs = certQs(c), n;
  if (kind === "obj"){ qs = pshuffle(qs.filter(q => q.o === arg)).slice(0, 10); n = qs.length; }
  else { /* spread across objectives: deal one question per objective in turn */
    n = arg; const by = {}; pshuffle(qs).forEach(q => (by[q.o] = by[q.o] || []).push(q));
    const pick = []; while (pick.length < n){ let took = false; for (const o of pshuffle(Object.keys(by))){ if (by[o].length && pick.length < n){ pick.push(by[o].pop()); took = true; } } if (!took) break; }
    qs = pshuffle(pick); n = qs.length; }
  if (!n) return;
  wr("jh_prep_run", { cert: key, kind, qs: qs.map(q => ({ id: q.id, ord: pshuffle(q.opts.map((_, i) => i)) })), ans: {}, flag: {}, i: 0,
    end: kind === "mock" ? Date.now() + Math.max(5, Math.round(c.min * n / c.n)) * 60000 : null });
  if (swap) prepSwap("ex"); else prepOpen("ex");
}
function exSave(f){ const R = rd("jh_prep_run", null); if (!R) return; f(R); wr("jh_prep_run", R); prepShow(); }
function exPick(j){ exSave(R => { const c = certBy(R.cert), q = certQs(c).find(x => x.id === R.qs[R.i].id); let s = R.ans[R.i] || [];
  if (q.ok.length === 1) s = [j]; else if (s.includes(j)) s = s.filter(x => x !== j); else { s.push(j); if (s.length > q.ok.length) s.shift(); }
  R.ans[R.i] = s; R.sure = false; }); }
function exFlag(){ exSave(R => { R.flag[R.i] = !R.flag[R.i]; }); }
function exGo(i){ const R = rd("jh_prep_run", null); if (!R) return; R.i = i; R.sure = false; wr("jh_prep_run", R); prepShow(true); }
function exFinish(force){
  const R = rd("jh_prep_run", null); if (!R) return;
  if (!force && !R.sure){ R.sure = true; wr("jh_prep_run", R); prepShow(); return; }
  const c = certBy(R.cert), bank = {}; certQs(c).forEach(q => bank[q.id] = q);
  const S = { cert: R.cert, kind: R.kind, n: R.qs.length, right: 0, by: {}, items: [], timeout: R.end && Date.now() >= R.end };
  const ex = exState(), okm = ex.ok[c.bank] = ex.ok[c.bank] || {};
  R.qs.forEach((x, i) => { const q = bank[x.id], sel = R.ans[i] || [];
    const ok = sel.length === q.ok.length && q.ok.every(j => sel.includes(j));
    S.by[q.o] = S.by[q.o] || [0, 0]; S.by[q.o][1]++; if (ok){ S.right++; S.by[q.o][0]++; okm[q.id] = 1; }
    S.items.push({ id: x.id, n: i + 1, ord: x.ord, sel, ok }); });
  S.pct = Math.round(S.right / S.n * 100);
  (ex.hist[R.cert] = ex.hist[R.cert] || []).push({ d: today(), kind: R.kind, right: S.right, n: S.n, pct: S.pct });
  ex.hist[R.cert] = ex.hist[R.cert].slice(-30); wr("jh_prep_ex", ex);
  try{ localStorage.removeItem("jh_prep_run"); }catch(e){}
  PREP.res = S; prepSwap("exres");
}

/* ───── hub rows for Prepare (2026-11-27 one-screen launcher: returns a group block for renderHub) ───── */
function renderPrep(){
  const techN = BANK.length, done = Object.keys(ivState()).filter(i => BQ[i]).length, due = ivDue().length;
  const ex = exState(), best = CERTS.map(c => { const h = ex.hist[c.key] || []; return h.length ? Math.max(...h.map(x => x.pct)) : null; });
  const run = rd("jh_prep_run", null);
  const ms = PROJECTS.reduce((a, p) => a + p.ms.length, 0), md = PROJECTS.reduce((a, p) => a + projDone(p), 0);
  const r = (c, ico, name, desc, pill, on, pct) => `<button class="dk" style="--c:${c}" onclick="${on}"><span class="dk-b">${ico}</span><span class="dk-t"><span class="dk-n">${name}</span><span class="dk-s">${desc}</span>${pct != null ? `<span class="dk-bar"><i style="width:${pct}%"></i></span>` : ""}</span>${pill || ""}<span class="chev">›</span></button>`;
  return `<div class="hgrp"><div class="hgrp-h"><span class="dots"><i style="--c:#2c5d8f"></i><i style="--c:#8a6410"></i><i style="--c:#3d5a3c"></i></span>Prepare</div>`
    + r("#2c5d8f", PI.mic, "Senior interview prep", `${done} / ${techN} questions practised`, due ? `<span class="dk-p due">${due} due</span>` : "", "prepOpen('iv')", Math.round(done / Math.max(1, techN) * 100))
    + r("#8a6410", PI.cert, "Certifications", run ? "Mock exam in progress" : best.some(x => x != null) ? "Best mocks: " + CERTS.map((c, i) => best[i] != null ? c.code + " " + best[i] + "%" : "").filter(Boolean).join(" · ") : "OCP 21 · 17 · Spring · AWS Developer", run ? `<span class="dk-p due">Resume</span>` : "", "prepOpen('ct')")
    + r("#3d5a3c", PI.code, "Mastery projects", `${md} / ${ms} milestones`, "", "prepOpen('pj')", Math.round(md / Math.max(1, ms) * 100))
    + `</div>`;
  /* The Mock Interview hub tile was removed on 2026-11-19 (owner: redundant). It stays inside Senior interview prep › Quick drills. */
}
