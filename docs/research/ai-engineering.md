# AI engineering: building products with LLMs, verified December 10, 2026

How to read this file: every bullet is one fact followed by its source and a date. "read 2026-12-10" means the page was loaded on that day; "dated" gives the publication date of a post or paper. Bullets marked "Arithmetic" are worked from the sourced numbers above them and are not quoted from a source. Model names, prices and limits change often, so check the link before reusing a number. Anything that could not be checked is in "Not confirmed" at the end.

## 1. Tokens and cost

### What a token is

- A model reads and writes text in tokens, which are pieces of words, and every price and limit is counted in tokens. (https://aistudio.google.com/docs/tokens, read 2026-12-10)
- Google says one Gemini token is about 4 characters and 100 tokens are about 60 to 80 English words. (https://aistudio.google.com/docs/tokens, read 2026-12-10)
- Anthropic says 1 million tokens is roughly 555,000 words or 2.5 million characters on its current tokenizer, and about 750,000 words on earlier models. (https://platform.claude.com/docs/en/about-claude/models/overview, read 2026-12-10)
- Anthropic's newer tokenizer (Claude 4.7 and later) produces about 30% more tokens for the same text than the older one. (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10)
- Arithmetic: 1,000,000 / 555,000 is about 1.8 tokens per English word on current Claude models, against about 1.33 on older ones, so a 500-word page is about 900 tokens now. (worked from https://platform.claude.com/docs/en/about-claude/models/overview, read 2026-12-10)
- Token counts differ by vendor and by model, so the same document costs a different number of tokens on each; Anthropic offers a free token counting endpoint that returns an estimate. (https://platform.claude.com/docs/en/build-with-claude/token-counting, read 2026-12-10)

### Images and PDFs

- Claude charges an image as ceil(width/28) x ceil(height/28) visual tokens, so a 1000 x 1000 pixel image is 1,296 tokens. (https://platform.claude.com/docs/en/build-with-claude/vision, read 2026-12-10)
- Claude's high-resolution tier (Claude 4.7 and later) caps an image at 2,576 pixels on the long edge and 4,784 tokens; the standard tier caps at 1,568 pixels and 1,568 tokens. (https://platform.claude.com/docs/en/build-with-claude/vision, read 2026-12-10)
- A 1000 x 1000 pixel image on Claude Opus 5.5 costs about $5.18 per thousand images. (https://platform.claude.com/docs/en/build-with-claude/vision, read 2026-12-10)
- OpenAI charges an image in 32 x 32 pixel patches times a model multiplier, so a 1024 x 1024 image is 1,229 tokens at high detail and a 2048 x 2048 image is capped at 3,000 tokens. (https://developers.openai.com/api/docs/guides/images-vision, read 2026-12-10)
- Gemini charges 258 tokens for an image up to 384 pixels on each side, tiles larger images at 258 tokens per 768 x 768 tile, and charges audio at 32 tokens per second. (https://aistudio.google.com/docs/tokens, read 2026-12-10)
- Claude turns each PDF page into an image plus extracted text, which costs 1,500 to 3,000 text tokens per page plus up to 1,568 image tokens per page. (https://platform.claude.com/docs/en/build-with-claude/pdf-support, read 2026-12-10)
- Gemini 3 and Gemini 4 charge a PDF page at 280 (low), 560 (medium, the default) or 1,120 (high) tokens, and Gemini 2.5 charges 258 per page. (https://aistudio.google.com/docs/document-processing, read 2026-12-10)
- Arithmetic: a 30-page PDF is about 92,000 to 137,000 input tokens on Claude (30 x 1,500 to 3,000 text plus up to 30 x 1,568 image), which is $0.18 to $0.27 on Sonnet 5.5 at $2 per million and $0.37 to $0.55 on Opus 5.5 at $4. (worked from https://platform.claude.com/docs/en/build-with-claude/pdf-support and https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10)
- Arithmetic: the same 30 pages at Gemini's default 560 tokens per page is 16,800 tokens, or about $0.025 on Gemini 4 Hydrogen at $1.50 per million. (worked from https://aistudio.google.com/docs/document-processing and https://aistudio.google.com/docs/pricing, read 2026-12-10)

### Input versus output, and the price lists

- Output tokens cost more than input tokens, and hidden thinking or reasoning tokens are billed as output on Anthropic, OpenAI and Google. (https://platform.claude.com/docs/en/build-with-claude/context-windows, https://developers.openai.com/api/docs/guides/reasoning, https://aistudio.google.com/docs/thinking, read 2026-12-10)
- Arithmetic: on every current Anthropic, OpenAI and Gemini 4 row in the lists that follow, output costs exactly 5 times input (for example $4 in and $20 out). (worked from https://platform.claude.com/docs/en/about-claude/pricing, https://developers.openai.com/api/docs/pricing and https://aistudio.google.com/docs/pricing, read 2026-12-10)
- Anthropic, per million tokens, input / output: Claude Fable 5.2 $8 / $40; Claude Opus 5.5 $4 / $20; Claude Sonnet 5.5 $2 / $10; Claude Haiku 5.5 $0.10 / $0.50 for prompts up to 100,000 tokens and $0.50 / $2.50 above that. (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10)
- Older Anthropic prices for contrast: Claude Opus 4.1 was $15 / $75, Sonnet 4.6 is $3 / $15 and Haiku 4.5 is $1 / $5. (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10)
- OpenAI, per million tokens, input / cached input / output, for requests up to 272,000 input tokens: gpt-6.2-astra $8 / $0.40 / $40; gpt-6.2-sol $2 / $0.10 / $10; gpt-6.1-terra $1 / $0.05 / $5; gpt-6-luna $0.10 / $0.01 / $0.50. (https://developers.openai.com/api/docs/pricing, read 2026-12-10)
- Older OpenAI prices for contrast: gpt-4o is listed at $2.50 / $10 and gpt-5 at $1.25 / $10. (https://developers.openai.com/api/docs/pricing, read 2026-12-10)
- Google, per million tokens, input / output: Gemini 4 Carbon $4 / $20; Gemini 4 Neon $3 / $15; Gemini 4 Hydrogen $1.50 / $7.50; Gemini 3.5 Flash-Lite $0.30 / $2.50; Gemini 2.5 Flash-Lite $0.10 / $0.40. (https://aistudio.google.com/docs/pricing, read 2026-12-10)
- Gemini 3.8 Flash is $0.75 / $3.75 through December 31, 2026 and $1.50 / $7.50 after that. (https://aistudio.google.com/docs/pricing, read 2026-12-10)
- Google's free tier may use your data to improve its products and the paid tier does not. (https://aistudio.google.com/docs/pricing, read 2026-12-10)
- Anthropic has no free API tier and the minimum credit purchase is $5. (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10)
- Tool calls carry their own fees: web search is $10 per 1,000 searches at both Anthropic and OpenAI, and Google Search grounding is $14 per 1,000 after 5,000 free per month. (https://platform.claude.com/docs/en/about-claude/pricing, https://developers.openai.com/api/docs/pricing, https://aistudio.google.com/docs/pricing, read 2026-12-10)

### Prompt caching

- Prompt caching lets the vendor store the start of a prompt (tools, system prompt, documents) so repeat calls with the same start pay a small fraction for it. (https://platform.claude.com/docs/en/build-with-claude/prompt-caching, read 2026-12-10)
- On Claude a cache write costs 1.25 times the input price for a 5-minute lifetime or 2 times for a 1-hour lifetime, and a cache read costs 0.1 times on most models, 0.05 times on Opus 5.5 and Sonnet 5.5, and 0.025 times on Fable 5.2. (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10)
- Claude's default cache lifetime is 5 minutes and is refreshed at no charge each time the cache is hit. (https://platform.claude.com/docs/en/build-with-claude/prompt-caching, read 2026-12-10)
- Claude's minimum cacheable prompt is 512 tokens on current models (1,024 to 4,096 on older ones), with at most 4 cache breakpoints per request. (https://platform.claude.com/docs/en/build-with-claude/prompt-caching, read 2026-12-10)
- OpenAI caching is automatic, needs at least 1,024 tokens, lasts 30 minutes by default with a 12-hour option, and on GPT-5.6 and later charges 1.25 times for a 30-minute write, 2.5 times for a 12-hour write and 0.1 times (0.05 on some newer models) for a read. (https://developers.openai.com/api/docs/guides/prompt-caching, read 2026-12-10)
- Gemini caching is implicit by default, needs at least 4,096 tokens on Gemini 4 and 3, gives 95% off cached tokens on Gemini 4 with no write or storage fee, and keeps the cache on a best-effort basis for up to 24 hours. (https://aistudio.google.com/docs/caching, read 2026-12-10)
- A cache only matches an identical prefix, so the stable part of a prompt must come first and the part that changes must come last. (https://developers.openai.com/api/docs/guides/prompt-caching, read 2026-12-10)
- Arithmetic: a 50,000-token system prompt on Sonnet 5.5 costs $0.10 per call uncached, $0.125 to write to the 5-minute cache and $0.005 per cached read, so 100 calls cost $10.00 uncached and about $0.62 cached. (worked from https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10)

### Batch discounts

- Anthropic, OpenAI and Google all give 50% off input and output for batch jobs that may take up to 24 hours. (https://platform.claude.com/docs/en/build-with-claude/batch-processing, https://developers.openai.com/api/docs/guides/batch, https://aistudio.google.com/docs/batch-api, read 2026-12-10)
- An Anthropic batch holds up to 100,000 requests or 256 MB, most finish in under 1 hour, and results are kept for 29 days. (https://platform.claude.com/docs/en/build-with-claude/batch-processing, read 2026-12-10)
- An OpenAI batch file holds up to 50,000 requests and 200 MB, and outputs expire after 30 days. (https://developers.openai.com/api/docs/guides/batch, read 2026-12-10)
- On Claude the batch discount and the caching discount stack. (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10)

### Rate limits

- Rate limits cap requests per minute and tokens per minute, and they rise with spending tier. (https://platform.claude.com/docs/en/api/rate-limits, read 2026-12-10)
- Anthropic's tiers are Start, Build, Scale and Custom, with monthly spend caps of $500, $1,000 and $200,000 on the first three. (https://platform.claude.com/docs/en/api/rate-limits, read 2026-12-10)
- On Anthropic's Start tier, Opus 5.5, Sonnet 5.5 and Haiku 5.5 each allow 4,000 requests, 2,000,000 input tokens and 400,000 output tokens per minute. (https://platform.claude.com/docs/en/api/rate-limits, read 2026-12-10)
- Cached input tokens do not count against Claude's input-token limit, so a 2,000,000 limit with an 80% cache hit rate handles 10,000,000 tokens per minute. (https://platform.claude.com/docs/en/api/rate-limits, read 2026-12-10)
- OpenAI's tiers are Free, Build ($5 paid), Launch ($100) and Grow ($500); the Build tier gives the Astra, Sol and Terra models 5,000 requests and 1,000,000 tokens per minute. (https://developers.openai.com/api/docs/guides/rate-limits, read 2026-12-10)
- Google's tiers are Free, Tier 1 ($5 prepaid), Tier 2 ($100) and Tier 3 ($1,000), with limits set per project. (https://aistudio.google.com/docs/rate-limits, read 2026-12-10)
- When a limit is hit the API returns error 429 with a retry-after value, and OpenAI recommends retrying with exponential backoff and random jitter. (https://developers.openai.com/api/docs/guides/rate-limits, read 2026-12-10)

### Context windows and long-context pricing

- The context window is the most text a model can hold in one request, counting the prompt, documents, tool results and its own reply. (https://platform.claude.com/docs/en/build-with-claude/context-windows, read 2026-12-10)
- Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 all have a 1,000,000-token context window and 128,000 maximum output tokens. (https://platform.claude.com/docs/en/about-claude/models/overview, read 2026-12-10)
- OpenAI's GPT-6.2 Astra, GPT-6.2 Sol, GPT-6.1 Terra and GPT-6 Luna have a 1,050,000-token context window and 128,000 maximum output tokens. (https://developers.openai.com/api/docs/models, read 2026-12-10)
- Gemini 4 Carbon, Neon and Hydrogen have a 1,000,000-token context window and accept text, images, audio, video and PDF or Office files. (https://aistudio.google.com/docs/models, read 2026-12-10)
- Claude charges the same per-token rate across the full 1,000,000 window on 4.6 and later models, except that Haiku 5.5 costs 5 times as much per token once a prompt passes 100,000 tokens. (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10)
- OpenAI bills requests over 272,000 input tokens at higher long-context rates. (https://developers.openai.com/api/docs/pricing, read 2026-12-10)
- Gemini 3.1 Pro Preview costs $2 / $12 up to 200,000 tokens and $4 / $18 above that. (https://aistudio.google.com/docs/pricing, read 2026-12-10)
- Anthropic warns that more context is not automatically better, because accuracy and recall fall as the token count grows, an effect it calls context rot. (https://platform.claude.com/docs/en/build-with-claude/context-windows, read 2026-12-10)

### Latency and speed

- Latency has two parts: time to first token (the wait before anything appears) and output tokens per second after that. (https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency, read 2026-12-10)
- Anthropic's advice for speed is to pick a faster model such as Haiku 5.5, lower the effort setting, trim prompt and output length, and stream the reply. (https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency, read 2026-12-10)
- Artificial Analysis measured Claude Opus 5.5 at maximum effort at 118 output tokens per second, with 311 seconds before the first answer token because the model thinks first. (https://artificialanalysis.ai/models/claude-opus-5-5, read 2026-12-10)
- The same model took 24.4 minutes per benchmark task at max effort, 9.0 at high, 6.6 at medium and 2.9 at low, with its intelligence score falling from 59 to 52, 48 and 35. (https://artificialanalysis.ai/models/claude-opus-5-5, read 2026-12-10)
- At low effort the cheapest models are much quicker: Artificial Analysis lists 0.4 minutes per task for GPT-6 Luna and 1.3 for both GPT-6.1 Terra and Gemini 4 Hydrogen. (https://artificialanalysis.ai/models, read 2026-12-10)
- Claude's fast mode gives up to 2.5 times more output tokens per second on Fable 5.2 and Opus 5.5 at a premium price (Opus 5.5 becomes $8 / $40), with no change to the model. (https://platform.claude.com/docs/en/build-with-claude/fast-mode, read 2026-12-10)
- OpenAI's fast mode, renamed from Priority on July 30, 2026, costs 2 times the standard price. (https://developers.openai.com/api/docs/pricing, read 2026-12-10)

## 2. Prompting and context engineering

### System prompts and clear instructions

- Anthropic's first rule is to be clear and direct, treating the model like a brilliant new employee who has no context on your norms. (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, read 2026-12-10)
- Anthropic's test for a prompt is to show it to a colleague with little context: if they would be confused, the model will be too. (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, read 2026-12-10)
- Explaining why a rule exists works better than the bare rule, because the model generalises from the reason. (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, read 2026-12-10)
- Setting a role in the system prompt focuses tone and behaviour, and XML tags keep instructions, context and examples from being mixed up. (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, read 2026-12-10)
- OpenAI's GPT-6.2 guide says to state the outcome and the audience, ask for a self-contained final answer, and keep stable instructions in the leading developer message so they cache. (https://developers.openai.com/api/docs/guides/prompt-guidance, read 2026-12-10)
- Google says to put critical constraints and the output format first and to use one consistent delimiter style, XML tags or Markdown headings. (https://aistudio.google.com/docs/prompting-strategies, read 2026-12-10)
- Anthropic says a system prompt should sit at the "right altitude": specific enough to guide, not so rigid that it hard-codes brittle if-then logic. (https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents, dated 2025-09-29)

### Examples

- Anthropic recommends 3 to 5 examples that are relevant and diverse, wrapped in example tags. (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, read 2026-12-10)
- Google goes further and writes: "We recommend to always include few-shot examples in your prompts." (https://aistudio.google.com/docs/prompting-strategies, read 2026-12-10)
- Google also warns that too many examples can make the model overfit to them. (https://aistudio.google.com/docs/prompting-strategies, read 2026-12-10)
- For agents Anthropic advises a few canonical examples over a long list of edge cases. (https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents, dated 2025-09-29)

### Structured output

- Structured output forces the reply to match a JSON schema you supply, using constrained decoding, so the JSON always parses and required fields are always present. (https://platform.claude.com/docs/en/build-with-claude/structured-outputs, read 2026-12-10)
- OpenAI says only Structured Outputs guarantees the schema is followed, while the older JSON mode only guarantees valid JSON. (https://developers.openai.com/api/docs/guides/structured-outputs, read 2026-12-10)
- Each vendor supports only a subset of JSON Schema; Gemini ignores limits such as minLength, maxLength and uniqueItems, so your code must still check values. (https://aistudio.google.com/docs/structured-output, read 2026-12-10)
- A valid shape does not mean correct content, and OpenAI tells developers to check for a refusal or an incomplete status before using the result. (https://developers.openai.com/api/docs/guides/structured-outputs, read 2026-12-10)

### Thinking and reasoning settings

- Current models think before answering, and the main control is an effort level instead of a token budget: Claude offers low, medium, high, xhigh and max. (https://platform.claude.com/docs/en/build-with-claude/effort, read 2026-12-10)
- Claude Opus 5.5 and Haiku 5.5 default to medium effort and other current Claude models default to high. (https://platform.claude.com/docs/en/build-with-claude/effort, read 2026-12-10)
- Anthropic describes effort as "a behavioral signal, not a strict token budget", and the hard cap on length is still max_tokens. (https://platform.claude.com/docs/en/build-with-claude/effort, read 2026-12-10)
- Anthropic says "Tuning effort is often a better lever than switching models". (https://platform.claude.com/docs/en/about-claude/models/choosing-a-model, read 2026-12-10)
- OpenAI's reasoning effort runs from low to max, and its guide says to start at medium and use the highest levels only when your evals show a benefit. (https://developers.openai.com/api/docs/guides/reasoning, read 2026-12-10)
- OpenAI advises reserving at least 25,000 tokens for reasoning and output when starting out. (https://developers.openai.com/api/docs/guides/reasoning, read 2026-12-10)
- Gemini uses a thinking_level setting: Gemini 4 Neon and Hydrogen default to high, and Carbon defaults to medium. (https://aistudio.google.com/docs/thinking, read 2026-12-10)
- Temperature is going away: Claude's current models return a 400 error for non-default temperature, top_p or top_k, OpenAI tells GPT-6.2 users to remove them, and Google says Gemini 4 ignores them and will later reject them. (https://platform.claude.com/docs/en/build-with-claude/thinking, https://developers.openai.com/api/docs/guides/prompt-guidance, https://aistudio.google.com/docs/prompting-strategies, read 2026-12-10)

### Long-context tips

- Anthropic says to put long documents (20,000 tokens or more) at the top of the prompt and the question at the end, which improved response quality by up to 30% in its tests. (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, read 2026-12-10)
- Google gives the same order: all context first, then the instructions or question at the end. (https://aistudio.google.com/docs/prompting-strategies, read 2026-12-10)
- For long documents Anthropic says to ask the model to pull out the relevant quotes first and then answer from those quotes. (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, read 2026-12-10)

### Context engineering for agents

- Anthropic defines context engineering as curating the whole set of tokens the model sees on each step (instructions, tools, documents, history), not only writing the prompt. (https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents, dated 2025-09-29)
- The reason is a limited "attention budget": every added token competes for the model's attention, so the goal is the smallest set of high-signal tokens. (https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents, dated 2025-09-29)
- Compaction means summarising a long conversation and continuing from the summary when the window fills. (https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents, dated 2025-09-29)
- The Claude API now offers compaction as a beta feature in three forms: on demand, at a token threshold, or with your own summariser. (https://platform.claude.com/docs/en/build-with-claude/compaction, read 2026-12-10)
- Structured note-taking means the agent writes progress and facts to a file outside the context window and reads them back later. (https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents, dated 2025-09-29)
- Sub-agents each work in a clean context and hand back a condensed summary, often 1,000 to 2,000 tokens. (https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents, dated 2025-09-29)
- Just-in-time retrieval means the agent keeps light references (file paths, links) and loads the content only when it needs it. (https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents, dated 2025-09-29)
- OpenAI advises not editing earlier conversation history, because that breaks the prompt cache. (https://developers.openai.com/api/docs/guides/prompt-guidance, read 2026-12-10)

## 3. Retrieval (RAG)

### How it works

- An embedding model turns a piece of text into a list of numbers so that texts with similar meaning sit close together, and vector search finds the nearest ones to a question. (https://developers.openai.com/api/docs/guides/embeddings, read 2026-12-10)
- RAG (retrieval-augmented generation) means searching your own documents for the most relevant pieces and placing them in the prompt before the model answers. (https://www.anthropic.com/engineering/contextual-retrieval, dated 2024-09-19)
- Chunking means splitting documents into pieces before embedding; OpenAI's hosted file search defaults to 800-token chunks with a 400-token overlap. (https://developers.openai.com/api/docs/guides/retrieval, read 2026-12-10)
- Hybrid search runs meaning-based search and keyword search together and merges the two ranked lists, commonly with reciprocal rank fusion. (https://developers.openai.com/api/docs/guides/retrieval, read 2026-12-10)
- Reranking is a second pass in which a separate model re-scores the retrieved chunks against the question and keeps the best ones. (https://www.anthropic.com/engineering/contextual-retrieval, dated 2024-09-19)

### What the sources recommend

- Anthropic says that if your knowledge base is under 200,000 tokens (about 500 pages) you can skip RAG and put the whole thing in the prompt, using prompt caching to cut the cost. (https://www.anthropic.com/engineering/contextual-retrieval, dated 2024-09-19)
- Contextual retrieval adds a short model-written note to each chunk saying where it sits in the document, before embedding and keyword indexing. (https://www.anthropic.com/engineering/contextual-retrieval, dated 2024-09-19)
- In Anthropic's tests the rate of failed top-20 retrievals fell from 5.7% to 3.7% with contextual embeddings, to 2.9% when contextual keyword search was added, and to 1.9% when reranking was added. (https://www.anthropic.com/engineering/contextual-retrieval, dated 2024-09-19)
- Writing those chunk notes cost about $1.02 per million document tokens with prompt caching, and passing 20 chunks to the model beat passing 5 or 10. (https://www.anthropic.com/engineering/contextual-retrieval, dated 2024-09-19)
- For agents, Anthropic now describes letting the model search step by step with tools (list, search, read) instead of retrieving everything up front. (https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents, dated 2025-09-29)

### Embedding models and prices

- OpenAI text-embedding-3-small costs $0.02 per million tokens and returns 1,536 numbers per text; text-embedding-3-large costs $0.13 and returns 3,072; both accept up to 8,192 input tokens. (https://developers.openai.com/api/docs/guides/embeddings and https://developers.openai.com/api/docs/pricing, read 2026-12-10)
- OpenAI states that works out to about 62,500 pages per dollar on the small model and 9,615 on the large one. (https://developers.openai.com/api/docs/guides/embeddings, read 2026-12-10)
- Anthropic does not offer its own embedding model and points developers to Voyage AI. (https://platform.claude.com/docs/en/build-with-claude/embeddings, read 2026-12-10)
- Voyage prices per million tokens are $0.12 for voyage-4-large, $0.06 for voyage-4 and $0.02 for voyage-4-lite, with the first 200 million tokens free. (https://docs.voyageai.com/docs/pricing, read 2026-12-10)
- The voyage-4 models accept 32,000 tokens and return 1,024 numbers by default, and Voyage sells domain models named voyage-finance-2 and voyage-law-2 at $0.12 per million tokens. (https://platform.claude.com/docs/en/build-with-claude/embeddings and https://docs.voyageai.com/docs/pricing, read 2026-12-10)
- Voyage rerankers cost $0.05 (rerank-3) and $0.02 (rerank-3-lite) per million tokens. (https://docs.voyageai.com/docs/pricing, read 2026-12-10)
- Google's Gemini Embedding 2 costs $0.20 per million text tokens, or $0.10 in batch. (https://aistudio.google.com/docs/pricing, read 2026-12-10)

### Vector stores

- pgvector is a free open-source extension that adds vector search to Postgres, is at version 1.0.0, and supports hybrid search with Postgres full-text search. (https://github.com/pgvector/pgvector, read 2026-12-10)
- Pinecone has a free Starter plan with 2 GB of storage, a Standard plan with a $50 monthly minimum and an Enterprise plan with a $500 monthly minimum. (https://www.pinecone.io/pricing/, read 2026-12-10)
- Qdrant offers a free cloud cluster with 1 GB of RAM. (https://qdrant.tech/pricing/, read 2026-12-10)
- turbopuffer plans start at a $16 monthly minimum. (https://turbopuffer.com/pricing, read 2026-12-10)
- OpenAI's hosted vector stores cost $0.10 per GB per day after the first free GB, plus $2.50 per 1,000 file search calls, and accept files up to 512 MB and 5,000,000 tokens. (https://developers.openai.com/api/docs/pricing and https://developers.openai.com/api/docs/guides/retrieval, read 2026-12-10)

## 4. Tools and agents

### Function calling and the agent loop

- Tool use, also called function calling, means the model returns a structured request to run a function you described, your code runs it, and you send the result back. (https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview, read 2026-12-10)
- Client tools run in your application and server tools (such as web search) run on the vendor's side. (https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview, read 2026-12-10)
- An agent is that round trip in a loop: the model picks a tool, sees the result, and repeats until the task is done. (https://www.anthropic.com/engineering/building-effective-agents, dated 2024-12-19)
- Anthropic separates workflows, where code fixes the order of steps, from agents, where the model decides the steps itself. (https://www.anthropic.com/engineering/building-effective-agents, dated 2024-12-19)
- Anthropic's core advice is: "we recommend finding the simplest solution possible, and only increasing complexity when needed". (https://www.anthropic.com/engineering/building-effective-agents, dated 2024-12-19)
- The named patterns are prompt chaining, routing, parallelisation, orchestrator-workers, evaluator-optimizer, and the full agent. (https://www.anthropic.com/engineering/building-effective-agents, dated 2024-12-19)
- For tool design Anthropic advises a few high-impact tools with clear descriptions, and notes that a concise tool response used about one third of the tokens of a detailed one. (https://www.anthropic.com/engineering/writing-tools-for-agents, dated 2025-09-11)

### MCP

- The Model Context Protocol (MCP) is an open standard for connecting AI applications to outside systems, which its site compares to a USB-C port for AI. (https://modelcontextprotocol.io/docs/getting-started/intro, read 2026-12-10)
- An MCP server offers tools, resources and prompts to any client that speaks the protocol, and Claude, ChatGPT, VS Code and Cursor are listed as clients. (https://modelcontextprotocol.io/docs/getting-started/intro, read 2026-12-10)
- The current MCP specification is dated 2026-07-28. (https://modelcontextprotocol.io/specification/latest, read 2026-12-10)
- Anthropic created MCP and donated it in December 2025 to the Agentic AI Foundation, a Linux Foundation fund co-founded by Anthropic, Block and OpenAI with support from Google, Microsoft and AWS. (https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation, dated 2025-12-09)
- At the time of the donation Anthropic reported more than 10,000 active public MCP servers and 97 million monthly SDK downloads. (https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation, dated 2025-12-09)
- Loading many MCP tool definitions eats context, and Anthropic showed that having the agent write code to call tools cut one task from about 150,000 tokens to 2,000. (https://www.anthropic.com/engineering/code-execution-with-mcp, dated 2025-11-04)

### Agent skills

- A skill is a folder with a SKILL.md file (name, description, instructions) plus optional scripts and reference files that an agent loads only when a task calls for it. (https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview, read 2026-12-10)
- Skills use progressive disclosure: about 100 tokens of metadata per skill are always loaded, the instructions (under 5,000 tokens) load when triggered, and other files load only as needed. (https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview, read 2026-12-10)
- The skill format was developed by Anthropic and released as an open standard. (https://agentskills.io/home, read 2026-12-10)

### Computer use and browser use

- Computer use gives the model screenshots plus mouse and keyboard control of a desktop that your application runs, and on current Claude models it needs no beta header. (https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool, read 2026-12-10)
- Anthropic offers a separate browser use tool for tasks that stay inside web pages. (https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool, read 2026-12-10)
- Anthropic's safety advice is a dedicated virtual machine or container with minimal privileges and a human confirming any action with real-world consequences. (https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool, read 2026-12-10)
- OpenAI's computer use works the same way (the model asks for actions, your code performs them and returns a screenshot) and its guide says "Treat screen content as untrusted". (https://developers.openai.com/api/docs/guides/tools-computer-use, read 2026-12-10)

### Coding agents

- Claude Code is an agentic coding tool that reads a codebase, edits files and runs commands from a terminal, IDE, desktop app or browser. (https://code.claude.com/docs/en/overview, read 2026-12-10)
- AGENTS.md is an open file format for giving coding agents project instructions, used by over 60,000 open-source projects and read by tools including OpenAI Codex, Cursor, GitHub Copilot's coding agent and Gemini CLI. (https://agents.md/, read 2026-12-10)
- OpenAI offers an Agents API (a hosted Codex harness) and an Agents SDK that runs the loop inside your own app. (https://developers.openai.com/api/docs/guides/agents, read 2026-12-10)
- The OpenAI Agents SDK's building blocks are agents, handoffs or agents as tools, guardrails, sessions and tracing. (https://openai.github.io/openai-agents-python/, read 2026-12-10)
- OpenAI shut down its visual Agent Builder on November 30, 2026 and points users to the Agents SDK. (https://developers.openai.com/api/docs/deprecations, read 2026-12-10)

### Sub-agents and orchestration

- In Anthropic's research system a lead agent plans and hands sub-tasks to sub-agents that search in parallel, and this beat a single agent by 90.2% on its internal research eval. (https://www.anthropic.com/engineering/multi-agent-research-system, dated 2025-06-13)
- The cost is tokens: Anthropic found agents use about 4 times the tokens of a chat and multi-agent systems about 15 times. (https://www.anthropic.com/engineering/multi-agent-research-system, dated 2025-06-13)
- The OpenAI Agents SDK describes two styles: handoffs, where one agent passes the conversation to another, and a manager agent that calls other agents as tools. (https://openai.github.io/openai-agents-python/, read 2026-12-10)

### Memory and long-running agents

- Claude's memory tool lets the model create, read, update and delete files in a memory folder that your application stores, so knowledge carries across sessions. (https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool, read 2026-12-10)
- For work that spans many context windows, Anthropic used a first agent to write a feature list (over 200 features) and later agents that each pick one feature, test it, commit to git and leave progress notes. (https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents, dated 2025-11-26)
- Claude Managed Agents, Anthropic's hosted agent runtime, costs $0.08 per session-hour plus tokens, so a 1-hour Opus 5.5 session with 50,000 input and 15,000 output tokens costs $0.58. (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10)

### Agent-to-agent standards

- Agent2Agent (A2A) is a protocol for agents from different vendors to talk to each other; Google started it, the Linux Foundation has hosted it since June 2025, and version 1.0 was declared stable in March 2026. (https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year, dated 2026-04-09)
- The Linux Foundation reports more than 150 organisations supporting A2A and built-in support in Azure AI Foundry, Copilot Studio and Amazon Bedrock AgentCore. (https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year, dated 2026-04-09)

## 5. Evaluation

### What an eval is

- An eval is a test for an AI system: you give it an input, then apply grading logic to its output to measure success. (https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents, dated 2026-01-09)
- Anthropic's vocabulary: a task is one test case, a trial is one attempt at it, a grader scores the result, and a suite is a set of tasks. (https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents, dated 2026-01-09)
- Anthropic says "Having a good evaluation set is the most important step" when choosing a model. (https://platform.claude.com/docs/en/about-claude/models/choosing-a-model, read 2026-12-10)
- OpenAI's steps are: define the objective, collect a dataset, define metrics, run and compare, then keep evaluating continuously. (https://developers.openai.com/api/docs/guides/evaluation-best-practices, read 2026-12-10)

### Building a test set

- Anthropic says to start with 20 to 50 simple tasks drawn from real failures instead of waiting for a large set. (https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents, dated 2026-01-09)
- Anthropic's docs say to mirror your real task mix, include edge cases, and prefer many automatically graded cases over a few hand-graded ones. (https://platform.claude.com/docs/en/test-and-evaluate/develop-tests, read 2026-12-10)
- Hamel Husain and Shreya Shankar say to begin with error analysis: read and annotate at least 30 real traces, then about 100, and name the failure types before writing any metric. (https://hamel.dev/blog/posts/evals-faq/, read 2026-12-10)
- They report spending 60 to 80% of development time on error analysis and evaluation, and they warn against generic off-the-shelf metrics. (https://hamel.dev/blog/posts/evals-faq/, read 2026-12-10)

### Kinds of grader

- Code-based graders (exact match, string checks, schema checks) are fast, cheap and repeatable but brittle to valid variations. (https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents, dated 2026-01-09)
- Exact match suits tasks with one clear right answer, such as a category label or an extracted number. (https://platform.claude.com/docs/en/test-and-evaluate/develop-tests, read 2026-12-10)
- Model-based graders (an LLM judge with a rubric) handle open-ended output but must be calibrated against human judgment. (https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents, dated 2026-01-09)
- OpenAI advises judges that give pass or fail or compare two answers, that reason before scoring, and notes that judges tend to favour longer answers. (https://developers.openai.com/api/docs/guides/evaluation-best-practices, read 2026-12-10)
- Husain and Shankar advise binary pass or fail labels and checking a judge by its true positive and true negative rates against human labels. (https://hamel.dev/blog/posts/evals-faq/, read 2026-12-10)
- Human graders are the gold standard but slow and costly, so they are used mainly to calibrate the other two kinds. (https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents, dated 2026-01-09)

### Regression testing and repeat runs

- Capability evals ask what the system can do and start with low scores; regression evals ask whether it still does what it used to and should stay near 100%. (https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents, dated 2026-01-09)
- Because outputs vary between runs, Anthropic uses pass@k (at least one of k tries succeeds) and pass^k (all k tries succeed). (https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents, dated 2026-01-09)
- Arithmetic: a task that passes 75% of the time passes three times in a row only 0.75 x 0.75 x 0.75 = 42% of the time. (worked example of pass^k from https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents, dated 2026-01-09)
- OpenAI shut down its hosted Evals API and dashboard on November 30, 2026 and now recommends the open-source tool Promptfoo, where each test case has variables and assert checks. (https://developers.openai.com/api/docs/guides/evals, read 2026-12-10)

### Precision and recall for extraction

- Precision is true positives divided by true positives plus false positives: of the values the system gave, the share that were right. (https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall, read 2026-12-10)
- Recall is true positives divided by true positives plus false negatives: of the values that were really there, the share the system found. (https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall, read 2026-12-10)
- F1 is the harmonic mean of the two: 2 x precision x recall / (precision + recall). (https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall, read 2026-12-10)
- Google says to favour recall when a miss costs more than a false alarm and precision when a wrong positive costs more. (https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall, read 2026-12-10)
- Arithmetic: if a document has 100 fields, the system fills 90 and 81 of those are right, precision is 81/90 = 90%, recall is 81/100 = 81% and F1 is 85%. (worked from the formulas at https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall, read 2026-12-10)

### Tracing and observability tools

- Langfuse is open source and self-hostable, with a free Hobby cloud plan (50,000 units a month) and paid plans at $29, $199 and $2,499 a month. (https://langfuse.com/pricing, read 2026-12-10)
- LangSmith has a free Developer plan with 5,000 traces a month and a Plus plan at $39 per seat with 10,000 traces. (https://www.langchain.com/pricing, read 2026-12-10)
- Braintrust has a free Starter plan and a Pro plan at $249 a month. (https://www.braintrust.dev/pricing, read 2026-12-10)
- The OpenAI Agents SDK has built-in tracing of model calls, tool calls, guardrails and handoffs. (https://openai.github.io/openai-agents-python/, read 2026-12-10)
- Anthropic's advice that applies to any tool is to read the transcripts, because a score alone does not show whether the grader or the agent was wrong. (https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents, dated 2026-01-09)

## 6. Reliability and failure modes

### Hallucination

- OpenAI's explanation is that models hallucinate partly because training and benchmarks reward a confident guess over saying "I don't know". (https://openai.com/index/why-language-models-hallucinate/, dated 2025-09-05)
- In OpenAI's SimpleQA example, one model abstained on 52% of questions and was wrong on 26%, while another abstained on 1% and was wrong on 75%, with nearly the same accuracy (22% and 24%). (https://openai.com/index/why-language-models-hallucinate/, dated 2025-09-05)
- Anthropic's interpretability work found that declining to answer is the model's default, and a hallucination can happen when a "known entity" signal fires for a name the model only half recognises and switches that default off. (https://www.anthropic.com/research/tracing-thoughts-language-model, dated 2025-03-27)
- Vectara's leaderboard measures how often a model adds unsupported content when summarising a supplied article: the best model scores 1.8%, gpt-5.4-nano 3.1%, gpt-5.4 7.0%, claude-opus-5-5 9.9% and gemini-3.1-pro-preview 10.4%. (https://github.com/vectara/hallucination-leaderboard, updated 2026-11-30)
- Anthropic's ways to reduce hallucination are: allow the model to say it does not know, have it quote the source before answering, require a citation for each claim and retract claims without one, and limit it to the supplied documents. (https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations, read 2026-12-10)
- Anthropic states these techniques reduce hallucination but do not eliminate it. (https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations, read 2026-12-10)

### Nondeterminism

- The same prompt can give different answers on different runs, and Anthropic suggests using that: run it several times and treat disagreement between the answers as a sign of a possible hallucination. (https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations, read 2026-12-10)
- Setting temperature to 0 is no longer available on current Claude models, which return a 400 error for non-default sampling settings. (https://platform.claude.com/docs/en/build-with-claude/thinking, read 2026-12-10)

### Knowledge cutoffs

- A model knows nothing after its training cutoff unless you supply it: Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 list a reliable knowledge cutoff of June 2026. (https://platform.claude.com/docs/en/about-claude/models/overview, read 2026-12-10)
- OpenAI's GPT-6 family lists cutoffs of May 18 or June 1, 2026. (https://developers.openai.com/api/docs/models, read 2026-12-10)

### Refusals and fallbacks

- Current Claude models can decline a request through safety classifiers, and the API then returns a normal response with stop_reason "refusal" and a category, not an error. (https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback, read 2026-12-10)
- Anthropic offers a beta "fallbacks" setting that automatically retries a declined request on another model. (https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback, read 2026-12-10)
- Models are retired on a schedule, so a product needs a plan to move: OpenAI shut down gpt-4, gpt-3.5-turbo, o1 and o3-mini on October 23, 2026. (https://developers.openai.com/api/docs/deprecations, read 2026-12-10)

### Prompt injection

- Prompt injection is text that makes the model follow an attacker's instructions: direct when the user types it, indirect when it hides in a web page, email or document the model reads. (https://genai.owasp.org/llmrisk/llm01-prompt-injection/, read 2026-12-10)
- Simon Willison's "lethal trifecta" says an agent is dangerous when it has all three of: access to private data, exposure to untrusted content, and a way to send data out. (https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/, dated 2025-06-16)
- Anthropic reported a 1.4% attack success rate for Claude Opus 4.5 in browser use against an attacker given 100 attempts, and wrote that no browser agent is immune. (https://www.anthropic.com/research/prompt-injection-defenses, dated 2025-11-24)
- OWASP's mitigations are: constrain model behaviour, validate output formats, filter inputs and outputs, give least privilege, require human approval for high-risk actions, and keep external content separate. (https://genai.owasp.org/llmrisk/llm01-prompt-injection/, read 2026-12-10)
- Anthropic's advice for document products is to pass third-party content only inside tool results, label where it came from, and say in the system prompt that such content is data and never instructions. (https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks, read 2026-12-10)

### Guardrails and human in the loop

- A common guardrail is a cheap, fast model that screens each input and returns a simple classification before the main model sees it. (https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks, read 2026-12-10)
- The OpenAI Agents SDK has guardrails that validate agent inputs and outputs, and built-in ways to pause a run for human approval. (https://openai.github.io/openai-agents-python/, read 2026-12-10)
- Both Anthropic and OpenAI say a human should confirm consequential actions taken by a computer-using agent. (https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool and https://developers.openai.com/api/docs/guides/tools-computer-use, read 2026-12-10)

## 7. Document AI

### OCR versus vision-language models

- Classic OCR turns pixels into characters, while a vision-language model reads the page image directly and can output text, tables and structure in one step. (https://github.com/opendatalab/OmniDocBench, read 2026-12-10)
- OmniDocBench tests document parsers on 1,651 PDF pages across 10 document types, including financial reports and handwritten notes. (https://github.com/opendatalab/OmniDocBench, updated 2026-12-07)
- Its overall score is the average of text accuracy (100 minus edit distance), table structure accuracy (TEDS) and formula accuracy (CDM). (https://github.com/opendatalab/OmniDocBench, updated 2026-12-07)
- On the v1.6 table the top entries are small specialist models: PaddleOCR-VL-1.8 (0.9 billion parameters) scores 97.43 overall with 96.63 on tables, and Youtu-Parsing-Omni scores 97.11 with 97.13 on tables. (https://github.com/opendatalab/OmniDocBench, updated 2026-12-07)
- General models score lower on the same table: Gemini 3 Pro 92.91 overall and 89.15 on tables, GPT-5.2 86.59 and 82.95. (https://github.com/opendatalab/OmniDocBench, updated 2026-12-07)
- Older pipeline tools trail further: Mistral OCR 85.66 overall and 76.78 on tables, Marker 78.44 and 65.77. (https://github.com/opendatalab/OmniDocBench, updated 2026-12-07)

### PDF support and limits in the major APIs

- Claude accepts up to 600 PDF pages per request (100 on models with a context window under 1,000,000) and reads each page as both text and image, so charts and scans are seen. (https://platform.claude.com/docs/en/build-with-claude/pdf-support, read 2026-12-10)
- Claude does not accept password-protected or encrypted PDFs. (https://platform.claude.com/docs/en/build-with-claude/pdf-support, read 2026-12-10)
- Anthropic's PDF tips are: place the PDF before the question, keep pages upright, split very large files, and cache a PDF you will ask about repeatedly. (https://platform.claude.com/docs/en/build-with-claude/pdf-support, read 2026-12-10)
- OpenAI sends both extracted text and an image of every page to the model, with a limit of 50 MB per file and 50 MB per request. (https://developers.openai.com/api/docs/guides/pdf-files, read 2026-12-10)
- For non-PDF documents OpenAI sends text only, and for spreadsheets it reads the first 1,000 rows per sheet. (https://developers.openai.com/api/docs/guides/pdf-files, read 2026-12-10)
- Gemini accepts PDFs up to 50 MB and 1,000 pages, and its Files API keeps uploads for 48 hours. (https://aistudio.google.com/docs/document-processing, read 2026-12-10)
- Both Anthropic and OpenAI warn that vision can fail on rotated, low-quality or very small text and gives only approximate counts and positions. (https://platform.claude.com/docs/en/build-with-claude/vision and https://developers.openai.com/api/docs/guides/images-vision, read 2026-12-10)

### OCR service prices

- AWS Textract costs, per 1,000 pages for the first million pages, $1.50 for plain text, $15 for tables, $50 for forms and $70 for its lending analysis. (https://aws.amazon.com/textract/pricing/, read 2026-12-10)
- Mistral lists OCR 4.1 at $4 per 1,000 pages and OCR 3 at $2 per 1,000 pages. (https://docs.mistral.ai/inference/pricing, read 2026-12-10)

### Citations and grounding

- With citations turned on, Claude ties each claim to the exact passage in the supplied document, and for PDFs the citation gives the page number. (https://platform.claude.com/docs/en/build-with-claude/citations, read 2026-12-10)
- Anthropic says these citations "are guaranteed to contain valid pointers to the provided documents", and the quoted text is not billed as output tokens. (https://platform.claude.com/docs/en/build-with-claude/citations, read 2026-12-10)
- Claude citations cannot point at images inside a PDF and cannot be combined with structured outputs in the same request. (https://platform.claude.com/docs/en/build-with-claude/citations, read 2026-12-10)
- The API does not guarantee that every extracted field gets a citation, so a missing citation is itself a signal to review. (https://platform.claude.com/docs/en/build-with-claude/citations, read 2026-12-10)

### Confidence and verification patterns

- Quote first: have the model extract the exact supporting quote, then answer only from the quotes. (https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations, read 2026-12-10)
- Verify after: have the model find a supporting quote for each claim and retract any claim it cannot support. (https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations, read 2026-12-10)
- Run twice: extract the same document more than once and send fields where the runs disagree to a person. (https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations, read 2026-12-10)
- Anthropic's interpretability research found a model's written explanation of how it reached an answer does not always match what it computed, so a self-reported reason is weak evidence. (https://www.anthropic.com/research/tracing-thoughts-language-model, dated 2025-03-27)

## 8. Customising models

### Fine-tuning offers now

- Fine-tuning means training a model further on your own examples so the behaviour is built into the weights instead of written in the prompt. (https://developers.openai.com/api/docs/guides/model-optimization, read 2026-12-10)
- OpenAI is closing self-serve fine-tuning: organisations that never fine-tuned were locked out on May 7, 2026, and no organisation can create a new job after December 15, 2026. (https://developers.openai.com/api/docs/deprecations, read 2026-12-10)
- Existing OpenAI fine-tuned models keep running until their base model is retired; the last listed training prices were $25 per million tokens for gpt-4.1 and $5 for gpt-4.1-mini. (https://developers.openai.com/api/docs/deprecations and https://developers.openai.com/api/docs/pricing, read 2026-12-10)
- Google Cloud offers supervised fine-tuning for Gemini 3.8 Flash, 3.5 Flash, 3.5 Flash-Lite, 3.1 Flash-Lite, 2.5 Pro, 2.5 Flash and 2.5 Flash-Lite, with no Gemini 4 model on the list. (https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini-supervised-tuning, read 2026-12-10)
- Amazon Bedrock's fine-tuning table lists Amazon Nova models, Meta Llama 3.1 to 3.3 models and one Anthropic model, Claude 3 Haiku. (https://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-supported.html, read 2026-12-10)
- Open models are fine-tuned on rented compute: Together AI charges per million training tokens $0.34 for Qwen3.5 9B, $2.03 for Llama 3.3 70B and $5.60 for Qwen3.5 397B. (https://www.together.ai/pricing, read 2026-12-10)
- Running open models on Together AI costs, per million tokens in / out, $0.17 / $0.25 for Qwen3.5 9B, or $5.49 per hour for a dedicated H100 GPU. (https://www.together.ai/pricing, read 2026-12-10)

### LoRA, distillation, quantisation

- LoRA freezes the original weights and trains small add-on matrices, which the 2021 paper says cut trainable parameters by 10,000 times and GPU memory by 3 times on GPT-3 with no added delay at run time. (https://arxiv.org/abs/2106.09685, dated 2021)
- Google's Gemini tuning produces adapters of a chosen size (1, 2, 4, 8 or 16), which is the same small-add-on approach. (https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini-supervised-tuning, read 2026-12-10)
- Distillation trains a small model to copy a large one, an idea from Hinton, Vinyals and Dean's 2015 paper on compressing an ensemble into a single model. (https://arxiv.org/abs/1503.02531, dated 2015-03-09)
- Quantisation stores each weight in fewer bits: an 8-billion-parameter model needs about 16 GB at 16 bits, about 8 GB at 8 bits and about 4 to 5 GB at 4 bits, at some cost in accuracy. (https://huggingface.co/docs/transformers/main/en/quantization/overview, read 2026-12-10)
- GGUF is the single-file format used by llama.cpp, Ollama and LM Studio, and its common Q4_K setting works out to 4.5 bits per weight. (https://huggingface.co/docs/hub/gguf, read 2026-12-10)

### Running open models locally

- Ollama's most downloaded models include llama3.1 (121.8 million pulls), deepseek-r1 (95.8 million), qwen3 (46.4 million), gemma3 (42.5 million), gemma4 (30.9 million) and qwen3.5 (29.1 million). (https://ollama.com/library, read 2026-12-10)
- Gemma 4 downloads at 4-bit are 8.0 GB for the 12b model, 18 GB for 26b and 20 GB for 31b; the 12b model is 13 GB at 8-bit and 24 GB at full 16-bit precision. (https://ollama.com/library/gemma4/tags, read 2026-12-10)
- Qwen3.5 downloads range from about 1.2 GB (0.8b) through 6.6 GB (9b) and 17 to 20 GB (27b) to 81 GB (122b). (https://ollama.com/library/qwen3.5/tags, read 2026-12-10)
- Ollama loads a model onto the GPU if it fits and otherwise splits it between GPU and CPU, which is much slower. (https://docs.ollama.com/faq, read 2026-12-10)
- Ollama's default context is only 4,096 tokens unless you raise it, and a loaded model stays in memory for 5 minutes by default. (https://docs.ollama.com/faq, read 2026-12-10)
- With local models the prompts and documents stay on your machine. (https://docs.ollama.com/faq, read 2026-12-10)
- Arithmetic: reading 1,000 PDFs of 30 pages at Gemini 4 Hydrogen's default 560 tokens per page is 16.8 million input tokens, or about $25, and half that in batch, which is the cloud cost a local setup has to beat. (worked from https://aistudio.google.com/docs/document-processing and https://aistudio.google.com/docs/pricing, read 2026-12-10)

### When fine-tuning is worth it

- OpenAI says prompt engineering "may be all you need" and gives three reasons to fine-tune: more examples than fit in a prompt, shorter prompts, and moving the task to a smaller, cheaper model. (https://developers.openai.com/api/docs/guides/model-optimization, read 2026-12-10)
- Google says prompting is enough when the task can be stated clearly and gives consistent results, and tuning fits niche behaviour, inconsistent results, tasks too complex to describe, or removing long few-shot examples. (https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini-supervised-tuning, read 2026-12-10)
- Anthropic's model guide offers two paths that involve no training: start with the cheapest model and move up, or start with the strongest and optimise down, tuning effort before switching models. (https://platform.claude.com/docs/en/about-claude/models/choosing-a-model, read 2026-12-10)
- Haiku 5.5 at $0.10 per million input tokens and GPT-6 Luna at the same price leave little cost gap for a fine-tuned small model to close. (https://platform.claude.com/docs/en/about-claude/pricing and https://developers.openai.com/api/docs/pricing, read 2026-12-10)

## 9. How a transformer language model works, for teaching

### The original paper

- "Attention Is All You Need" by Vaswani and seven co-authors, first posted June 12, 2017, introduced the Transformer, a network built on attention alone. (https://arxiv.org/abs/1706.03762, dated 2017-06-12)
- The base model had 6 layers, a width of 512, 8 attention heads and 65 million parameters; the big model had a width of 1,024, 16 heads and 213 million parameters. (https://arxiv.org/html/1706.03762v7, read 2026-12-10)
- It was trained for translation on about 4.5 million English-German sentence pairs with a vocabulary of about 37,000 tokens, and on 36 million English-French sentences. (https://arxiv.org/html/1706.03762v7, read 2026-12-10)
- Training ran on one machine with 8 NVIDIA P100 GPUs: the base model took 100,000 steps in about 12 hours and the big model 300,000 steps in 3.5 days. (https://arxiv.org/html/1706.03762v7, read 2026-12-10)
- Each training step used a batch of about 25,000 source tokens and 25,000 target tokens. (https://arxiv.org/html/1706.03762v7, read 2026-12-10)

### Scale since then

- GPT-3 (2020) had 175 billion parameters, which the paper called ten times more than any earlier non-sparse language model. (https://arxiv.org/abs/2005.14165, dated 2020)
- Arithmetic: 175 billion is about 2,700 times the 65 million parameters of the 2017 base Transformer. (worked from https://arxiv.org/abs/2005.14165 and https://arxiv.org/html/1706.03762v7, read 2026-12-10)
- Meta's Llama 3 (April 18, 2024) came in 8-billion and 70-billion-parameter sizes, was trained on over 15 trillion tokens, and used a 128,000-token vocabulary. (https://ai.meta.com/blog/meta-llama-3/, dated 2024-04-18)
- Meta trained its largest Llama 3 models on two clusters of 24,000 GPUs each. (https://ai.meta.com/blog/meta-llama-3/, dated 2024-04-18)
- Open model families today span a wide range: Llama 3.1 comes in 8, 70 and 405 billion parameters and DeepSeek R1 from 1.5 to 671 billion. (https://ollama.com/library, read 2026-12-10)
- A small working GPT can now be trained cheaply: Karpathy's nanochat trains a GPT-2-capability model for about $48 in roughly 2 hours on a rented 8-GPU machine. (https://github.com/karpathy/nanochat, read 2026-12-10)
- For contrast, his older nanoGPT reproduced GPT-2 (124 million parameters) in about 4 days on 8 A100 GPUs. (https://github.com/karpathy/nanoGPT, read 2026-12-10)

### The clearest explanations

- 3Blue1Brown, "Transformers, the tech behind LLMs" (Deep Learning Chapter 5, April 1, 2024) walks through tokens, embeddings, attention, feed-forward layers and the final probability step in animation. (https://www.3blue1brown.com/lessons/gpt, read 2026-12-10)
- 3Blue1Brown Chapter 6 is "Attention in transformers, step-by-step" and Chapter 7, "How might LLMs store facts" (August 31, 2024), covers the feed-forward layers and superposition. (https://www.3blue1brown.com/lessons/mlp, read 2026-12-10)
- Andrej Karpathy's "Neural Networks: Zero to Hero" has eight lectures of about 1 to 2.5 hours each, including "Let's build GPT: from scratch, in code, spelled out" (1 hour 56 minutes) and "Let's build the GPT Tokenizer" (2 hours 13 minutes). (https://karpathy.ai/zero-to-hero.html, read 2026-12-10)
- Karpathy's site also lists three talks for a general audience: "Deep Dive into LLMs like ChatGPT", "How I use LLMs" and "Intro to Large Language Models". (https://karpathy.ai/, read 2026-12-10)

### What interpretability research shows

- Anthropic's "Tracing the thoughts of a large language model" (March 27, 2025) summarises two papers that trace features inside Claude 3.5 Haiku into circuits, which it calls an AI microscope. (https://www.anthropic.com/research/tracing-thoughts-language-model, dated 2025-03-27)
- It found the model uses shared concepts across languages, with the same features active for "the opposite of small" whatever the language of the question. (https://www.anthropic.com/research/tracing-thoughts-language-model, dated 2025-03-27)
- It found the model plans ahead: when writing a rhyming line it picks the rhyme word first and then writes the line to reach it. (https://www.anthropic.com/research/tracing-thoughts-language-model, dated 2025-03-27)
- It found the model adds numbers along two parallel paths, one estimating the rough size and one fixing the last digit, yet describes the school carry method when asked how it did it. (https://www.anthropic.com/research/tracing-thoughts-language-model, dated 2025-03-27)
- The stated limit is that the method captures only a fraction of the model's computation and takes a few hours of human effort for a prompt of tens of words. (https://www.anthropic.com/research/tracing-thoughts-language-model, dated 2025-03-27)

## 10. Best learning resources

- Anthropic, "Building effective agents" by Erik Schluntz and Barry Zhang: free; the standard short guide to workflows versus agents and the six patterns. (https://www.anthropic.com/engineering/building-effective-agents, dated 2024-12-19)
- Anthropic, "Effective context engineering for AI agents": free; explains attention budget, compaction, notes and sub-agents. (https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents, dated 2025-09-29)
- Anthropic, "Demystifying evals for AI agents": free; a practical vocabulary and starting plan for evals. (https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents, dated 2026-01-09)
- Anthropic, "Contextual Retrieval": free; the clearest worked numbers on embeddings, keyword search and reranking. (https://www.anthropic.com/engineering/contextual-retrieval, dated 2024-09-19)
- Anthropic, Claude prompting best practices: free documentation; one page covering clarity, examples, tags, long documents and thinking. (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, read 2026-12-10)
- Claude Academy by Anthropic: free self-paced courses, including "AI Fluency: Framework and foundations" (14 lessons, about 4 hours) and "AI capabilities and limitations" (13 lessons, about 3.5 hours). (https://academy.claude.com/, read 2026-12-10)
- Anthropic courses on GitHub: five notebook courses in order (API fundamentals, prompt engineering tutorial, real world prompting, prompt evaluations, tool use); no course fee, you pay for your own API usage. (https://github.com/anthropics/courses, read 2026-12-10)
- OpenAI, evaluation best practices and the "Using GPT-6.2" prompt guide: free documentation from the second major vendor, useful to compare with Anthropic's. (https://developers.openai.com/api/docs/guides/evaluation-best-practices and https://developers.openai.com/api/docs/guides/prompt-guidance, read 2026-12-10)
- Google, prompt design strategies: free documentation with Google's own rules on examples, context order and decomposition. (https://aistudio.google.com/docs/prompting-strategies, read 2026-12-10)
- Hamel Husain and Shreya Shankar, evals FAQ: free; the most practical long read on error analysis and judges. (https://hamel.dev/blog/posts/evals-faq/, read 2026-12-10)
- Hamel Husain and Shreya Shankar, "AI Evals For Engineers & PMs": $4,500 live cohort, 8 weeks at 3 to 5 hours a week, next start January 30, 2027. (https://maven.com/parlance-labs/evals, read 2026-12-10)
- 3Blue1Brown, Deep Learning chapters 5 to 7: public video lessons by Grant Sanderson with no paywall met when read; the best visual explanation of transformers. (https://www.3blue1brown.com/lessons/gpt, read 2026-12-10)
- Andrej Karpathy, "Neural Networks: Zero to Hero": public video course that builds a GPT in code; needs solid Python and introductory maths. (https://karpathy.ai/zero-to-hero.html, read 2026-12-10)
- Chip Huyen, "AI Engineering" (O'Reilly, 2025): a paid book on building applications with foundation models, covering evaluation and application patterns. (https://huyenchip.com/books/, read 2026-12-10)
- Simon Willison's blog: free, with an optional $10 a month briefing; daily notes on LLMs, coding agents and AI security from the person who coined "prompt injection". (https://simonwillison.net/about/, read 2026-12-10)
- Anthropic, "Tracing the thoughts of a large language model": free; a readable summary of what is known about what happens inside a model. (https://www.anthropic.com/research/tracing-thoughts-language-model, dated 2025-03-27)
- OWASP, "LLM01:2025 Prompt Injection": free; the standard reference for the main security risk and its mitigations. (https://genai.owasp.org/llmrisk/llm01-prompt-injection/, read 2026-12-10)

## Not confirmed

- Web search ran out of budget near the end of this research, so the items below could not be chased further on 2026-12-10.
- Tokens per page: sources use different "pages": Anthropic's retrieval post implies about 400 tokens per page (200,000 tokens for about 500 pages), OpenAI's embeddings guide implies about 800 (62,500 pages per dollar at $0.02 per million), and Claude's PDF guide says 1,500 to 3,000 text tokens per page; state the assumption whenever a per-page number is used.
- Tokens per second for models other than Claude Opus 5.5 were not obtained, and Artificial Analysis now leads with "time per task", so a cross-vendor speed chart is not supported by this file.
- Gemini 4 output limit: the Google models page shows "64K / 1M", which could not be interpreted with confidence.
- Gemini 4 knowledge cutoff: not listed on the Google models page read.
- Gemini 4 long-context surcharge: none was seen on the pricing page for the Gemini 4 rows, but this was not checked line by line.
- Google video token rate: sources gave different figures (263 per second against about 100 or 300), so none is stated.
- Cohere rerank and embedding prices: the Cohere pricing page did not show numbers; only "one search unit is one query with up to 100 documents" was seen.
- MTEB embedding rankings: only secondary sources were found and different leaderboard versions name different leaders (Qwen3-Embedding-8B and Gemini Embedding among them).
- Agentic search beating RAG: only secondhand accounts were found that Claude Code dropped a vector index for grep-style search; no published benchmark was found.
- OpenAI ownership of Promptfoo: OpenAI's docs recommend Promptfoo and host a guide for it, but the page read does not say who owns it.
- OpenTelemetry GenAI conventions: the page says they moved to their own repository; their stability status was not confirmed.
- Langfuse being acquired by ClickHouse: seen only on aggregator sites.
- Braintrust price: the vendor page shows Pro at $249 a month, while a blog post cited $19.99; the vendor page is used above.
- Handwriting accuracy: no primary benchmark comparing current Claude, GPT and Gemini models on handwriting was found; a blog test on handwritten prescriptions reported a best character error rate of 0.328, which is not a reliable figure for a course.
- OmniDocBench may be saturating: a May 2026 paper (arXiv 2605.07492) is reported to argue this but was not read.
- Azure Document Intelligence and Google Document AI prices: the pricing pages did not render usable numbers (Azure's free tier of 500 pages a month was seen).
- Mistral OCR batch and annotation prices: not listed on the page read.
- Claude fine-tuning: Bedrock's table still lists Claude 3 Haiku, but a search result said that model reached end of life on September 10, 2026; whether any Claude model can be fine-tuned today is unconfirmed.
- Google tuning price for current models: only search snippets quoting about $1 to $5 per million training tokens on older Gemini models were seen.
- Google's recommended number of tuning examples: not stated on the page read.
- Local hardware needs and speed: Ollama's docs give no RAM guidance per model size, and the only speed figures found (for example 36.6 against 68.0 tokens per second for a 27B model on an M5 Max under llama.cpp and MLX) come from blogs that disagree with each other.
- Parameter counts of current frontier models: the Anthropic, OpenAI and Google model pages read for this file give context sizes and prices but no parameter counts, training data sizes or training steps.
- GPT-2's 1.5 billion parameters and GPT-3's training-set size were not checked against a primary page and are left out.
- Karpathy talk lengths and dates, and whether Zero to Hero is formally free, are not stated on his pages.
- Chip Huyen's "AI Engineering" price and page count: the O'Reilly page returned an error and the author's page shows no price.
- Hugging Face Learn and DeepLearning.AI short courses: the catalogue pages loaded (Hugging Face lists LLM, Agents and Context courses; DeepLearning.AI lists 1 to 3 hour courses with partners such as Anthropic and LangChain) but neither page states the cost, so they are left out of section 10.
- Google and Kaggle's "5-Day Gen AI Intensive": the page loaded with a title only, so topics and cost are unconfirmed.
- OpenAI Cookbook: the page loaded but does not say whether it is free or open source.
- Claude compaction default trigger (about 150,000 tokens) and the rule that forcing a specific tool is rejected on some current Claude models were seen only in bundled SDK notes, not on a public page read for this file.
