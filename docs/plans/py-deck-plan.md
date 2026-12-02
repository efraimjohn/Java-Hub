# AI with Python deck — content plan (2026-11-26; BUILT the same day: lessons/py.txt … py-5.txt, 111 points, see STATUS.md Round 16)

Goal: Python from zero for a Java developer, then the data and machine-learning side that only Python covers well,
then building AI applications in Python. Level: beginner → intermediate → early advanced, below expert.
Deck key `py`, name "AI with Python", code `PY`, suggested colour mustard `#b88a00` (distinct from the other decks).
Hub group: **AI** (next to AI with Java, so the AI row is full).

## How it fits with AI with Java
- Concepts stay in AI with Java (tokens, prompting, RAG theory, evals, inside-the-model, production). This deck links to
  them ("Concept: AI with Java ch N") instead of repeating them, and teaches the Python code and tools.
- New ground that only lives here: Python itself, NumPy/pandas, scikit-learn, PyTorch, Hugging Face, fine-tuning in practice.
- AI with Java ch 11 "Bridge to Python" stays as the short bridge and points to this deck.
- Every Python point gets a **Java tab** where a Java equivalent helps (records vs dataclasses, streams vs comprehensions…).

## Part A — Python fundamentals (first, as asked): 8 chapters, about 51 points
| # | Chapter | Pts | Covers |
|---|---|---|---|
| 1 | Getting started | 6 | Installing Python, the REPL, running a script, venv + pip (and uv), project layout and `pyproject.toml`, where to run it (Termux, Colab, PC) |
| 2 | Core syntax and types | 7 | Indentation, variables and names, int (unlimited size) / float / `Decimal`, strings and f-strings, `None` and truthiness, operators (`//`, `**`, `is` vs `==`), `if`/`for`/`while`/`match` |
| 3 | Data structures | 7 | list, tuple, dict, set; slicing; comprehensions; unpacking; mutability and copies (shallow vs deep); choosing the right one (Java collection map) |
| 4 | Functions | 7 | def, defaults (mutable-default trap), `*args` / `**kwargs`, keyword-only args, lambdas, closures and scope (`nonlocal`), decorators, generators and iterators |
| 5 | Classes, the Python way | 7 | class, `__init__`, `self`, dunder methods, `@property`, dataclasses (vs Java records), inheritance, ABC and Protocol (duck typing), enums |
| 6 | Errors, files and modules | 6 | Exceptions, `with` and context managers, pathlib, JSON and CSV, modules and packages, `if __name__ == "__main__"`, logging |
| 7 | Typing and tooling | 6 | Type hints, mypy, pydantic models and validation, ruff (lint/format), pytest, debugging |
| 8 | Concurrency | 5 | The GIL and free-threaded Python, threads vs processes, asyncio and `async`/`await`, async HTTP with httpx, when each fits |

## Part B — Data and machine learning: 4 chapters, about 25 points
| # | Chapter | Pts | Covers |
|---|---|---|---|
| 9 | NumPy | 5 | Arrays and dtypes, vectorisation, broadcasting, linear algebra for ML (dot, matmul, norms), random numbers and seeds |
| 10 | pandas and charts | 6 | DataFrame and Series, loading and cleaning, filtering / groupby / joins (SQL map), dates, matplotlib basics, notebooks done right |
| 11 | Classic ML with scikit-learn | 7 | The ML workflow, train/test split and leakage, pipelines and preprocessing, linear and logistic regression, trees and gradient boosting, metrics and cross-validation, export to ONNX for Java (links AI with Java ch 10) |
| 12 | Deep learning with PyTorch | 7 | Tensors and autograd, the training loop, `nn.Module`, a small network end to end, devices and GPUs, saving and loading, a tiny tokenizer + GPT (Karpathy "Zero to Hero" track) |

## Part C — AI applications in Python: 6 chapters, about 35 points
| # | Chapter | Pts | Covers |
|---|---|---|---|
| 13 | Calling models | 6 | Provider SDKs and the OpenAI-compatible API, streaming, structured output with pydantic, async batching, retries and rate limits, local models (Ollama) |
| 14 | Hugging Face | 6 | The Hub and model cards, `transformers` pipelines, tokenizers, sentence-transformers embeddings, `datasets`, running a small model locally |
| 15 | RAG in Python | 6 | LlamaIndex and LangChain (what each is for), loaders and chunking, vector stores (FAISS, Chroma, pgvector), hybrid + reranking, evaluating RAG |
| 16 | Agents in Python | 6 | Tool calling, LangGraph state graphs, building an MCP server in Python, memory, guardrails, testing agents |
| 17 | Serving and MLOps | 6 | FastAPI endpoints, Docker, vLLM serving, experiment tracking (MLflow), model registry and versions, monitoring and drift |
| 18 | Fine-tuning in practice | 5 | Data prep, LoRA with `peft`, SFT and DPO with TRL, 4-bit training (QLoRA), evaluating and merging; on a free Colab GPU |

**Total about 111 points**, plus about 80 quiz questions, 12 look-alikes (list vs tuple, `is` vs `==`, shallow vs deep copy,
generator vs list, thread vs process vs asyncio, fit vs transform, model.train vs model.eval …), 40 drills, 35 interview questions.

## Tablet now, PC later
- Tablet (Termux): Part A fully; NumPy, pandas, scikit-learn, pytest. Google Colab: notebooks, PyTorch, Hugging Face, fine-tuning (free GPU).
- PC later: Docker, vLLM, local models, LangGraph/MCP servers with real tools.
- "Try it" lines tagged **Tablet**, **Colab** or **PC later**.

## Verification
- Run here: every stated output in Parts A and B (Python 3.13, NumPy, pandas, scikit-learn, pytest, pydantic are installed).
- Not available here: PyTorch, transformers, FastAPI, LangChain/LlamaIndex, vLLM → check against current docs and mark
  "read, not run" (or run in Colab later). Version-sensitive APIs carry a V: tag.
- Sources to align with: the Python tutorial and docs; NumPy, pandas, scikit-learn, PyTorch, Hugging Face docs; Karpathy
  "Zero to Hero"; Stanford CS336 / MIT 6.S191 for the deep-learning chapter; Chip Huyen "AI Engineering" for Part C.

## Decisions (taken 2026-11-26 when the owner said "go do python ai deck": name and colour as planned, full Part A, built now)
1. Colour and name ("AI with Python", mustard `#b88a00`)?
2. Part A depth: full Python course (as planned) or shorter, since AI with Java ch 11 already covers the syntax map?
3. Build order vs the other pending items (Java AI expansion, mastery projects).
