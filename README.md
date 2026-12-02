# Java Hub

A single-file HTML study hub for senior Java roles, certifications and AI, built for an Android tablet
(portrait and landscape). Open `app/java-hub.html` in a browser; progress is saved in the browser.

Decks: Java, Algorithms, Spring, Jakarta EE & JPA, SQL, System Design, AWS for Java developers,
AI with Java, AI with Python, Supplements, Skill gaps. Prepare: interview prep, certifications
(OCP 21/17, Spring Professional, AWS DVA-C03) with mock exams, mastery projects.

## Files
| Path | What |
|---|---|
| `app/java-hub.html` | The app (the only file sent to the tablet). Design rules are comments at the top. |
| `build.py` | Builds the app from `src/` and `lessons/`. Lesson file format is in its docstring. |
| `src/` | Deck template, styles, code boxes, Prepare section. |
| `lessons/` | Lesson, drill, interview and exam-bank sources (one DSL, numbered files per deck). |
| `docs/STATUS.md` | Build status, open items, workflow and send log. Start here. |
| `docs/plans/` | Deck plans. |
| `mocks/` | Design mocks (approved and options). |
| `tools/` | Tests and helpers (below). |
| `archive/cards/` | The earlier flash-card version, kept for reference. |

## Build and test
```
python3 build.py
node tools/render-test.js
node tools/columns-test.js
node tools/fit-check.js
python3 tools/pyverify.py lessons/py.txt
python3 tools/fmt.py lessons
```
- `build.py`: Python 3 standard library only; idempotent; prints counts.
- `render-test.js`: opens every deck, Prepare screen and mock exam; reports page errors.
- `columns-test.js`: checks no layout uses more than 2 columns (phone, tablet portrait, landscape).
- `fit-check.js`: checks the hub fits one screen in landscape and portrait.
- `pyverify.py`: runs the Python code blocks of a lesson file and compares the stated outputs.
- `fmt.py`: lesson formatter (one statement per line); `--write` to apply.
- The JS tests need Node and Playwright with Chromium; screenshots land in the current folder.

## Workflow
The repo is the source of truth. Pull first, edit `lessons/` / `src/`, rebuild, run the tests,
commit with `docs/STATUS.md` updated in the same commit, push, then send `app/java-hub.html`.
New content goes in new numbered lesson files so saved progress stays stable.
