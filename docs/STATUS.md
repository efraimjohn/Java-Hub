# Java hub — build status (resume here)

Goal: big enough to review for and pass a senior Java developer role and the official certifications
(Oracle OCP Java SE 21 / 17, Spring Certified Professional). Approved mock: `update-mocks.html`.

## Repo and workflow (since 2026-12-02)
- Source of truth: GitHub **efraimjohn/java-hub** (branch `main`). The Claude Project copies are retired.
- New chat: clone the repo, read this file and `README.md`, then continue with the first open item.
- Change: edit `lessons/`, `src/` or `build.py` → `python3 build.py` (rebuilds `app/java-hub.html`) →
  `node tools/render-test.js`, `tools/columns-test.js`, `tools/fit-check.js` → commit with this file updated
  **in the same commit** → push → send `app/java-hub.html` to Soup → add a line to the send log below.
- Append new content in NEW files (`java-10.txt`, `exam-ocp-3.txt`, …) so ids and saved progress stay stable.
- Read the DESIGN RULES comment at the top of `app/java-hub.html` and the docstring in `build.py` (lesson format).

## Send log (hub file delivered to the tablet)
| Date | Commit | Note |
|---|---|---|
| 2026-12-02 | (first repo commit) | Round 20 build, migrated to GitHub unchanged |

## Files
- `app/java-hub.html` — the deliverable (hub + deck template + generated data).
- `build.py` — parses lessons, installs `src/` into the HTML, writes the data block.
- `src/` — deck template, code boxes, hub Prepare section (6 files).
- `lessons/<deck>*.txt` — decks: java, jee, sql, spring, design, ai, py, aws, algo, sup, gaps.
- `lessons/interview*.txt` — interview-only rounds; `lessons/exam-*.txt` — mock-exam banks (ocp, spring, aws).
- `docs/plans/` — deck plans; `mocks/` — approved and option mocks; `tools/` — tests and helpers; `archive/cards/` — old flash-card version.

## Checklist
- [x] 1. Engine: code drills (DR), extra example tabs (XE), interview questions (IQ), exam bank (MQ) in build.py + deck template
- [x] 1. Hub: new subtitle, Prepare and Supplements sections, "Why this deck" in every References page
- [x] 1. Prepare UI: Senior interview prep (rounds, by deck/chapter, quick drills, spaced grading), Certifications (how to get it, objectives, mock exams), timed mock exam with review, Mock Interview
- [x] 2. Supplements deck content: 11 subdecks (bash, git, Docker, nginx, JSON, XML, HTML, CSS, TypeScript, Angular, Node.js)
- [x] 3a. Interview rounds in `interview.txt`: 12 coding, 6 system design, 10 behavioural
- [x] 3b. Java deck `java-6.txt`: 37 interview questions with model answers, 26 code drills, 6 extra examples (outputs verified on JDK 21)
- [x] 3c. Interview questions with model answers: Spring 20, Jakarta EE/JPA 12, SQL 9, System Design 10 (`spring-3.txt`, `jee-3.txt`, `sql-3.txt`, `design-3.txt`)
- [x] 4. Exam banks: OCP 88 questions (objectives 0–10; every code question compiled and run on JDK 21), Spring 58 (sections 0–5). To grow: `exam-ocp-2.txt`, `exam-spring-2.txt`; target 150+ each so two full mocks do not overlap
- [ ] 5. More code drills and extra examples. Now: Java 26 drills + 6 example tabs, SQL 4, Spring 2, JPA 1. Target: 2+ drills on every code-bearing point (use `AT: n` in new files; run Java outputs on a JDK before saving)
- [x] 6. OCP gap lessons: Java chapter 15 "Modules, I/O, localization & JDBC" (`java-7.txt`, 7 points, 6 quiz questions)
- [ ] 6b. Hand-written interview questions for the chapters that only have the automatic "Explain: <point>" question
- [ ] 7. Verify content section by section against the official docs (JLS, JDK API, Spring reference)

## Notes
- Exam facts checked 2026-11-12: OCP 21 = 1Z0-830, 50 questions, 120 min, 68%, US$245; OCP 17 = 1Z0-829, 50 questions, 90 min, 68%;
  Spring = 2V0-72.22, 60 items, 130 min, scaled 300, Pearson VUE (Broadcom exam guide). Oracle figures came from a syllabus mirror, not Oracle's own page.
- Mock-exam questions are written for the hub in exam style. They are not real exam questions.

## Counts after the 2026-11-12 build
390 lesson points, 300 chapter-quiz questions, 56 look-alikes, 33 code drills, 88 hand-written interview questions
+ 28 interview-only (12 coding, 6 system design, 10 behavioural) + 349 automatic "Explain" questions = 465 in the interview bank;
exam banks: OCP 88, Spring 58.

## Round 2 (2026-11-12, "grow everything") — done
- [x] `exam-ocp-2.txt`: +107 OCP questions (bank 195). Outputs run and compile claims checked on JDK 21.
- [x] `exam-spring-2.txt`: +93 Spring questions (bank 151). NOT run against a Spring build.
- [x] `java-8.txt`, `spring-4.txt`, `jee-4.txt`, `sql-4.txt`, `design-4.txt`: more interview questions and code drills.
      Java drill outputs run on JDK 21; SQL solutions run on SQLite where the syntax is portable.
- [x] `interview-2.txt`: +10 coding (run on JDK 21), +4 system design, +4 behavioural.
- [x] build.py: files load base-first then in NUMERIC order (`parts()`), so ids stay stable when files are added.

## Round 3 (2026-11-12, "finish the open items") — done
- [x] Ran every Java predict exercise and output quiz from the original lessons in jshell. One was wrong and is fixed:
      java.txt "Fail-fast iterators" predicted ConcurrentModificationException for a list where it does not throw.
- [x] Reviewed the Java version claims (V: tags, "since Java N" statements) and the non-Java predict/output exercises by reading; none changed.
- [x] `sup-2.txt`: 16 interview questions + 15 drills across the 11 subdecks. Supplements' hand-written questions now join the interview bank.
- [x] `design-5.txt` (11 drills, 2 questions), `jee-5.txt`, `sql-5.txt`, `java-9.txt`, `spring-5.txt`: every chapter in every deck now has
      at least one hand-written interview question and one drill, except where noted under Still open.
- [x] Spring exam facts: third-party guides give about US$250 and say the exam is based on Spring Framework 5.3 / Boot 2.7 (shown on the cert page).
- [ ] Oracle's own exam pages could not be fetched (the site rejects automated requests). OCP 17 figures now have a second source
      (the Pearson programmer's guide appendix: 50 questions, 90 minutes, 68%). OCP 21 still rests on third-party syllabus pages.

## Round 4 (2026-11-12) — outside help (Grok) and what it settled
- [x] Spring exam facts confirmed on Broadcom's own pages (fetched directly afterwards): US$250, 60 questions, 130 minutes, 300 scaled,
      "Spring Certified Professional 2024", exam guide references Spring Framework 5.3 and Spring Boot 2.5, guide last updated 26/01/2024.
      Expiry is not stated on either page.
- [~] OCP facts: Oracle's pages were down for maintenance. Grok read the indexed snippets of the official URLs: 1Z0-830 = 50 questions,
      120 min, 68%, Multiple Choice, proctored online, US$245 on the buy-exam page; 1Z0-829 = 50, 90 min, 68%. They match what the hub shows.
      Still worth one look at the live page before booking.
- [x] Spring/JPA/Jakarta EE drills: all 30 solutions compiled by Grok on Boot 3.3.5 / Framework 6.1.14 / Security 6.3.4 / Jakarta EE API 10
      (build logs + full project archive; I read the archive and matched each drill's lines). Compiled only, nothing was run.
      Differences found in the archive that his table did not mention: jee-10.1 used OptimisticLockingFailureException (drill changed to match);
      second alternatives not included for jee-9.1 (@EntityGraph), jee-9.4 (interface projection), spring-7.2 (unchecked exception);
      two public types made package-private to share a file. His first "all 30 compile" table was wrong and he withdrew it.
- [ ] Oracle-specific SQL (4 drills) not run on an Oracle database: Grok had none.

## Round 5 (2026-11-12/13) — look and layout
- [x] Hub tablet landscape: tiles in 2 columns (owner's choice).
- [x] Solid-colour hub tiles (option B from `tile-mocks.html`) were applied on 2026-11-12 and reverted on 2026-11-13 at the owner's request.
- [x] Hub home order is now Decks, Supplements, Prepare.
- [x] Three book themes added to Settings › Theme: C book, Java book, Handbook (mocks: `theme-mocks-2.html`). Fonts load on demand.

## Handoff notes
DESIGN RULES §19 in java-hub.html holds the handoff notes for any editor (what is generated, id rules, traps, what is verified,
exam facts, assumed decisions, open items). Part J is rewritten by build.py on every build. Keep §19 and this file in step.

## Counts now
390 lesson points · 300 chapter-quiz questions · 56 look-alikes · 135 code drills
Interview bank 609 = 214 hand-written in the decks + 46 interview-only (22 coding, 10 system design, 14 behavioural) + 349 automatic "Explain: <point>".
Exam banks: OCP 195, Spring 151.

## Still open
- [ ] Run (not only compile) the Spring and JPA drills: tests, context start-up, queries against a database. Maven Central is blocked in the build sandbox.
- [ ] Read the lesson prose section by section against the JLS / JDK API / Spring reference. Done so far: runnable Java exercises,
      Java version claims, and the Spring spot check listed above. The prose of the JPA, SQL and System Design lessons is unverified.
- [ ] Look at Oracle's live exam page once before booking (it was down for maintenance on 2026-11-12).
- [ ] Decide: main exam target (assumed OCP Java SE 21) and whether to keep the behavioural round (kept).

## Round 6 (2026-11-14) — AI with Java deck (key `ai`, violet #6b4fa0, sixth tile) — done
Plan: `ai-deck-plan.md`. Owner studies on an Android tablet now, PC in about 6 months: "Try it" lines (I:) start with "Tablet:" or "PC later:".
- [x] Wiring: DECKS entry in java-hub.html (before `sup`), `"ai"` in build.py DECKS, `#` comments highlighted for the ai deck in src/deck-body.html.
- [x] `lessons/ai.txt` (chapters 1-3), `ai-2.txt` (4-8), `ai-3.txt` (9-11 + look-alikes): 77 points, 53 quiz questions, 11 look-alikes, 15 drills, 23 interview questions, 22 extra example tabs (many are Python).
- [x] Run on JDK 21 / Python 3.13: every stated output; the plain Java HTTP, retry and streaming code against a local test server; Python, NumPy, pandas snippets. All matched.
- [x] Render test on phone and landscape: every point, quiz, look-alike and References page of all 7 decks, and all 709 interview-bank questions, with no errors.
- [x] DESIGN RULES §19 F, H, I updated.
Doc facts read on 2026-11-14: Spring AI stable is 2.0.2 (Boot 4.0/4.1; 1.x is the Boot 3 line); LangChain4j is 1.23.0 (`ChatModel`, formerly `ChatLanguageModel`).
Not verified: Spring AI and LangChain4j code is read from the docs, not compiled. Not run: Jackson snippets, Ollama, pgvector, ONNX Runtime, DJL, Tribuo, FastAPI, the Python OpenAI client.

## Counts now (2026-11-14)
467 lesson points · 353 chapter-quiz questions · 67 look-alikes · 150 code drills
Interview bank 709 = 237 hand-written in the decks + 46 interview-only + 426 automatic "Explain: <point>".
Exam banks: OCP 195, Spring 151.

## Still open (adds to the list above)
- [ ] AI deck: compile and run the Spring AI / LangChain4j examples in a real project once a PC is available; re-read on a new major version.

## Round 7 (2026-11-14) — layout: max 2 columns anywhere (owner)
- [x] Tablet landscape deck home: side column + ONE chapter column (was side + 2). Cheat sheet 2 columns (was 3). Answer options max 2 (was 4).
- [x] Prepare: rounds grid and "By chapter" / certification cards max 2 (were 4 and 3). Settings theme picker 2 per row (was 3).
- [x] Rule written into DESIGN RULES §5. Exceptions kept: one-row button sets (Again/Good/Easy), the exam-facts row, the 30-day strip and question-number grid.

## Round 8 (2026-11-19) — Supplements: groups + fundamentals — done
Owner: "group sub decks if frontend or DevOps or something else. also add more content on the fundamentals".
To resume: do the first unchecked item. New points go in NEW files and use `O:` weights (for example `O: 1.5`) so they show
before the workflow points without changing any id.
- [x] Groups: `groups` on the sup DECKS entry (DevOps & command line 0-3, Data formats 4-5, Frontend & JavaScript 6-10);
      src/deck-body.html chOrder() shows headings in the chapter list and cheat sheet; .lx-grp in src/deck.css.
- [x] `lessons/sup-3.txt`: 25 fundamentals points (bash 5, git 5, Docker 5, nginx 4, JSON 3, XML 3), 22 quiz, 8 look-alikes. bash, git, jq, xmllint outputs run; Docker and nginx not run.
- [x] `lessons/sup-4.txt`: 22 fundamentals points (HTML 4, CSS 4, TypeScript/JavaScript 5, Angular 6, Node.js 3), 21 quiz, 8 look-alikes.
      Run: node 22, tsc --strict, npm semver, Chromium for HTML/CSS. Angular code not run (no packages here).
- [x] Bug found by the render test: the Supplements deck did not open after sup-3 (nginx text `\.php$` + backtick was read as a
      `$`` replacement pattern by String.replace in openDeck). Fixed with replacer functions; trap written into §19 D.
- [x] Version chips: V: values must not end in "+" (the chip adds it). Fixed ai.txt "Java 11" and the Angular tags.
- [x] t8.js (all 7 decks, 709 bank questions, all certs) and t9.js (max 2 columns) pass with no page errors. §18, §19 D and F updated.

## Counts now (2026-11-19)
514 lesson points · 396 chapter-quiz questions · 83 look-alikes · 150 code drills
Supplements: 88 points (was 41), 82 quiz, 16 look-alikes. Interview bank 709. Exam banks: OCP 195, Spring 151.
- [x] Owner asked whether Mock Interview and Senior interview prep are redundant: yes. The Mock Interview hub tile is removed;
      the same mock stays in Senior interview prep › Quick drills (src/prep.js renderPrep, DESIGN RULES §18).

## Round 9 (2026-11-19) — deck home like the N4 Grammar hub (owner screenshot)
- [x] One centred column at every width (the landscape side-column split is removed): Daily rings → caption + 30-day strip as one row of
      pills → Review: Mastery + Daily Review side by side, Weak spots → Quick reference (full width) → Chapters (2 columns).
- [x] Mastery (studied points at Known or higher, mastered count, "slipping" = graded Again in 7 days) and Weak spots (Again 3+ times or
      in 7 days; opens a review of up to 10). Read from existing storage only (tags, srs_history); no new keys, nothing to migrate.
- [x] DESIGN RULES §5 updated. t8.js and t9.js pass with no page errors.

## Round 10 (2026-11-19) — side margins (owner chose option A of margin-mocks.html)
- [x] Tablet landscape content width 1120px (about 80px margins at 1280): hub .wrap 1184px, deck home/cheat sheet 1168px, Prepare 1168px
      (all including their padding). DESIGN RULES §5 updated. t9.js passes.

## Round 11 (2026-11-26) — code formatting, list answers, code boxes, Tutorial theme (owner)
Owner: "code to be properly formatted. do not put multiple code lines in a single line. same goes for explaining text in list or
bullets. each item new line. maybe add obvious code snippet text box ui? with color coding etc? also add a new theme to be like
programming tutorial website blogs like geeksforgeeks or w3schools" (sent saved copies of both sites' Java tutorial pages).
- [x] Code: every fenced line with several statements or a one-line `{ … }` body is now one statement per line (about 215 lines in
      30 lesson files; a script did the simple cases, 15 by hand). Checked: the change is whitespace and line breaks only, apart from
      comments moving to the opening line. Kept on purpose: `if (x) return y;`, a `for (…; …; …)` header, `case X -> expr;`.
      Rule for new content: one statement per line, braces on their own lines, in every language.
- [x] Lists: lesson files accept "- item" lines after K, S, W, IA, PF, QF, DF, MF and LH (build.py); the app shows one item per line.
      13 run-on answers converted (for example the four access levels).
- [x] Code boxes everywhere (src/code.js + src/code.css, installed into decks and Prepare by build.py): language label (guessed from
      the code, or the example tab's name), line count, Copy, line numbers, colour-coded tokens for Java, TypeScript/JavaScript,
      Python, SQL, shell, JSON, HTML/XML, CSS, YAML, properties, Dockerfile, nginx and plain text.
- [x] Sixth theme "Tutorial" (Settings › Theme): white page, dark top bar, grey example panels, white code box with a coloured edge,
      note / warning / say-it boxes. Fonts: Source Sans 3 / Source Code Pro (load on demand).
- [x] DESIGN RULES §16 updated. t8.js and t9.js pass with no page errors.
- [ ] NOT SAVED TO THE PROJECT YET (2026-11-26): the reformatted copies of 30 lesson files (java*, jee*, spring*, sql*, design*,
      exam-*, interview*, sup.txt, sup-2.txt). The project tool only rewrites a doc after reading it back in the same chat, and
      reading all of them was too large for one session. java-hub.html, src/*, build.py, ai.txt, ai-2.txt, sup-3.txt and sup-4.txt
      ARE saved. Until the lessons are saved, do not rebuild from the project's lesson files: the old one-line code would come back.
      The updated copies are parked in the project at claude/java-hub/pending/<name>.txt (30 files). To finish: for each one,
      download both pending/<name>.txt and lessons/<name>.txt with project_read, project_write lessons/<name>.txt from the
      pending copy, then delete pending/<name>.txt. When the folder is empty, tick this item.

## Round 12 (2026-11-26) — hub deck tiles (owner chose option A of tile-mocks-2.html)
- [x] Main decks grouped: Language (Java) · Backend frameworks (Spring, Jakarta EE) · Data & design (SQL, System Design) · AI.
      DECK_GROUPS in the hub JS; a deck not listed there goes last, ungrouped.
- [x] Tile borders 2px, tinted with the deck colour (all looks).
- [x] Not-started cue: a deck with no point ever marked Studied is dimmed with a "Not started" pill (Supplements too).

## PENDING — agreed ideas, not built (owner, 2026-11-26)
Three pending items, in the owner's numbering:
1. Java AI expansion (below)  2. Mastery projects per deck (below)  3. AI with Python deck (below; plan in py-deck-plan.md)
- [ ] AI with Java expansion: chapters 12-18, about 55 points (full list and sources in ai-deck-plan.md, "Expansion approved").
- [ ] Projects to show mastery (owner's suggestion: "ideal project to make to apply what are learned in each deck subgroup or
      one app per deck"). Study the decks first, then add. Starting ideas to refine:
      - Java: a ledger / order-processing engine (OOP, records, sealed types, collections, streams, exceptions, virtual threads, I/O).
      - Spring: a secured REST service (Boot, Data JPA, validation, Security, tests, Actuator).
      - Jakarta EE: the same service on Jakarta EE (JAX-RS, CDI, JPA, transactions, messaging) to compare.
      - SQL: schema + migrations + reporting queries (windows, CTEs) + an indexing / EXPLAIN tuning write-up.
      - System Design: a design doc with ADRs for one system (e.g. checkout), plus one piece built for real.
      - AI with Java: a support assistant (Spring AI, pgvector RAG, tools, evals, cost and safety limits).
      - Supplements: DevOps (Docker + nginx + CI pipeline for the Spring service); Data formats (import/export with validation);
        Frontend (an Angular app on the Spring API).
      - Capstone: one full-stack "shop" that joins them.
      Open questions: one project per deck or per subgroup; where it lives in the hub (a "Project" chapter per deck with
      milestones and a checklist, or a Prepare section); tablet-only steps vs PC steps; rubric ("done when…").
- [ ] AI with Python deck (owner, 2026-11-26: "add python deck now for ai … add python fundamentals before the main ai chapters").
      Plan: py-deck-plan.md — Part A Python fundamentals (8 ch, ~51 pts), Part B data & ML (NumPy, pandas, scikit-learn, PyTorch;
      4 ch, ~25 pts), Part C AI apps in Python (calling models, Hugging Face, RAG, agents, serving, fine-tuning; 6 ch, ~35 pts).
      ~111 points. Hub group AI with AI with Java. Decisions to confirm are listed at the end of the plan.

## Round 13 (2026-11-26) — barebones for pending items 2 and 3 (owner: "add the ideal projects and the python deck without the actual content yet")
- [x] AI with Python deck in the hub: key `py`, mustard #b88a00, 18 chapters in three parts (Part A Python fundamentals 1-8,
      Part B data & ML 9-12, Part C AI apps 13-18), `planned:true` (hub pill "Planned"), no lessons. Hub group AI = AI with Java +
      AI with Python. build.py DECKS includes "py". Next: write lessons/py.txt … from py-deck-plan.md.
- [x] Mastery projects in Prepare (src/prep.js PROJECTS, screens pj / pjd, ticks in jh_prep_proj): one draft project per deck,
      three for Supplements (DevOps, Data formats, Frontend) and a capstone, each with goal, skills and 4-5 milestones tagged
      Tablet / PC / Colab. Next: refine the milestones after reviewing each deck; decide whether each deck also links to its project.
- [x] Still pending in full: item 1 (AI with Java chapters 12-18), item 3 lessons, item 2 refinement.

## Round 14 (2026-11-26) — AI with Java expansion, chapters 12-18 — IN PROGRESS
To resume: do the first unchecked item. Plan and sources: ai-deck-plan.md "Expansion approved". New files only; @ 11..17.
- [x] lessons/ai-4.txt: @ 11 Inside the model (10), @ 12 Advanced prompting & context engineering (7), @ 13 Advanced RAG (7). 24 points, 16 quiz, 9 interview questions, 1 drill; Java outputs run on JDK 21. Saved to the project.
- [x] lessons/ai-5.txt: @ 14 Agents in depth (9), @ 15 Evaluation engineering (7). 16 points, 10 quiz, 7 interview questions; Java outputs run; Spring AI evaluator example matches the reference (not compiled). Saved.
- [x] lessons/ai-6.txt: @ 16 Fine-tuning & data (6), @ 17 Running AI at scale (9) + 9 look-alikes. Java outputs run.
- [x] DECKS ai: 7 new topics, groups Part 1 (1-11) / Part 2 (12-18), 10 new refs (Karpathy, 3Blue1Brown, CS336, Huyen, Anthropic agents, Berkeley, PEFT, vLLM, MIT, SJTU link), covers/checked/map text.
      Note: H: lines must not use **bold** (the renderer reads it as a label); stripped in ai-4/ai-6.
- [x] Run stated outputs; render tests t8/t9 pass; saved; java-hub.html sent.
AI with Java now: 132 points, 90 quiz, 20 look-alikes, 17 drills, 45 interview questions. Round 14 DONE. Next: AI with Python lessons (ask owner first).

## Round 15 (2026-11-26): AWS + Algorithms decks (barebones), Skill gaps deck
- New plans: aws-deck-plan.md (15 chapters, DVA-C03 from 1 Dec 2026), algo-deck-plan.md (16 chapters, Java patterns).
- DECKS: `aws` (#c26a00, planned, 3 groups) and `algo` (#00796b, planned, 3 groups) with topics, why/covers/map, refs. No lessons yet.
- New Supplements deck `gaps` "Skill gaps to study" (lessons/gaps.txt, 7 points, one per gap: Kafka, Math for AI, Kubernetes,
  Observability, NoSQL & caching, Testing craft, Security). When a gap gets a deck, add "Now a deck: …" to its point.
- DECK_GROUPS: Language & CS [java, algo] · Backend frameworks · Data & design · Cloud [aws] · AI [ai, py].
- build.py DECKS adds aws, algo, gaps. t8 and t9 pass.
- PENDING now: 1 Java AI expansion (DONE in Round 14) · 2 mastery projects refine · 3 AI with Python lessons ·
  4 AWS lessons + DVA-C03 bank · 5 Algorithms lessons.

## Round 16 (2026-11-26) — AI with Python lessons — IN PROGRESS
Owner: "go do python ai deck" (defaults taken: name/colour as planned, full Part A, build now). Plan: py-deck-plan.md.
To resume: do the first unchecked item. Every Python output stated in Parts A and B is run on Python 3.13 before saving.
- [x] src/deck-body.html: in the py deck, unlabelled code shows as Python (shell sessions as Shell) via pyHint().
- [x] lessons/py.txt: @0-3 (27 points, 18 quiz, 7 interview, 2 drills). All outputs run (scratchpad pyv/verify.py). Saved.
- [x] lessons/py-2.txt: @4-7 (24 points, 17 quiz, 7 interview). Outputs run incl. mypy, ruff, pytest; httpx example not run. Saved. Checker: tools/pyverify.py <lesson file>
- [x] lessons/py-3.txt: @8-11 (25 points, 17 quiz, 7 interview). NumPy, pandas, sklearn, matplotlib outputs run; PyTorch not run (not installed). Saved.
- [x] lessons/py-4.txt: @12-14 (18 points, 12 quiz, 5 interview). Plain Python/NumPy/sklearn outputs run; SDK and framework code from docs, not run. Saved.
- [x] lessons/py-5.txt: @15-17 (17 points, 12 quiz, 6 interview) + 12 look-alikes. Plain Python/NumPy outputs run; SDK/framework code from docs, not run. Saved.
- [x] DECKS py: planned removed, checked/why/covers/map text, 43 refs; pyHint also detects Dockerfiles. t8/t9 pass. Saved; java-hub.html sent.
      Trap hit and fixed: replacing the py entry by slicing up to the Supplements comment also deleted the aws and algo
      entries (they sit between). Restored from the project copy. Edit DECKS entries by their own start and end only.
AI with Python now: 111 points, 76 quiz, 12 look-alikes, 32 interview questions, 18 example tabs. Round 16 DONE.
PENDING now: 2 mastery projects refine · 4 AWS lessons + DVA-C03 bank · 5 Algorithms lessons · 30 pending/ lesson files to move.

## Round 17 (2026-11-26) — AWS for Java developers lessons + DVA-C03 bank — IN PROGRESS
Owner: "ok go" (after the pending list; AWS first because DVA-C03 starts 1 Dec 2026). Plan: aws-deck-plan.md.
Facts read 2026-11-26 from docs.aws.amazon.com (DVA-C03 guide: 4 domains, 12 task statements, 720/1000 to pass, 65 questions
(50 scored), 130 min, US$150; CLF-C02 and AIF-C01 still current), SQS 1 MiB (Aug 2025), Lambda async 1 MB (Oct 2025),
Free Tier credits + 6-month free plan (Jul 2025). AWS SDK / CDK Java code cannot be compiled here (Maven blocked): read, not run.
To resume: do the first unchecked item. New files only.
- [x] lessons/aws.txt: @0-4 (30 points, 23 quiz, 7 interview, 1 drill). JSON validated; SDK/CLI not run. Saved. (src/code.js: aws/sam/cdk/eksctl lines count as Shell.)
- [x] lessons/aws-2.txt: @5-9 (31 points, 22 quiz, 7 interview). JSON validated, Java sums run; templates/SDK not deployed. Saved.
- [x] lessons/aws-3.txt: @10-14 (28 points, 20 quiz, 6 interview) + 12 look-alikes. Saved. Deck now 89 points, 65 quiz, 20 interview.
- [x] lessons/exam-aws.txt + exam-aws-2.txt: DVA-C03 bank, 146 questions over the 12 task statements (11-13 each), incl. choose-two.
- [x] build.py BANKS += "aws"; src/prep.js CERTS += dva03 (short title, checked date, 12 objectives → aws chapters); Certifications subtitle; PROJECTS += "Orders on AWS" (6 milestones).
- [x] DECKS aws: planned off, checked text. t8 (incl. dva03 bank by objective) and t9 pass; mock exam screen checked. Saved; java-hub.html sent.
AWS deck now: 89 points, 65 quiz, 12 look-alikes, 20 interview; DVA-C03 bank 146. Round 17 DONE.
PENDING now: Algorithms lessons · mastery projects refine · py drills (target ~40) · 30 pending/ lesson files to move · older open items.

## Round 18 (2026-11-26) — Python drills + mastery projects refined (owner: "do 2 and 3")
- [x] lessons/py-6.txt: 41 code drills added with AT to existing py points (py deck 2 → 43 drills): out / bug / write,
      Parts A, B and plain-Python Part C. Every out drill run (first DO = actual output); every solution runs.
- [x] src/prep.js PROJECTS refined after reviewing every deck: 13 projects (new: Algorithms "Pattern practice sets"),
      84 milestones, each tagged with the deck chapters it applies ([text, where, [chapters]]), plus "done when" checks
      and a stretch goal per project; "draft" labels removed. Milestone order changed, so ticks on the old drafts may move.
- [x] t8, t9 and a projects check (all chapter numbers valid) pass. Saved; java-hub.html sent.
PENDING now: Algorithms lessons · AWS drills · 30 pending/ lesson files to move · older open items.

## Round 19 (2026-11-27) — hub on one screen (owner: "mostly A with C's Today", fit-mocks.html)
- [x] Hub is now a launcher: Today panel (total due, the deck with most due, streak, points studied today, decks started,
      interview due, 14-day study strip, Review/Continue button) + compact deck rows (badge, name, known count, progress line,
      pill: due / All clear / Complete / Not started / Planned) in group blocks with colour dots and group % known.
      Two balanced columns from 700px (tablet portrait too); one column on phones. Prepare is a group block in the same flow.
- [x] Fits with no scrolling on the owner's tablet: landscape 1280×612 CSS px (content bottom 593), portrait 800×1100 (786).
- [x] Code: renderHub()/deckRow()/grpHtml()/todayHtml() in the hub JS (old tileHtml kept, unused); src/prep.js renderPrep()
      now returns the Prepare group block; openDeck saves jh_last_deck (Continue target when nothing is due).
      Rings and Mastery bar left the hub tiles (still on each deck's home). Look overrides added for .dk/.today.
- [x] t8 and t9 pass (today-strip is a strip exception like the 30-day strip).

## Round 20 (2026-12-02) — Stanford CS 329Z "Engineering AI Agents" as a supplement (owner: "go")
- [x] Read slides 9-13 and the lecture 20 readings (no licence stated: our own words, links back).
- [x] lessons/ai-7.txt: 5 points — ai-15.10 coding agents & agent-computer interface, ai-16.8 agent benchmark design
      (Terminal-Bench format, task QA, honest reporting), ai-17.7 data for agents, ai-17.8 choosing what to train on,
      ai-17.9 optimise prompts or weights (MIPROv2, GEPA, GRPO); 4 quiz, 2 interview questions.
- [x] lessons/py-7.txt: py-16.7 DSPy (signatures, modules, MIPROv2/GEPA, save) — read, not run (DSPy not installed).
- [x] DECKS ai refs +15 (course, lecture-to-chapter "watch next" notes, DSPy); py refs +4; ai "checked" note.
- [x] t8, t9 pass. Saved; java-hub.html sent. Not added: an "open problems" point (lecture 22 has no material yet).
