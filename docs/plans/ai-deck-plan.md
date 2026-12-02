# AI with Java deck — content plan (2026-11-14; built the same day, see STATUS.md Round 6)

Goal: take a senior Java developer from zero to mid-level in **building applications with AI models**, in Java first,
with a deliberate bridge to Python. Level: beginner to mid. Same lesson format as the other decks.

Deck key `ai`, name "AI with Java", code `AI`, colour to pick (suggested violet `#6b4fa0`), placed in the Decks section as the sixth deck.
Scope: AI engineering (calling models, prompting, RAG, tools, agents, production). Not in scope: training models, maths of deep learning, data science.

## Chapters (about 77 points)

| # | Chapter | Points | What it covers |
|---|---|---|---|
| 1 | AI foundations for developers | 7 | What a model is; training vs inference; LLMs and tokens; context window; temperature and sampling; hallucination; model families, cost and limits |
| 2 | Calling a model from Java | 7 | The chat API over HTTP with `java.net.http`; request and response JSON; API keys and secrets; streaming (SSE); errors, timeouts, retries, rate limits; running a local model with Ollama |
| 3 | Prompting | 7 | System and user roles; clear instructions; few-shot examples; asking for a format; prompt templates; common failures; prompt injection basics |
| 4 | Spring AI | 8 | `ChatClient` and `ChatModel`; options; prompt templates; structured output to records; streaming; chat memory; advisors; switching providers |
| 5 | LangChain4j | 6 | AI Services (interfaces as prompts); chat memory; structured output; tools; when to pick it over Spring AI |
| 6 | Embeddings and vector search | 7 | What an embedding is; cosine similarity (written in plain Java); chunking; vector stores (pgvector and others); similarity search; metadata filters |
| 7 | RAG (answering from your own documents) | 8 | Ingest, retrieve, augment, generate; document readers; chunk strategy; the retrieval advisor; citations; why RAG fails; basic evaluation; RAG vs fine-tuning |
| 8 | Tools and agents | 7 | Tool (function) calling; `@Tool` methods; the agent loop; Model Context Protocol (MCP); limits and guardrails; human approval for risky actions |
| 9 | Production concerns | 8 | Token cost and budgets; latency and streaming; caching; rate limits and fallbacks; observability; testing and evals for non-deterministic output; security (injection, data leaks, secrets); choosing a model |
| 10 | Classic ML on the JVM | 5 | ML beyond LLMs; running a trained model in Java (ONNX Runtime, DJL); Tribuo for simple models; when to call a Python service instead |
| 11 | Bridge to Python | 7 | Java-to-Python syntax map; virtual environments and pip; the same chat call in Python; notebooks; a first look at NumPy and pandas; LangChain / LlamaIndex as the counterparts of LangChain4j / Spring AI; a learning path from here |

## Extras, same as other decks
- Chapter quiz per chapter (4 to 5 questions), including "what does this print / return" and "fix the bug".
- Look-alikes (about 8): temperature vs top-p; token vs word; system vs user message; embedding vs chat model; RAG vs fine-tuning; tool vs agent; Spring AI vs LangChain4j; Java vs Python equivalents.
- Code drills on most points; interview questions with model answers (these join Senior interview prep).
- **Python thread:** from chapter 2 on, key examples carry a second tab with the same code in Python, so the transition starts on day one.
- References page with "Why this deck" and "How this content was checked".

## How it will be verified
- Plain Java (HTTP client, cosine similarity, JSON handling) and Python snippets: run here on JDK 21 / Python 3.
- Spring AI and LangChain4j code: cannot be compiled here (Maven Central is blocked). Checked against the official docs
  (docs.spring.io/spring-ai, docs.langchain4j.dev); compile later in a real project, as was done for the Spring drills.
- Version-sensitive facts (framework versions, API names, model names, prices) change fast: each such point gets a version tag and a "check the docs" note. No prices or model rankings stated as fact.

## Study device (owner, 2026-11-14): Android tablet now, PC in about 6 months
- Every point must be learnable by reading and predicting, with no setup needed (same as the other decks).
- "Try it" steps are tagged **Tablet** (Termux: plain Java, Python, curl, HTTP calls to a hosted model API) or **PC later**
  (Ollama local models, Spring AI / LangChain4j projects, Docker, pgvector).
- Tablet-friendly chapters come first in the suggested study order: 1, 2, 3, 6 (plain-Java parts), 11. Chapters 4, 5, 7, 8 are
  read-and-drill now, hands-on on the PC. Chapter 11 (Python) works fully in Termux, so the Python transition can start now.
- A "When you get your PC" checklist goes in References: install JDK, Ollama, Docker, then the hands-on list by chapter.

## Decisions needed before building
1. Settled by the device: hosted API for tablet "try it" steps (optional, needs a key), Ollama for the PC phase.
2. Main framework: Spring AI (fits the Spring deck) with LangChain4j as one chapter, or equal weight? Suggested: Spring AI main.
3. Deck colour and whether it sits in Decks (suggested) or Supplements.

## Expansion approved in discussion, NOT BUILT YET (2026-11-26): chapters 12-18, about 55 points (deck 77 → about 132)
Checked against: Chip Huyen "AI Engineering"; 2026 AI-engineer roadmaps; Karpathy (Deep Dive into LLMs, How I use LLMs,
Software 3.0 talk, Zero to Hero); 3Blue1Brown Neural Networks ch 1-7; Stanford CS336; MIT 6.S191 + 6.5940; Waterloo CS 886;
Berkeley LLM Agents / Agentic AI; Shanghai Jiao Tong "Dive into LLMs" (link only, no open licence); PKU Foundation Models;
Tsinghua LLM summer school; HKUST COMP4901B. Level: beginner → intermediate → early advanced, below expert.
- Ch 12 Inside the model (10): how a network learns (loss, gradient descent, backprop, Adam); tokenizers + "strawberry";
  embeddings as directions; attention intuition; where facts live (MLPs); pretraining → SFT → preference tuning, base vs
  assistant; scaling laws; mixture of experts + open-weight families incl. Chinese labs (no rankings); sampling in depth
  (logprobs, constrained decoding); reasoning models and thinking budgets.
- Ch 13 Advanced prompting & context engineering (7): chain-of-thought ("tokens to think") + self-checks; jagged
  intelligence; prompt chaining / decomposition; context engineering (compaction, memory, lost in the middle); jailbreaks and
  defensive prompting; prompt optimisation + versioning (DSPy idea); working with AI coding assistants.
- Ch 14 Advanced RAG (7): query rewriting / multi-query / HyDE; hybrid + RRF; reranking; chunking strategies (parent-child,
  contextual retrieval); retrieval metrics (recall@k, MRR, nDCG); freshness, permissions, multi-tenant; GraphRAG and when
  long context beats RAG.
- Ch 15 Agents in depth (9): workflow patterns (chaining, routing, parallel, orchestrator-workers, evaluator-optimizer);
  ReAct + planning; agent memory; multi-agent trade-offs; autonomy slider + generate-verify loop; durable / idempotent
  steps; build an MCP server in Java; GUI / computer-use agents; agent safety (tool poisoning, data exfiltration).
- Ch 16 Evaluation engineering (7): eval-driven development + golden sets; AI-as-judge and its biases; reading benchmarks /
  model comparison; Spring AI evaluators; agent evals (trajectory, task success, SWE-bench style); CI regression + A/B;
  feedback loops and drift.
- Ch 17 Fine-tuning & data (6): when to fine-tune; LoRA / PEFT + memory maths; RLHF, DPO, verifiable rewards; dataset
  engineering (curation, synthetic data, dedupe); embedding fine-tuning + distillation; serving a fine-tuned model.
- Ch 18 Running AI at scale (9): prefill/decode, KV cache, TTFT; FlashAttention, paged KV, speculative decoding; mixed
  precision + quantization (bf16, fp8, 4-bit); GPU memory sizing; self-hosting (vLLM, Ollama in prod, batching); AI gateway
  (router, cache, guardrails, fallbacks); cloud AI from Java (Bedrock, Azure OpenAI, Vertex); multimodal input (images,
  documents, speech); image generation / diffusion concepts.
- Extras: ~30 interview questions, ~20 drills, ~8 look-alikes; References "Watch next" mapped to chapters; optional PC
  hands-on track (Karpathy Zero to Hero) linked from ch 11.
- Out of scope (expert): 3D parallelism, GPU kernels, large-scale pretraining, knowledge editing, steganography.
- Build rule: append in new files (ai-4.txt …) with @ 11..17 so existing ids and progress stay; verify framework APIs against
  current docs; run any stated output.
