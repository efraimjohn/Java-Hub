# Java Hub — Plan & status (updated 2026-11-05)

Purpose: review, sharpen and prepare for interviews/new work (senior Java dev; skills rusting from less hands-on coding and AI reliance).

## Structure (lessons edition)
Hub (Kanji/Vocab-hub tiles + SRS, 8 themes, Settings for Java/Boot/DB at work) → 5 decks laid out like the Grammar hub:
- Daily ring · Daily Review (recall a point from its title + cues) · Cheat sheet (one line per studied point) · Look-alikes · Chapters
- Chapter = numbered points (1.1, 1.2…) + a Chapter quiz
- Point (lesson) sections: Predict first · Key idea · How it works (labelled steps) · Compare table · Example · Watch out · Investigate · Say it · Interview follow-ups · Legacy way · Check yourself
- Chapter quiz: pick / what prints / spot the bug / explain (answer first, then tick key points). Tags: Asked often, Senior follow-up, Code reading. A miss links to its point.
- Removed: deck Quiz screen, "Quiz this card".
- Tablet (≥ 900px): hub tiles in 2 columns; deck chapters and cheat sheet in 2–3 columns; chapter + lesson side by side (two panes), like the Grammar hub.
Research basis: retrieval practice, spacing, PRIMM predict-first, subgoal labels, self-explanation, interleaving, contrasting cases.

## Content (342 points · 255 quiz questions · 56 look-alikes)
| Deck | Points | Quiz | Look-alikes |
|---|---|---|---|
| Java (14 ch) | 116 | 89 | 22 |
| Jakarta EE incl. JPA (12 ch) | 60 | 44 | 8 |
| SQL, Oracle-first (10 ch) | 58 | 42 | 8 |
| Spring (11 ch) | 61 | 47 | 10 |
| System Design (8 ch) | 47 | 33 | 8 |
Java basics added 2026-11-05 and shown first in their chapters: four pillars of OOP, JDK/JRE/JVM, Object methods, static, final/finally/finalize, constructors/this/super, access modifiers, String vs StringBuilder vs StringBuffer, shallow vs deep copy, HashMap vs Hashtable vs HashSet, Array vs ArrayList, fail-fast vs fail-safe, creating threads; individual patterns: Singleton, Factory, Builder, Strategy, Observer, Template method, Decorator, Adapter, Proxy, DI.

## Files (project: claude/java-hub/…)
- java-hub.html — the app (design rules §1–§17 in the header comment)
- lessons/<deck>.txt (+ -2 … -5) — lesson sources; build.py writes them into the hub
- Append new points at the END of a chapter; use `O:` to show them earlier. Ids/progress stay stable.

## Next
- Set Java / Boot / DB "at work" in Settings
- Mock Interview (hub) — not built yet
- Same basics pass for Spring (IoC/DI basics are there; e.g. bean vs component already a look-alike) and SQL if wanted
