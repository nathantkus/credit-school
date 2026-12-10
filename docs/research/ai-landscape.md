# AI landscape: checked facts as of 2026-12-10

How to read this file:

- Every fact is one bullet with its source and the date of the source, or "read 2026-12-10" when the page carries no date and was loaded that day.
- "Disclosed" means the company said it on its own page or in a filing. "Reported" or "(secondary)" means a news site said it and the primary page was not loaded, so treat it as less certain.
- Prices are US dollars per one million tokens, written input / output, at standard list rates unless stated. A token is a piece of a word: 1 million tokens is roughly 555,000 to 750,000 English words depending on the model's tokenizer (https://platform.claude.com/docs/en/about-claude/models/overview, read 2026-12-10).
- Benchmark scores from different harnesses, effort settings or benchmark versions cannot be compared with each other.
- Anything in the last section, "Not confirmed", must not be used as a fact.
- Method: pages were loaded and read on 2026-12-10. The web search allowance for the session (200 searches) ran out partway, so later items were checked only by loading known primary pages. Gaps that follow from that are listed under "Not confirmed".

## 1. Frontier labs and their current models (December 2026)

### 1.1 One table for the current line-ups

Prices are list API prices per 1 million tokens, input / output. "In" and "Out" are what the model takes in and puts out.

| Lab | Model | Tier | Released | Context window | In | Out | Price in / out | Weights |
|---|---|---|---|---|---|---|---|---|
| Anthropic | Claude Fable 5.2 | Top | 2026-11-09 | 1M | text, images | text | $8 / $40 | closed |
| Anthropic | Claude Opus 5.5 | Main | 2026-09-22 | 1M | text, images | text | $4 / $20 | closed |
| Anthropic | Claude Sonnet 5.5 | Mid | 2026-09-28 | 1M | text, images | text | $2 / $10 | closed |
| Anthropic | Claude Haiku 5.5 | Small | 2026-10-07 | 1M | text, images | text | $0.10 / $0.50 (prompts up to 100,000 tokens) | closed |
| OpenAI | GPT-6.2 Astra | Top | 2026-11-17 | 1.05M | text, images | text | $8 / $40 (up to 272K input tokens) | closed |
| OpenAI | GPT-6.2 Sol | Main | 2026-11-17 | 1.05M | text, images | text | $2 / $10 | closed |
| OpenAI | GPT-6.1 Terra | Fast | 2026-10-26 | 1.05M | text, images | text | $1 / $5 | closed |
| OpenAI | GPT-6 Luna | Small | 2026-09-22 | 1.05M | text, images | text | $0.10 / $0.50 | closed |
| Google | Gemini 4 Carbon | Top | 2026-11-10 | 1,048,576 | text, images, video, audio, documents | text | $4 / $20 | closed |
| Google | Gemini 4 Neon | Main | 2026-11-18 | 1M | text, images, video, audio, documents | text | $3 / $15 | closed |
| Google | Gemini 4 Hydrogen | Fast | 2026-11-12 | 1M | text, images, video, audio, documents | text | $1.50 / $7.50 | closed |
| Meta | Muse Wonder | Top | 2026-10-12 | not stated | not stated | not stated | $4 / $20 | not stated |
| Meta | Muse Spark 1.1 | Main | 2026-07-09 | 1M | text, images, video, audio, PDFs | text, code | see Not confirmed | closed API (an open version exists, see 1.5) |
| xAI (inside SpaceX) | Grok 4.7 | Top | 2026-09 | 500K | not stated | not stated | $2 / $6 (under 200K prompt tokens) | none listed |
| Mistral | Mistral Large 4 | Top | 2026-10 | not stated | not stated | text | $0.70 / $2.10 | open, custom licence |
| Mistral | Mistral Small 4 | Small | 2026-03 (version label) | not stated | not stated | text | $0.15 / $0.60 | not stated |
| DeepSeek | DeepSeek V4 Pro (0813) | Top | 2026-08-13 | 1M | not stated | text | $1.32 / $3.96 peak, $0.66 / $1.98 off-peak | open, MIT |
| DeepSeek | DeepSeek V4.1 Flash (1017) | Small | 2026-09-10, updated 2026-10-17 | 1M | text, images | text | $0.30 / $1.20 peak, $0.15 / $0.60 off-peak | open (secondary) |
| Alibaba | Qwen4-Max | Top | 2026-11-16 | 1M | text, images, video | text | $1.50 / $4.50 | closed |
| Alibaba | Qwen3.8-27B | Small, runs on a laptop | 2026-08 | 262,144 | text, images, video | text | free to download | open, Apache 2.0 |

- Sources for each row are the bullets in 1.2 to 1.9 below; "not stated" means the lab's page does not say.

### 1.2 Anthropic (Claude)

- Anthropic's current line-up is Claude Fable 5.2, Claude Opus 5.5, Claude Sonnet 5.5 and Claude Haiku 5.5, and Anthropic says to start with Opus 5.5 for most work and use Fable 5.2 for demanding reasoning and long agent tasks (https://platform.claude.com/docs/en/about-claude/models/overview, read 2026-12-10).
- All four have a 1 million token context window and a 128,000 token maximum output (https://platform.claude.com/docs/en/about-claude/models/overview, read 2026-12-10).
- All current Claude models take text and images in and put text out; none takes or makes audio or video (https://platform.claude.com/docs/en/about-claude/models/overview, read 2026-12-10).
- List prices per million tokens are $8 / $40 for Fable 5.2, $4 / $20 for Opus 5.5, $2 / $10 for Sonnet 5.5, and $0.10 / $0.50 for Haiku 5.5 (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10).
- Haiku 5.5 costs $0.50 / $2.50 when a single prompt is over 100,000 tokens; the other three charge the same rate across the full 1 million token window (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10).
- Claude Fable 5.2 and Claude Mythos 5.2 launched on November 9, 2026 (https://platform.claude.com/docs/en/release-notes/overview, 2026-11-09).
- Claude Opus 5.5 launched on September 22, 2026, Claude Sonnet 5.5 on September 28, 2026, and Claude Haiku 5.5 on October 7, 2026 (https://platform.claude.com/docs/en/release-notes/overview, read 2026-12-10).
- Fable 5.2 and Mythos 5.2 are the same underlying model: Fable has safety filters for cyber and biology requests and is open to everyone, and Mythos is only for organizations that pass Anthropic's verification programs (https://www.anthropic.com/news/claude-fable-and-mythos-5-2, 2026-11-09).
- The knowledge cutoff of all four current models is June 2026 (https://platform.claude.com/docs/en/about-claude/models/overview, read 2026-12-10).
- Thinking is always on for Fable 5.2 and Opus 5.5, and the developer sets an "effort" level instead of switching thinking on or off (https://platform.claude.com/docs/en/about-claude/models/overview, read 2026-12-10).
- Batch requests (answers within a day, not at once) cost 50% less, and reading a cached prompt costs 2.5% to 10% of the normal input price depending on the model (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10).
- A "fast mode" gives up to 2.5 times the output speed at twice the price: $16 / $80 for Fable 5.2 and $8 / $40 for Opus 5.5 (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10).
- Web search by the model costs $10 per 1,000 searches on top of tokens (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10).
- Claude models from version 4.7 on use a tokenizer that produces about 30% more tokens for the same text than older Claude models, so per-token prices are not directly comparable across generations (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10).
- Older models still served include Claude Opus 5 ($5 / $25, launched July 24, 2026), Claude Sonnet 5 ($2 / $10, launched June 30, 2026) and Claude Haiku 4.5 ($1 / $5, 200K context) (https://platform.claude.com/docs/en/about-claude/pricing and https://platform.claude.com/docs/en/release-notes/overview, read 2026-12-10).
- Fable 5.1 and Fable 5 cost $10 / $50 per million tokens, so Fable 5.2 was a price cut of 20% (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10).
- Claude Managed Agents, Anthropic's hosted agent service, costs $0.08 per hour a session is running, on top of normal token prices (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10).
- Earlier Claude releases in 2026 were Opus 4.6 (February 5), Sonnet 4.6 (February 17), Opus 4.7 (April 16), Opus 4.8 (May 28), Fable 5 (June 9), Sonnet 5 (June 30), Opus 5 (July 24) and Fable 5.1 (September 1) (https://platform.claude.com/docs/en/release-notes/overview, read 2026-12-10).
- Before 2026 came Claude 3.5 Sonnet (June 20, 2024), Claude 3.7 Sonnet (February 24, 2025), Claude Opus 4 and Sonnet 4 (May 22, 2025), Opus 4.1 (August 5, 2025), Sonnet 4.5 (September 29, 2025), Haiku 4.5 (October 15, 2025) and Opus 4.5 (November 24, 2025) (https://platform.claude.com/docs/en/release-notes/overview, read 2026-12-10).
- Anthropic offers no weight downloads: the models overview lists Claude only as a hosted service, through Anthropic's API, Amazon Bedrock, Claude Platform on AWS, Google Cloud and Microsoft Foundry (https://platform.claude.com/docs/en/about-claude/models/overview, read 2026-12-10).

### 1.3 OpenAI (GPT)

- OpenAI's four current flagship text models are GPT-6.2 Astra (complex reasoning and coding), GPT-6.2 Sol (everyday work and agents), GPT-6.1 Terra (fast visual reasoning and computer use) and GPT-6 Luna (high-volume tasks) (https://developers.openai.com/api/docs/models, read 2026-12-10).
- All four take text and images in and put text out, with a 1.05 million token context window and a 128,000 token maximum output (https://developers.openai.com/api/docs/models, read 2026-12-10).
- Standard prices per million tokens are $8 / $40 for GPT-6.2 Astra, $2 / $10 for GPT-6.2 Sol, $1 / $5 for GPT-6.1 Terra and $0.10 / $0.50 for GPT-6 Luna (https://developers.openai.com/api/docs/pricing, read 2026-12-10).
- Above 272,000 input tokens in one request the rate rises: GPT-6.2 Astra becomes $16 / $60, GPT-6.2 Sol $4 / $15, GPT-6.1 Terra $2 / $7.50 and GPT-6 Luna $0.20 / $0.75 (https://developers.openai.com/api/docs/pricing, read 2026-12-10).
- Cached input is much cheaper: $0.40 per million tokens on GPT-6.2 Astra and $0.10 on GPT-6.2 Sol (https://developers.openai.com/api/docs/pricing, read 2026-12-10).
- GPT-6.2 Astra and GPT-6.2 Sol reached the API on November 17, 2026 (https://help.openai.com/en/articles/9624314-model-release-notes, 2026-11-17).
- GPT-6 Astra, the first GPT-6 model, reached the API on September 3, 2026, GPT-6 Sol and GPT-6 Luna on September 22, GPT-6.1 Sol on September 29 and GPT-6.1 Terra on October 26 (https://developers.openai.com/api/docs/changelog, read 2026-12-10).
- GPT-6 Astra was priced at $10 / $50, so the newer GPT-6.2 Astra is cheaper (https://developers.openai.com/api/docs/pricing, read 2026-12-10).
- Knowledge cutoffs are May 18, 2026 for GPT-6.2 Astra and GPT-6 Luna, and June 1, 2026 for GPT-6.2 Sol and GPT-6.1 Terra (https://developers.openai.com/api/docs/models, read 2026-12-10).
- Each model has reasoning levels from low to max, and Terra and Luna can also run with reasoning set to none (https://developers.openai.com/api/docs/models, read 2026-12-10).
- OpenAI also sells specialized models: GPT-Image-2.6 for images, GPT-Live-1.1 and GPT-Realtime-2.1 for voice, GPT-Transcribe for speech to text, GPT-6 Cyber for approved security work and GPT-Rosalind for approved life science work (https://developers.openai.com/api/docs/models, read 2026-12-10).
- GPT-Live voice conversations are priced per minute: $0.05 active and $0.02 on standby (https://developers.openai.com/api/docs/pricing, read 2026-12-10).
- OpenAI's video product Sora, launched September 30, 2025, was shut down on April 26, 2026, and the API pricing page lists no video model (https://openai.com/index/sora-2/ and https://developers.openai.com/api/docs/pricing, read 2026-12-10).
- OpenAI's only open-weight language models are still gpt-oss-120b and gpt-oss-20b, released August 5, 2025 (https://help.openai.com/en/articles/9624314-model-release-notes, 2025-08-05, and https://huggingface.co/openai, read 2026-12-10).
- In ChatGPT, GPT-5.6 Sol and Terra are set to be retired on December 23, 2026 (https://help.openai.com/en/articles/9624314-model-release-notes, 2026-11-23).
- Earlier OpenAI releases were GPT-5 (August 7, 2025), GPT-5.1 (November 13, 2025), GPT-5.2 (December 11, 2025), GPT-5.3-Codex (February 5, 2026), GPT-5.4 (March 5, 2026), GPT-5.5 (April 2026) and the GPT-5.6 family named Sol, Terra and Luna (July 9, 2026) (https://developers.openai.com/api/docs/changelog, read 2026-12-10).
- OpenAI's Agents API entered public beta on September 10, 2026 (https://developers.openai.com/api/docs/changelog, 2026-09-10).

### 1.4 Google DeepMind (Gemini)

- Google's current top models are the Gemini 4 family: Carbon (the most powerful, for long projects and deep research), Neon (fast end-to-end task completion) and Hydrogen (speed and efficiency for everyday coding and agent work) (https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-november-2026/, 2026-12-03).
- In the Gemini API, Gemini 4 Carbon became generally available on November 10, 2026, Gemini 4 Hydrogen on November 12 and Gemini 4 Neon on November 18 (https://aistudio.google.com/docs/changelog, read 2026-12-10).
- Standard paid prices per million tokens are $4 / $20 for Carbon, $3 / $15 for Neon and $1.50 / $7.50 for Hydrogen, and output prices include thinking tokens (https://aistudio.google.com/docs/pricing, read 2026-12-10).
- Gemini 4 Carbon takes text, images, video, audio and documents in and puts text out, with a 1,048,576 token context window and a default output limit of 65,536 tokens (https://aistudio.google.com/docs/models/gemini-4-carbon, read 2026-12-10).
- Gemini 4 Carbon supports computer use, Google Search grounding, code execution and function calling, and is not on the free tier (https://aistudio.google.com/docs/models/gemini-4-carbon, read 2026-12-10).
- Gemini 4 Neon and Hydrogen are listed with the same 1 million token context and the same input types as Carbon (https://aistudio.google.com/docs/models, read 2026-12-10).
- An earlier Gemini 4 model, Argon, became generally available on October 13, 2026 and is already deprecated: requests route to Carbon and it cannot be picked in AI Studio after December 15, 2026 (https://aistudio.google.com/docs/changelog and https://aistudio.google.com/docs/models, read 2026-12-10).
- Cheaper Google tiers still served: Gemini 3.8 Flash at $0.75 / $3.75 through December 31, 2026 and $1.50 / $7.50 from January 1, 2027, Gemini 3.5 Flash-Lite at $0.30 / $2.50, Gemini 3.1 Flash-Lite at $0.25 / $1.50 and Gemini 2.5 Flash-Lite at $0.10 / $0.40 (https://aistudio.google.com/docs/pricing, read 2026-12-10).
- Earlier Gemini releases were Gemini 3 Pro (November 18, 2025), Gemini 3 Flash (December 17, 2025), Gemini 3.1 Pro in preview (February 19, 2026, $2 / $12), Gemini 3.5 Flash (May 19, 2026), Gemini 3.6 Flash (July 21, 2026) and Gemini 3.8 Flash (September 2, 2026) (https://aistudio.google.com/docs/changelog and https://aistudio.google.com/docs/pricing, read 2026-12-10).
- Google's Computer Use tool for Gemini went to preview on January 29, 2026 and became generally available on October 30, 2026 (https://aistudio.google.com/docs/changelog, read 2026-12-10).
- Gemini 2.5 Pro and Gemini 2.5 Flash are deprecated and their requests route to newer Flash models (https://aistudio.google.com/docs/models, read 2026-12-10).
- Google has separate models for other media: Nano Banana 3 for images (December 8, 2026), Gemini Omni 1.2 Flash for video up to 15 seconds (about $0.07 per second at 720p), Genie 4 for interactive worlds (about $0.10 per second), Lyria 3.5 for music ($0.08 per song) and Gemini 4 Live for real-time voice and video (https://aistudio.google.com/docs/pricing and https://aistudio.google.com/docs/changelog, read 2026-12-10).
- Gemini 4 Hydrogen now powers Google Search's AI answers worldwide (https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-november-2026/, 2026-12-03).
- Google's open-weight family is Gemma: Gemma 4 was released on March 31, 2026 in sizes up to 31B parameters (https://gemma.ai/models/releases/, read 2026-12-10).

### 1.5 Meta (Muse)

- Meta's new model family is called Muse and is built by Meta Superintelligence Labs; the first model, Muse Spark, was announced on April 8, 2026 (https://ai.meta.com/blog/introducing-muse-spark-msl/, 2026-04-08).
- Muse Spark 1.1 launched on July 9, 2026 together with the Meta Model API in public preview, with a 1 million token context window, taking text, images, video, audio and PDFs in and putting text and code out (https://ai.meta.com/blog/introducing-muse-spark-meta-model-api/, 2026-07-09).
- Muse Wonder and Muse Wonder Full were released on October 12, 2026; Muse Wonder is on the Meta Model API at $4 / $20 per million tokens and Muse Wonder Full is limited to Muse Code subscribers (https://techcrunch.com/2026/10/12/meta-releases-its-first-frontier-model-muse-wonder, 2026-10-12).
- By Meta's own testing, Muse Wonder scores about level with Claude Fable 5.1 and GPT-6 Astra (company claim reported by TechCrunch) (https://techcrunch.com/2026/10/12/meta-releases-its-first-frontier-model-muse-wonder, 2026-10-12).
- Meta's developer site lists Muse Wonder, Muse Spark 1.3, 1.2 and 1.1, Muse Ember 1.1, Muse Image, Muse Voice Transcribe and SAM 3.1, plus the open-weight Muse Spark Open and Muse Glimmer (https://dev.meta.ai/models/, read 2026-12-10).
- Meta released Muse Spark Open, an open-weight model with 816B parameters under its own "Muse Model License", on October 15, 2026 (https://research.meta.ai/blog/muse-spark-open, 2026-10-15).
- Meta's small open model Muse Glimmer has 30B parameters and an Apache 2.0 licence (https://dev.meta.ai/models/muse-glimmer/, read 2026-12-10).
- The newest Llama on Meta's Hugging Face page is still Llama 4, last updated May 22, 2025 (https://huggingface.co/meta-llama, read 2026-12-10).

### 1.6 xAI (Grok), now inside SpaceX

- SpaceX merged with xAI earlier in 2026 and went public on June 12, 2026 (https://techcrunch.com/2026/06/16/spacex-to-acquire-cursor-for-60b-in-stock-days-after-blockbuster-ipo/, 2026-06-16).
- The Grok developer site is now headed "SpaceX Super Intelligence" and names Grok 4.7 as the flagship model (https://docs.grok.com/docs/overview, read 2026-12-10).
- Grok 4.7 became available in September 2026, after Grok 4.5 in July 2026 and Grok 4.6 in August 2026; Grok 4 dates from July 2025 and Grok 4.20 from March 2026 (https://docs.grok.com/docs/release-notes, read 2026-12-10).
- The coding agent Grok Build entered beta in May 2026 (https://docs.grok.com/docs/release-notes, read 2026-12-10).
- Grok 4.7 has a 500,000 token context window and costs $2 / $6 per million tokens under 200,000 prompt tokens and $4 / $12 above that (https://docs.grok.com/docs/models, read 2026-12-10).
- The older grok-4.3 has a 1 million token context window at $1.25 / $2.50 (https://docs.grok.com/docs/models, read 2026-12-10).
- Grok's media models are priced per unit: $0.02 to $0.04 per image, $0.02 to $0.08 per second of video, and $0.08 per minute of speech-to-speech voice (https://docs.grok.com/docs/models, read 2026-12-10).
- The Grok models page lists no open-weight models (https://docs.grok.com/docs/models, read 2026-12-10).

### 1.7 Mistral

- Mistral's flagship is Mistral Large 4 (version label v26.10), described as built for agentic coding and cybersecurity, and its small general model is Mistral Small 4 (v26.03) (https://docs.mistral.ai/getting-started/models/models_overview/, read 2026-12-10).
- Mistral's API prices per million tokens are $0.70 / $2.10 for Mistral Large 4 and $0.15 / $0.60 for Mistral Small 4 (https://docs.mistral.ai/inference/pricing, read 2026-12-10).
- The small Ministral 3 models cost the same for input and output: $0.20 (14B), $0.15 (8B) and $0.10 (3B), and the reasoning models Magistral Medium and Small cost $2 / $5 and $0.50 / $1.50 (https://docs.mistral.ai/inference/pricing, read 2026-12-10).
- Mistral Large 4 has about 1 trillion parameters and its weights are published under the "Mistral Ecosystem Open-Weight" licence, a modified MIT licence under which companies that resell the model as a hosted service need a commercial licence (https://mistral.ai/news/mistral-large-4-oss/, read 2026-12-10).
- Mistral's platform also serves other labs' open models, including Z.ai's GLM 5.3 and DeepSeek V4.1 Flash (https://docs.mistral.ai/getting-started/models/models_overview/, read 2026-12-10).
- Mistral has specialist models for documents (OCR 4.1), speech (Voxtral), embeddings and moderation (https://docs.mistral.ai/getting-started/models/models_overview/, read 2026-12-10).

### 1.8 DeepSeek

- DeepSeek's API offers two models: deepseek-v4-pro (version DeepSeek-V4-Pro-0813) and deepseek-flash (version DeepSeek-V4.1-Flash-1017), both with a 1 million token context window (https://api-docs.deepseek.com/quick_start/pricing, read 2026-12-10).
- DeepSeek charges half price off-peak: deepseek-v4-pro is $1.32 / $3.96 per million tokens at peak and $0.66 / $1.98 off-peak, and deepseek-flash is $0.30 / $1.20 at peak and $0.15 / $0.60 off-peak (https://api-docs.deepseek.com/quick_start/pricing, read 2026-12-10).
- Peak hours are 01:00 to 04:00 and 06:00 to 10:00 UTC on weekdays (https://api-docs.deepseek.com/quick_start/pricing, read 2026-12-10).
- DeepSeek V4 (Pro and Flash) was added to the API on April 24, 2026, V4 Pro became generally available on August 13, 2026, and V4.1 Flash was released on September 10, 2026 with image input and updated on October 17 (https://api-docs.deepseek.com/updates, read 2026-12-10).
- DeepSeek V4 Pro 0813 is published with open weights under the MIT licence, and Hugging Face lists it at 1.7 trillion parameters (https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813, read 2026-12-10).

### 1.9 Alibaba (Qwen)

- Alibaba announced Qwen4-Max on November 16, 2026 with a 1 million token context window, taking text, images and video in, at $1.50 / $4.50 per million tokens, as reported by The Next Web (https://thenextweb.com/news/alibaba-launches-qwen4-max-flagship-ai-model-without-open-weights, 2026-11-16).
- Qwen4-Max's weights are closed, unlike many earlier Qwen releases, and Alibaba says smaller Qwen4 models will get open weights (https://thenextweb.com/news/alibaba-launches-qwen4-max-flagship-ai-model-without-open-weights, 2026-11-16).
- The previous flagship Qwen3.8-Max was opened as Qwen3.8-2.4T-A95B (2.4 trillion parameters, text only, 262,144 token context) under a custom licence (https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B, read 2026-12-10).
- Qwen3.8-27B is a 27B parameter model under Apache 2.0 that takes images and video and has a 262,144 token context (https://huggingface.co/Qwen/Qwen3.8-27B, read 2026-12-10).
- Hosted by Fireworks, Qwen 3.8 Max costs $2 / $6 per million tokens, and hosted by Together, Qwen4 Max costs $1.50 / $4.50 (https://fireworks.ai/pricing and https://www.together.ai/pricing, read 2026-12-10).

### 1.10 Other labs that matter now

| Lab | Model | What to know | Weights |
|---|---|---|---|
| Moonshot AI (China) | Kimi K3.1 Pro | Best open-weight model on the Artificial Analysis index (47); 2.8T parameters; 1,048,576 token context; text and images | open, custom licence |
| MiniMax (China) | MiniMax M4 | Scores 47 on the same index; announced 2026-12-03 as an API model | promised, not released |
| Z.ai (China) | GLM-5.3 | 753B parameters | open, custom licence |
| Tencent (China) | Hy4 | 770B backbone; 1M context | open, Tencent licence |
| Amazon | Ergo | Amazon's first open-weight model, 2026-12-01 (secondary) | open, Amazon licence |
| Thinking Machines | Inkling 2 Small | 594B parameters (secondary) | open, Apache 2.0 |
| Nvidia | Nemotron 3.5 Super VL | 120B parameters (secondary) | open |

- Kimi K3.1 Pro's size, context window, inputs and licence are on its model card (https://huggingface.co/moonshotai/Kimi-K3.1-Pro, read 2026-12-10).
- The Artificial Analysis open-weight ranking and index scores, including MiniMax M4 at 47, are on its leaderboard (https://artificialanalysis.ai/leaderboards/models and https://artificialanalysis.ai/models/open-source, read 2026-12-10).
- GLM-5.3 and Tencent Hy4 sizes and licences are on their model cards (https://huggingface.co/zai-org/GLM-5.3 and https://huggingface.co/tencent/Hy4, read 2026-12-10).
- Hosted prices for these open models, for example Kimi K3.1 Pro at $2 / $10 on Together and Fireworks, are in section 6 (https://www.together.ai/pricing, read 2026-12-10).
- Section 6 has the full list of open-weight models with dates, sizes and licences.

### 1.11 Who is ahead right now

- On the Epoch Capabilities Index, which combines many benchmarks, the top five are Claude Fable 5.2 (172.9), Gemini 4 Neon (171.6), GPT-6.2 Astra (171.4), Gemini 4 Carbon (168.9) and GPT-6 Astra (168.9), with overlapping confidence intervals (https://epoch.ai/benchmarks, read 2026-12-10).
- On the Artificial Analysis Intelligence Index the top scores are Claude Fable 5.2 at 65, GPT-6.2 Astra and Gemini 4 Neon at 62, Gemini 4 Carbon at 60 and Claude Opus 5.5 at 59 (https://artificialanalysis.ai/leaderboards/models, read 2026-12-10).
- On the LMArena text board (human preference votes, November 22, 2026) the top eight models sit within 25 points of each other, led by Gemini 4 Carbon at 1,527 (https://arena.ai/leaderboard/text, read 2026-12-10).
- The top tier costs $8 / $40 per million tokens at Anthropic and OpenAI and $4 / $20 at Google and Meta (https://platform.claude.com/docs/en/about-claude/pricing, https://developers.openai.com/api/docs/pricing, https://aistudio.google.com/docs/pricing, read 2026-12-10, and https://techcrunch.com/2026/10/12/meta-releases-its-first-frontier-model-muse-wonder, 2026-10-12).
- The cheapest current tier from the three biggest US labs is about $0.10 / $0.50 per million tokens: GPT-6 Luna, Claude Haiku 5.5 (prompts up to 100,000 tokens) and Gemini 2.5 Flash-Lite at $0.10 / $0.40 (https://platform.claude.com/docs/en/about-claude/pricing, https://developers.openai.com/api/docs/pricing, https://aistudio.google.com/docs/pricing, read 2026-12-10).

## 2. Timeline, November 2022 to December 2026

One line per event, 70 lines. Dates are year-month-day. Release dates of models not listed here are in section 1.

### 2022 to 2023

- 2022-11-30: OpenAI releases ChatGPT as a free research preview (https://openai.com/index/chatgpt/, 2022-11-30).
- 2023-03-14: OpenAI releases GPT-4, which takes text and images in (https://openai.com/index/gpt-4-research/, 2023-03-14).
- 2023-03-14: Anthropic makes its assistant Claude widely available through a chat app and an API (https://www.anthropic.com/news/introducing-claude, 2023-03-14).
- 2023-07-18: Meta releases Llama 2 free for research and commercial use (https://about.fb.com/news/2023/07/llama-2/, 2023-07-18).
- 2023-11-02: 28 countries and the European Union agree the Bletchley Declaration on AI safety at the first AI Safety Summit, held in the UK on November 1 and 2 (https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration/the-bletchley-declaration-by-countries-attending-the-ai-safety-summit-1-2-november-2023, read 2026-12-10).
- 2023-12-06: Google announces Gemini 1.0 in three sizes: Ultra, Pro and Nano (https://blog.google/technology/ai/google-gemini-ai/, 2023-12-06).

### 2024

- 2024-03-04: Anthropic launches the Claude 3 family, with Opus at $15 / $75 and Haiku at $0.25 / $1.25 per million tokens (https://www.anthropic.com/news/claude-3-family, 2024-03-04).
- 2024-05-13: OpenAI launches GPT-4o at half the price of GPT-4 Turbo (https://openai.com/index/hello-gpt-4o/, 2024-05-13).
- 2024-08-01: The European Union's AI Act enters into force (https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai, read 2026-12-10).
- 2024-08-13: OpenAI publishes SWE-bench Verified, a coding test of 500 real software issues, on which GPT-4o scores 33.2% (https://openai.com/index/introducing-swe-bench-verified/, 2024-08-13).
- 2024-09-12: OpenAI releases o1-preview, the first of its reasoning models that think before answering (https://openai.com/index/introducing-openai-o1-preview/, 2024-09-12).
- 2024-10-22: Anthropic releases computer use, which lets Claude operate a computer through screenshots, with an upgraded Claude 3.5 Sonnet (https://www.anthropic.com/news/3-5-models-and-computer-use, 2024-10-22).
- 2024-11-25: Anthropic open-sources the Model Context Protocol (MCP), a standard for connecting AI assistants to tools and data (https://www.anthropic.com/news/model-context-protocol, 2024-11-25).

### 2025

- 2025-01-20: DeepSeek releases R1, an open-weight reasoning model under the MIT licence at $0.55 / $2.19 per million tokens (https://api-docs.deepseek.com/news/news250120, 2025-01-20).
- 2025-01-21: OpenAI, SoftBank, Oracle and MGX announce Stargate, a plan to invest $500 billion in US AI infrastructure over four years (https://openai.com/index/announcing-the-stargate-project/, 2025-01-21).
- 2025-01-23: OpenAI previews Operator, an agent that uses its own web browser to complete tasks (https://openai.com/index/introducing-operator/, 2025-01-23).
- 2025-01-23: President Trump signs an order revoking the Biden administration's Executive Order 14110 on AI and calling for an AI Action Plan (https://www.whitehouse.gov/presidential-actions/2025/01/removing-barriers-to-american-leadership-in-artificial-intelligence/, 2025-01-23).
- 2025-02-24: Anthropic releases Claude 3.7 Sonnet with extended thinking, and Claude Code as a limited research preview (https://www.anthropic.com/news/claude-3-7-sonnet, 2025-02-24).
- 2025-04-09: Google announces the Agent2Agent (A2A) protocol, which lets agents from different vendors talk to each other (https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/, 2025-04-09).
- 2025-05-16: OpenAI previews Codex, a cloud coding agent that works on many tasks in parallel (https://openai.com/index/introducing-codex/, 2025-05-16).
- 2025-05-22: Anthropic launches Claude Opus 4 and Claude Sonnet 4 and makes Claude Code generally available (https://www.anthropic.com/news/claude-4, 2025-05-22).
- 2025-07-23: The White House publishes "Winning the AI Race: America's AI Action Plan" with more than 90 federal actions (https://www.whitehouse.gov/articles/2025/07/white-house-unveils-americas-ai-action-plan/, 2025-07-23).
- 2025-08-02: The EU AI Act's rules for general-purpose AI models start to apply (https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai, read 2026-12-10).
- 2025-08-05: OpenAI releases the open-weight models gpt-oss-120b and gpt-oss-20b (https://help.openai.com/en/articles/9624314-model-release-notes, 2025-08-05).
- 2025-08-07: OpenAI launches GPT-5 at $1.25 / $10 per million tokens (https://openai.com/index/introducing-gpt-5-for-developers/, 2025-08-07).
- 2025-09-22: Nvidia and OpenAI announce a letter of intent for at least 10 gigawatts of Nvidia systems with up to $100 billion of Nvidia investment, which Nvidia's chief executive described in March 2026 as a $30 billion equity stake (https://nvidianews.nvidia.com/news/openai-and-nvidia-announce-strategic-partnership-to-deploy-10gw-of-nvidia-systems, 2025-09-22, and https://finviz.com/news/330373/jensen-huang-says-nvidias-30-billion-openai-investment-might-be-the-last-before-ipo, 2026-03-05).
- 2025-09-25: OpenAI publishes GDPval, a test of 1,320 real work tasks across 44 occupations (https://openai.com/index/gdpval/, 2025-09-25).
- 2025-09-29: California's governor signs SB 53, the Transparency in Frontier Artificial Intelligence Act, which makes large AI developers publish their safety frameworks (https://www.gov.ca.gov/2025/09/29/governor-newsom-signs-sb-53-advancing-californias-world-leading-artificial-intelligence-industry/, 2025-09-29).
- 2025-10-16: Anthropic launches Agent Skills, folders of instructions and scripts that Claude loads when a task needs them (https://platform.claude.com/docs/en/release-notes/overview, 2025-10-16).
- 2025-10-21: OpenAI launches ChatGPT Atlas, a web browser with an agent mode, which it has since deprecated (https://openai.com/index/introducing-chatgpt-atlas/, 2025-10-21).
- 2025-10-28: OpenAI restructures: Microsoft holds about 27% and OpenAI commits to buy $250 billion more of Azure services (https://blogs.microsoft.com/blog/2025/10/28/the-next-chapter-of-the-microsoft-openai-partnership/, 2025-10-28).
- 2025-11-18: Anthropic commits to buy $30 billion of Microsoft Azure compute, and Nvidia and Microsoft agree to invest up to $10 billion and $5 billion in Anthropic (https://www.anthropic.com/news/microsoft-nvidia-anthropic-announce-strategic-partnerships, 2025-11-18).
- 2025-11-18: Google launches Gemini 3 Pro and Google Antigravity, a platform where agents plan and carry out software tasks (https://blog.google/products/gemini/gemini-3/, 2025-11-18).
- 2025-11-24: Anthropic launches Claude Opus 4.5 at $5 / $25 per million tokens, a third of the $15 / $75 charged for Opus 4.1 (https://www.anthropic.com/news/claude-opus-4-5, 2025-11-24, and https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10).
- 2025-12-09: Anthropic, Block and OpenAI found the Agentic AI Foundation under the Linux Foundation and donate MCP, goose and AGENTS.md to it (https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation, 2025-12-09).
- 2025-12-11: President Trump signs Executive Order 14365, which sets up a task force to challenge state AI laws and calls for one federal framework (https://www.whitehouse.gov/presidential-actions/2025/12/eliminating-state-law-obstruction-of-national-artificial-intelligence-policy/, 2025-12-11).

### 2026

- 2026-02-03: The International AI Safety Report 2026, led by Yoshua Bengio with over 100 experts, is published (https://internationalaisafetyreport.org/, 2026-02-03).
- 2026-02-12: Anthropic raises $30 billion at a $380 billion valuation and says its run-rate revenue is $14 billion (https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation, 2026-02-12).
- 2026-02-23: OpenAI stops reporting SWE-bench Verified, saying its tests reject correct solutions and models have seen the problems in training (https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/, 2026-02-23).
- 2026-02-27: OpenAI raises $110 billion, including $50 billion from Amazon, and says ChatGPT has 900 million weekly users, as reported by TechCrunch (https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users, 2026-02-27).
- 2026-03-31: OpenAI closes a $122 billion funding round at an $852 billion valuation (https://openai.com/index/accelerating-the-next-phase-ai/, 2026-03-31).
- 2026-04-06: Anthropic signs with Google and Broadcom for multiple gigawatts of TPU chip capacity starting in 2027 (https://www.anthropic.com/news/google-broadcom-partnership-compute, 2026-04-06).
- 2026-04-07: Anthropic announces Claude Mythos Preview as an invitation-only model for defensive cybersecurity under Project Glasswing (https://platform.claude.com/docs/en/release-notes/overview, 2026-04-07).
- 2026-04-08: Meta announces Muse Spark, the first model from Meta Superintelligence Labs (https://ai.meta.com/blog/introducing-muse-spark-msl/, 2026-04-08).
- 2026-04-08: Anthropic launches Claude Managed Agents in beta, a hosted service that runs Claude as an agent in a secure sandbox (https://platform.claude.com/docs/en/release-notes/overview, 2026-04-08).
- 2026-04-20: Anthropic commits more than $100 billion over ten years to Amazon Web Services for up to 5 gigawatts of capacity (https://www.anthropic.com/news/anthropic-amazon-compute, 2026-04-20).
- 2026-04-23: OpenAI launches GPT-5.5 at $5 / $30 per million tokens (https://openai.com/index/introducing-gpt-5-5/, 2026-04-23).
- 2026-04-27: Microsoft's licence to OpenAI's models becomes non-exclusive and OpenAI may serve its products on any cloud (https://openai.com/index/next-phase-of-microsoft-partnership/, 2026-04-27).
- 2026-05-28: Anthropic raises $65 billion at a $965 billion valuation and says run-rate revenue passed $47 billion (https://www.anthropic.com/news/series-h, 2026-05-28).
- 2026-06-08: OpenAI files confidentially for an initial public offering, as reported by TechCrunch (https://techcrunch.com/2026/06/08/following-anthropic-openai-files-confidentially-for-ipo/, 2026-06-08).
- 2026-06-09: Anthropic launches Claude Fable 5, a new tier above Opus, and Claude Mythos 5 (https://platform.claude.com/docs/en/release-notes/overview, 2026-06-09).
- 2026-06-12: SpaceX, which merged with xAI earlier in 2026, goes public on Nasdaq at $135 a share, as reported by TechCrunch (https://techcrunch.com/2026/06/16/spacex-to-acquire-cursor-for-60b-in-stock-days-after-blockbuster-ipo/, 2026-06-16).
- 2026-06-16: SpaceX agrees to buy the coding tool Cursor for $60 billion in stock, as reported by TechCrunch (https://techcrunch.com/2026/06/16/spacex-to-acquire-cursor-for-60b-in-stock-days-after-blockbuster-ipo/, 2026-06-16).
- 2026-07-09: Meta launches Muse Spark 1.1 and opens the Meta Model API in public preview (https://ai.meta.com/blog/introducing-muse-spark-meta-model-api/, 2026-07-09).
- 2026-07-27: The EU's "AI Omnibus" enters into force and moves the AI Act's high-risk rules for uses such as hiring and education to December 2, 2027 (https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai, read 2026-12-10).
- 2026-08-02: The EU AI Act becomes generally applicable, with exceptions, including its transparency rules (https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai, read 2026-12-10).
- 2026-08-19: Anthropic releases a browser use tool and makes its computer use toolset generally available in the API (https://platform.claude.com/docs/en/release-notes/overview, 2026-08-19).
- 2026-09-03: OpenAI launches GPT-6 Astra at $10 / $50 per million tokens (https://developers.openai.com/api/docs/changelog, 2026-09-03, and https://developers.openai.com/api/docs/pricing, read 2026-12-10).
- 2026-09-22: Anthropic launches Claude Opus 5.5 at $4 / $20, and OpenAI releases GPT-6 Sol and GPT-6 Luna (https://platform.claude.com/docs/en/release-notes/overview, 2026-09-22, and https://developers.openai.com/api/docs/changelog, 2026-09-22).
- 2026-10-12: Meta releases Muse Wonder at $4 / $20 per million tokens, as reported by TechCrunch (https://techcrunch.com/2026/10/12/meta-releases-its-first-frontier-model-muse-wonder, 2026-10-12).
- 2026-10-26: Anthropic files its public IPO prospectus (S-1), and OpenAI releases GPT-6.1 Terra (https://www.kadoa.com/companies/ipos/anthropic, read 2026-12-10, and https://help.openai.com/en/articles/9624314-model-release-notes, 2026-10-26).
- 2026-11-09: Anthropic launches Claude Fable 5.2 at $8 / $40, cheaper than Fable 5.1 at $10 / $50 (https://www.anthropic.com/news/claude-fable-and-mythos-5-2, 2026-11-09, and https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10).
- 2026-11-10: Google makes Gemini 4 Carbon generally available, followed by Hydrogen on November 12 and Neon on November 18 (https://aistudio.google.com/docs/changelog, read 2026-12-10).
- 2026-11-12: Nvidia files that Jensen Huang has resigned as chief executive and that finance chief Colette Kress is interim chief executive (https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000082/nvidiaannouncesceotransiti.htm, 2026-11-12).
- 2026-11-16: Alibaba announces Qwen4-Max and keeps its weights closed, as reported by The Next Web (https://thenextweb.com/news/alibaba-launches-qwen4-max-flagship-ai-model-without-open-weights, 2026-11-16).
- 2026-11-17: OpenAI releases GPT-6.2 Astra and GPT-6.2 Sol (https://help.openai.com/en/articles/9624314-model-release-notes, 2026-11-17).
- 2026-11-17: Nvidia reports quarterly revenue of $115.8 billion, of which $107.6 billion is data center (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/, 2026-11-17).
- 2026-11-18: Anthropic prices its IPO at $83 a share, selling 980 million shares, and starts trading on Nasdaq as ANT on November 19 (https://www.anthropic.com/news/anthropic-prices-initial-public-offering, 2026-11-18).
- 2026-11-20: METR reports that the best models finish, half the time, tasks that take a skilled human about 40 hours, with very wide error bars (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20).
- 2026-12-04: ARC Prize 2026 ends with winning scores of 91.3% on ARC-AGI-2 and 72.6% on ARC-AGI-3 (https://arcprize.org/leaderboard, read 2026-12-10).

## 3. Measured capability trends

Reading note: every number below was read on the cited page or its data file on 2026-12-10. "Epoch hub data" means the CSV bundle that Epoch AI publishes for its benchmarking hub. Scores from different harnesses, effort settings or benchmark versions are not comparable with each other, so each series keeps to one source where possible.

### 3.1 METR task time horizon

What it is, in one line: the length of task (measured in how long a skilled human takes) that a model finishes with 50% success (or 80% success).

- METR's public time-horizons page says "This page is no longer actively updated" and was last updated September 8, 2026. (https://metr.org/time-horizons/, read 2026-12-10)
- The same page warns that "Measurements above 16 hrs are unreliable with our current task suite". (https://metr.org/time-horizons/, read 2026-12-10)
- METR moved from its first method (Time Horizon 1.0, March 2025) to Time Horizon 1.1 on January 29, 2026, with 228 tasks in place of 170. (https://metr.org/blog/2026-1-29-time-horizon-1-1/, 2026-01-29)
- METR's latest report is the "Q4 2026 capability update" of November 20, 2026, which adds a harder task set called TH2 (36 tasks in 12 families) on top of TH1.1 (222 tasks). (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)

Series A: Time Horizon 1.1 values from METR's data file (the first three rows are TH1.0 values that METR reuses, because it did not re-run pre-2023 models).

| Model | Release date | 50% horizon | 80% horizon |
|---|---|---|---|
| GPT-2 | 2019-02-14 | 0.05 min (about 3 seconds) | 0.01 min |
| GPT-3 (davinci-002) | 2020-05-28 | 0.14 min (about 9 seconds) | 0.06 min |
| GPT-3.5 Turbo Instruct | 2022-03-15 | 0.60 min (about 36 seconds) | 0.26 min |
| GPT-4 | 2023-03-14 | 4.0 min | 0.9 min |
| GPT-4o | 2024-05-13 | 7.0 min | 1.3 min |
| Claude 3.5 Sonnet (June 2024) | 2024-06-20 | 11.4 min | 1.7 min |
| o1-preview | 2024-09-12 | 20.3 min | 4.4 min |
| o1 | 2024-12-05 | 38.8 min | 7.1 min |
| Claude 3.7 Sonnet | 2025-02-24 | 60.4 min (1.0 h) | 12.1 min |
| o3 | 2025-04-16 | 119.7 min (2.0 h) | 30.0 min |
| GPT-5 | 2025-08-07 | 203.0 min (3.4 h) | 38.3 min |
| Gemini 3 Pro | 2025-11-18 | 224.3 min (3.7 h) | 54.1 min |
| Claude Opus 4.5 | 2025-11-24 | 293.0 min (4.9 h) | 49.4 min |
| GPT-5.2 | 2025-12-11 | 352.2 min (5.9 h) | 66.0 min |
| Claude Opus 4.6 | 2026-02-05 | 718.8 min (12.0 h) | 69.9 min |
| Gemini 3.1 Pro | 2026-02-19 | 384.1 min (6.4 h) | 89.8 min |
| GPT-5.4 | 2026-03-05 | 341.7 min (5.7 h) | 53.9 min |
| Claude Mythos Preview (early) | 2026-04-07 | 1,044.8 min (17.4 h) | 185.9 min (3.1 h) |

- Source for Series A: METR's TH1.1 results file linked from the time-horizons page. (https://metr.org/assets/benchmark_results_1_1.yaml, read 2026-12-10)
- The error bars are wide: for Claude Opus 4.6 the 95% interval on the 50% horizon runs from 317 to 3,634 minutes. (https://metr.org/assets/benchmark_results_1_1.yaml, read 2026-12-10)
- The Claude Mythos Preview value (17.4 hours) sits above the 16 hour line that METR calls unreliable. (https://metr.org/time-horizons/, read 2026-12-10)

Series B: 50% horizons on the pooled TH1.1 plus TH2 task set, from the November 2026 report (Figure 10 data). These are lower than Series A for the same model because TH2 is harder.

| Model | Release date | 50% horizon (pooled TH1.1 + TH2) |
|---|---|---|
| GPT-4o | 2024-05-13 | 7.1 min |
| o1 | 2024-12-05 | 35.3 min |
| GPT-5 | 2025-08-07 | 180.6 min (3.0 h) |
| Claude Opus 4.5 | 2025-11-24 | 275.4 min (4.6 h) |
| Claude Opus 4.6 | 2026-02-05 | 384.0 min (6.4 h) |
| GPT-5.4 | 2026-03-05 | 356.7 min (5.9 h) |
| Claude Opus 4.7 | 2026-04-16 | 503.0 min (8.4 h) |
| GPT-5.5 | 2026-04-23 | 664.3 min (11.1 h) |
| Claude Opus 4.8 | 2026-05-28 | 710.6 min (11.8 h) |
| Claude Fable 5 | 2026-06-09 | 934.7 min (15.6 h) |
| GPT-5.6 Sol | 2026-07-09 | 716.6 min (11.9 h) |
| Claude Opus 5 | 2026-07-24 | 1,194.8 min (19.9 h) |
| Claude Fable 5.1 | 2026-09-01 | 1,812.9 min (30.2 h) |
| GPT-6 Astra | 2026-09-03 | 2,416.3 min (40.3 h) |
| Claude Opus 5.5 | 2026-09-22 | 2,337.4 min (39.0 h) |

- Source for Series B: the data file behind Figure 10 of METR's Q4 2026 update. (https://metr.org/assets/images/q4-2026-capability-update/cad6b5d98261f80c.json, 2026-11-20)
- METR's own table gives GPT-6 Astra 40 hours (95% interval 13 to 2,645 hours) and Opus 5.5 39 hours (95% interval 12 to 1,253 hours), so the top values are very uncertain. (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)
- On the "verifiable" part of TH2 alone, METR says current public frontier models reach "up to 27 hours". (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)
- METR publishes 80% horizons in the new report only per task set: on TH2 (verifiable) the 80% horizon is 326 minutes (5.4 h) for GPT-6 Astra, 189 minutes for Fable 5.1 and 183 minutes for Opus 5.5. (https://metr.org/assets/images/q4-2026-capability-update/1dfa453dcd603b2d.json, 2026-11-20)
- On TH1.1 alone the 80% horizon is 1,320 minutes (22.0 h) for Claude Opus 5 and 1,298 minutes (21.6 h) for GPT-6 Astra, both close to the 30 hour length of the longest TH1.1 task, so they are weakly constrained. (https://metr.org/assets/images/q4-2026-capability-update/1dfa453dcd603b2d.json, 2026-11-20)

Doubling time, as METR states it:

- The original March 2025 dataset showed the frontier horizon doubling about every 7 months (196 days) over 2019 to 2025. (https://metr.org/blog/2026-1-29-time-horizon-1-1/, 2026-01-29)
- Under TH1.1 the doubling time since 2023 is 131 days, and since 2024 it is 89 days. (https://metr.org/blog/2026-1-29-time-horizon-1-1/, 2026-01-29)
- METR's current statement (November 2026): across TH1.1 and TH2, "time horizons are doubling roughly every 3.61 months (95% CI 2.08-4.94), or 110 days". (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)
- METR says this is "similar to the previous TH1.1 doubling trend of 105 days". (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)
- On TH2 (verifiable) alone METR measures a faster doubling time of 1.65 months (95% interval 0.79 to 3.99) and says it is not sure of the cause. (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)
- METR says naive extrapolation puts the 50% horizon at 200 hours (its longest task threshold) in July 2027. (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)
- METR now estimates human time for the new tasks rather than measuring it: "Human baselines are directly used for only 9% of our estimates". (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)
- METR finds models do worse on tasks that need judgment without clear feedback, and says "AI agents appear to have worse judgment than human experts" on those tasks. (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)
- On the three tasks METR formally baselined with people, "the best model outperformed every human baseliner". (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)

### 3.2 SWE-bench Verified (and what replaced it)

Lab-reported and launch-post scores, in date order. Harnesses differ, so treat this as the "headline number over time" series.

| Date | Model | Score | Who reported it |
|---|---|---|---|
| 2024-08-13 | GPT-4o | 33.2% | OpenAI, benchmark launch post |
| 2024-10-22 | Claude 3.5 Sonnet (upgraded) | 49.0% | Anthropic |
| 2025-02-24 | Claude 3.7 Sonnet | 63.7% (70.3% with a custom scaffold), both on a 489-task subset | Anthropic |
| 2025-05-22 | Claude Sonnet 4 | 72.7% (Opus 4: 72.5%) | Anthropic |
| 2025-08-07 | GPT-5 | 74.9% | OpenAI |
| 2025-09-29 | Claude Sonnet 4.5 | 77.2% | Anthropic |
| 2026-02-05 | Claude Opus 4.6 | 80.8% | Anthropic (Glasswing table) |
| 2026-04-07 | Claude Mythos Preview | 93.9% | Anthropic |
| 2026-09-01 | Claude Opus 5 | 97.0% | Vals AI, independent run (mini-SWE-agent harness) |

- GPT-4o scored 33.2% when OpenAI launched the 500-task SWE-bench Verified on August 13, 2024. (https://openai.com/index/introducing-swe-bench-verified/, 2024-08-13)
- The upgraded Claude 3.5 Sonnet went "from 33.4% to 49.0%". (https://www.anthropic.com/news/3-5-models-and-computer-use, 2024-10-22)
- Claude 3.7 Sonnet scored 63.7% without a scaffold and 70.3% with a high-compute scaffold on a 489-task subset. (https://www.anthropic.com/news/claude-3-7-sonnet, 2025-02-24)
- Claude Sonnet 4 scored 72.7% and Claude Opus 4 scored 72.5%. (https://www.anthropic.com/news/claude-4, 2025-05-22)
- GPT-5 scored 74.9%. (https://openai.com/index/introducing-gpt-5/, 2025-08-07)
- Claude Sonnet 4.5 scored 77.2%, averaged over 10 trials. (https://www.anthropic.com/news/claude-sonnet-4-5, 2025-09-29)
- OpenAI wrote in February 2026 that state-of-the-art scores had risen "from 74.9% to 80.9%" over the previous six months. (https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/, 2026-02-23)
- Claude Mythos Preview scored 93.9% against 80.8% for Claude Opus 4.6, and Anthropic notes its memorization screens flag a subset of the problems. (https://www.anthropic.com/glasswing, 2026-04-07)
- Vals AI's last snapshot (September 1, 2026) lists Claude Opus 5 at 97.00%, DeepSeek V4 Pro 0813 at 96.40%, GPT-5.6 Sol at 96.20% and Claude Fable 5 at 95.00%. (https://www.vals.ai/benchmarks/swebench, read 2026-12-10)

Is it saturated or retired? Yes, in practice.

- OpenAI stopped reporting SWE-bench Verified on February 23, 2026, saying tests reject correct solutions and models have seen the problems in training. (https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/, 2026-02-23)
- In OpenAI's audit of 138 hard problems, 59.4% had material flaws in the tests or the problem description. (https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/, 2026-02-23)
- Vals AI archived its board with the note: "Since performance on this benchmark has saturated, we no longer run this benchmark on new model releases." (https://www.vals.ai/benchmarks/swebench, read 2026-12-10)
- Epoch AI labels the benchmark "Flawed" and estimates an error rate of 5 to 10% in the tasks. (https://epoch.ai/benchmarks/swe-bench-verified, read 2026-12-10)
- In Epoch's own runs the best score is Claude Opus 4.7 at 83.5% (released 2026-04-16), up from GPT-4o at 31.0% (2024-11 version) and Claude 3.7 Sonnet at 61.0%. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- The official swebench.com Verified board has no entries dated after 2026-02-26, and its top entries are 79.2% (Claude Opus 4.5 with third-party agents, December 2025). (https://www.swebench.com/, read 2026-12-10)
- Anthropic's Claude Fable 5.2 launch post (November 9, 2026) does not report SWE-bench Verified at all. (https://www.anthropic.com/claude-fable-and-mythos-5-2, 2026-11-09)
- The Stanford AI Index 2026 summary says SWE-bench Verified "performance rose from 60% to near 100% in a single year". (https://hai.stanford.edu/ai-index/2026-ai-index-report, read 2026-12-10)

SWE-bench Pro (the first proposed replacement, now also in doubt):

- OpenAI recommended SWE-bench Pro in February 2026, then wrote on July 8, 2026 "we retract our earlier recommendation to adopt SWE-Bench Pro" after estimating that about 30% of its tasks are broken. (https://www.openai.com/index/separating-signal-from-noise-coding-evaluations, 2026-07-08)
- Lab-reported SWE-bench Pro scores: Claude Mythos Preview 77.8% and Claude Opus 4.6 53.4% (April 7, 2026). (https://www.anthropic.com/glasswing, 2026-04-07)
- Lab-reported SWE-bench Pro (Public) scores from OpenAI: Claude Opus 4.7 64.3%, GPT-5.5 58.6%, GPT-5.4 57.7%, Gemini 3.1 Pro 54.2%. (https://openai.com/index/introducing-gpt-5-5/, 2026-04-23)
- Scale AI's own SWE-bench Pro public board lists Muse Spark 1.1 at 61.50, GPT-5.4 (xHigh) at 59.10 and Claude Opus 4.6 (thinking) at 51.90, with no newer models and no dates shown. (https://labs.scale.com/leaderboard/swe_bench_pro_public, read 2026-12-10)

Coding benchmarks the labs cite now instead:

- FrontierCode 2.0: Claude Fable 5.2 49.1%, Claude Opus 5.5 45.5%, GPT-6 Astra 42.8%, Gemini 4 Carbon 41.1%. (https://www.anthropic.com/claude-fable-and-mythos-5-2, 2026-11-09)
- FrontierSWE v2: Claude Fable 5.2 69.9%, GPT-6 Astra 65.5%, Claude Opus 5.5 62.3%, Gemini 4 Carbon 61.2%. (https://www.anthropic.com/claude-fable-and-mythos-5-2, 2026-11-09)
- DeepSWE v1.1: GPT-6 Astra 74.1%, Gemini 3.8 Flash 73.8%, Claude Opus 5 73.7%. (https://openai.com/index/gpt-6-astra/, read 2026-12-10)

### 3.3 ARC-AGI-1, ARC-AGI-2, ARC-AGI-3

ARC-AGI-2 top score over time (ARC Prize results as collected by Epoch):

| Release date | Model | ARC-AGI-2 score |
|---|---|---|
| 2025-04-16 | o3 (High) | 6.5% |
| 2025-05-22 | Claude Opus 4 (Thinking 16K) | 8.6% |
| 2025-07-09 | Grok 4 (Thinking) | 16.0% |
| 2025-11-18 | Gemini 3 Pro | 31.1% |
| 2025-11-24 | Claude Opus 4.5 (Thinking, 64K) | 37.6% |
| 2025-12-11 | GPT-5.2 Pro (High) | 54.2% |
| 2026-02-05 | Claude Opus 4.6 | 69.2% |
| 2026-02-12 | Gemini 3 Deep Think | 84.6% |
| 2026-06-09 | Claude Fable 5 (Max) | 89.2% |
| 2026-07-09 | GPT-5.6 Sol (Max) | 92.5% |
| 2026-09-03 | GPT-6 Astra (Max) | 95.0% |
| 2026-11-17 | GPT-6.2 Astra | 95.8% |

- Source for the ARC-AGI-2 table: Epoch hub data, which records ARC Prize results. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- ARC-AGI-1 top score over time: o1-preview 18% (2024-09), o3 (High) 60.8% (2025-04), Claude Opus 4.5 80% (2025-11), GPT-5.2 Pro 90.5% (2025-12), Gemini 3.1 Pro 98% (2026-02), Claude Fable 5 98.5% (2026-06). (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- ARC-AGI-1 is saturated: GPT-6.2 Astra, Gemini 4 Neon, Gemini 4 Hydrogen, Gemini 4 Carbon and Claude Fable 5.2 are all tied at 98.5% on the verified board. (https://arcprize.org/leaderboard, read 2026-12-10)
- ARC-AGI-2 verified board today: GPT-6.2 Astra 95.8% (2026-11-17), GPT-6 Astra 95.0%, Gemini 4 Carbon 94.2%, GPT-6.1 Sol 94.2%, Gemini 4 Neon 93.8%, Claude Fable 5.2 93.8%. (https://arcprize.org/leaderboard, read 2026-12-10)
- ARC-AGI-3 (interactive games) on the Standard harness: Claude Fable 5.2 81.2% (2026-11-09), GPT-6.2 Astra 70.3% (2026-11-17), Gemini 4 Carbon 65.1% (2026-11-10), GPT-6 Astra 62.7% (2026-09-02). (https://arcprize.org/leaderboard, read 2026-12-10)
- ARC-AGI-3 on the "Provider adapter" harness is near the ceiling: GPT-6.2 Astra 100.0%, GPT-6 Astra 99.9%, Gemini 4 Carbon 99.1%, Claude Fable 5.2 97.7%. (https://arcprize.org/leaderboard, read 2026-12-10)
- ARC Prize explains that the Standard harness "carries forward model-selected notes" while the Provider Adapter harness "preserves reasoning state and compacts longer conversations so the model can reuse prior work". (https://arcprize.org/leaderboard, read 2026-12-10)
- ARC-AGI-3 moved fast within 2026: OpenAI's September table shows GPT-5.6 Sol at 7.8% and Claude Opus 5 at 30.2% against GPT-6 Astra at 99.9% (adapter harness). (https://openai.com/index/gpt-6-astra/, read 2026-12-10)
- ARC Prize 2026 has finished: the Kaggle winners scored 91.3% on ARC-AGI-2 and 72.6% on ARC-AGI-3 (Tufa Labs, about $12 total compute), dated 2026-12-04. (https://arcprize.org/leaderboard, read 2026-12-10)

### 3.4 GDPval (OpenAI)

What it is: 1,320 real work tasks across 44 occupations, graded blind by professionals against a human expert's deliverable; the score is how often the model's output wins or ties.

| Model | Release date | Win or tie rate vs professionals | Source |
|---|---|---|---|
| GPT-4o | 2024-11-20 version | 12.3% | Epoch hub data |
| o3 | 2025-04-16 | 34.1% | Epoch hub data |
| GPT-5 | 2025-08-07 | 38.0% | Epoch hub data |
| Claude Opus 4.1 | 2025-08-05 | 47.6% | Epoch hub data |
| Gemini 3 Pro | 2025-11-18 | 53.5% | Epoch hub data |
| Claude Opus 4.5 | 2025-11-24 | 59.6% | Epoch hub data |
| GPT-5.2 | 2025-12-11 | 70.9% | Epoch hub data |
| GPT-5.4 | 2026-03-05 | 83.0% | OpenAI |
| GPT-5.5 | 2026-04-23 | 84.9% | OpenAI |

- GDPval was published on September 25, 2025 and covers 44 occupations across 9 industries with 1,320 tasks. (https://openai.com/index/gdpval/, 2025-09-25)
- Rows up to GPT-5.2 come from Epoch's hub data for GDPval. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- OpenAI reported GDPval wins or ties of 84.9% for GPT-5.5, 83.0% for GPT-5.4, 80.3% for Claude Opus 4.7 and 67.3% for Gemini 3.1 Pro. (https://openai.com/index/introducing-gpt-5-5/, 2026-04-23)
- For GPT-6.2, OpenAI switched to an internal "GDPval v2" and gave only relative gains: Astra is up 6.2 points on GPT-6 Astra, Sol is up 5.3 points on GPT-6.1 Sol. (https://openai.com/index/introducing-gpt-6-2-astra-sol, 2026-11-17)

### 3.5 FrontierMath (Epoch AI)

Tiers 1 to 3 (v2 problem set), top score over time in Epoch's own runs:

| Release date | Model | Tiers 1 to 3 (v2) |
|---|---|---|
| 2024-04-09 | GPT-4 Turbo | 0.7% |
| 2024-12-17 | o1 (high) | 14.7% |
| 2025-04-16 | o4-mini (high) | 36.1% |
| 2025-08-07 | GPT-5 (high) | 55.4% |
| 2025-12-11 | GPT-5.2 Pro (xhigh) | 74% |
| 2026-03-05 | GPT-5.4 Pro (xhigh) | 82.5% |
| 2026-04-23 | GPT-5.5 Pro (xhigh) | 87.7% |
| 2026-09-03 | GPT-6 Astra (max) | 93.7% |
| 2026-11-09 | Claude Fable 5.2 (max) | 95.1% |

Tier 4 (research-level problems, v2 set), top score over time:

| Release date | Model | Tier 4 (v2) |
|---|---|---|
| 2025-04-16 | o4-mini (high) | 4.9% |
| 2025-08-07 | GPT-5 (high) | 22.0% |
| 2025-12-11 | GPT-5.2 Pro (xhigh) | 46% |
| 2026-03-05 | GPT-5.4 Pro (xhigh) | 58.5% |
| 2026-04-23 | GPT-5.5 Pro (xhigh) | 78.0% |
| 2026-06-09 | Claude Fable 5 (max) | 90.2% |
| 2026-09-03 | GPT-6 Astra | 97.6% |
| 2026-09-29 | GPT-6.1 Sol (max) | 100% |

- Source for both FrontierMath tables: Epoch hub data. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- Tier 4 is now at the ceiling: GPT-6.1 Sol, GPT-6.2 Astra and Claude Fable 5.2 all score 100% in Epoch's data. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- Epoch updated the dataset on 2026-06-12 to 338 problems (295 in Tiers 1 to 3 and 43 in Tier 4), so v2 scores are not comparable with older reports. (https://epoch.ai/benchmarks/frontiermath, read 2026-12-10)
- Example of the version gap: OpenAI reported GPT-5.5 Pro at 52.4% (Tiers 1 to 3) and 39.6% (Tier 4) on the older set in April 2026. (https://openai.com/index/introducing-gpt-5-5/, 2026-04-23)
- Epoch notes that FrontierMath was funded by OpenAI, which has exclusive access to a subset of the problems. (https://epoch.ai/benchmarks/frontiermath, read 2026-12-10)

### 3.6 OSWorld, OSWorld-Verified, OSWorld 2.0

| Date | Model | Score | Benchmark version | Source |
|---|---|---|---|---|
| 2024-10-22 | Claude 3.5 Sonnet (upgraded) | 14.9% | OSWorld (screenshot only) | Anthropic |
| 2025-02-24 | Claude 3.7 Sonnet | 35.8% | OSWorld | Epoch hub data (OSWorld site) |
| 2025-05-22 | Claude Sonnet 4 | 43.9% | OSWorld | Epoch hub data (OSWorld site) |
| 2025-09-29 | Claude Sonnet 4.5 | 61.4% | OSWorld | Anthropic |
| 2025-11-24 | Claude Opus 4.5 | 66.3% | OSWorld (as listed by Epoch) | Epoch hub data (Anthropic) |
| 2026-02-17 | Claude Sonnet 4.6 | 72.1% | OSWorld (as listed by Epoch) | Epoch hub data (OSWorld site) |
| 2026-04-07 | Claude Mythos Preview | 79.6% | OSWorld-Verified | Anthropic |
| 2026-04-23 | GPT-5.5 | 78.7% | OSWorld-Verified | OpenAI |

- Humans complete 72.36% of the original OSWorld tasks, so models passed the human baseline in early 2026. (https://osworld-v1.xlang.ai/, read 2026-12-10)
- The OSWorld-Verified site now says "OSWorld 2.0 is now available! Please visit OSWorld 2.0 for the latest version." (https://osworld-v1.xlang.ai/, read 2026-12-10)
- Claude 3.5 Sonnet scored 14.9% in October 2024. (https://www.anthropic.com/news/3-5-models-and-computer-use, 2024-10-22)
- Claude Sonnet 4.5 "now leads at 61.4%". (https://www.anthropic.com/news/claude-sonnet-4-5, 2025-09-29)
- Claude Mythos Preview scored 79.6% and Claude Opus 4.6 scored 72.7% on OSWorld-Verified. (https://www.anthropic.com/glasswing, 2026-04-07)
- GPT-5.5 scored 78.7% and Claude Opus 4.7 scored 78.0% on OSWorld-Verified. (https://openai.com/index/introducing-gpt-5-5/, 2026-04-23)
- The 2025-02, 2025-05, 2025-11 and 2026-02 rows come from Epoch's OSWorld file. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- OSWorld 2.0 has 108 long tasks with a median human time of about 1.6 hours each. (https://osworld-v2.xlang.ai/, read 2026-12-10)
- On OSWorld 2.0 strict (binary) scoring, the best results Epoch records are Claude Opus 5 at 31.4%, GPT-5.6 Sol at 27.3% and Claude Opus 4.8 at 20.6%. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- On OSWorld 2.0 partial-credit scoring (offline set), OpenAI reported GPT-6 Astra 72.6%, Claude Opus 5 70.2% and GPT-5.6 Sol 65.7%. (https://openai.com/index/gpt-6-astra/, read 2026-12-10)
- On OSWorld 2.1 partial-credit scoring (offline set), Anthropic reported Claude Fable 5.2 89.3%, Claude Opus 5.5 87.2%, Gemini 4 Carbon 81.5% and GPT-6 Astra 79.5%. (https://www.anthropic.com/claude-fable-and-mythos-5-2, 2026-11-09)

### 3.7 Humanity's Last Exam (HLE)

Without tools, top score over time (as collected by Epoch):

| Release date | Model | HLE accuracy, no tools |
|---|---|---|
| 2024-12-17 | o1 | 8.0% |
| 2025-03-25 | Gemini 2.5 Pro Experimental | 18.2% |
| 2025-04-16 | o3 (high) | 20.3% |
| 2025-08-07 | GPT-5 | 25.3% |
| 2025-10-07 | GPT-5 Pro | 31.6% |
| 2025-11-18 | Gemini 3 Pro | 37.5% |
| 2026-02-19 | Gemini 3.1 Pro | 46.4% |
| 2026-09-03 | GPT-6 Astra | 54.8% |

- Source for the HLE table: Epoch hub data. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- Anthropic reported Claude Mythos Preview at 56.8% without tools and 64.7% with tools in April 2026. (https://www.anthropic.com/glasswing, 2026-04-07)
- With tools (web search and code), Anthropic reported Claude Fable 5.2 at 74.2%, Claude Opus 5.5 at 67.7%, Claude Fable 5.1 at 65.6% and GPT-6 Astra at 57.2%. (https://www.anthropic.com/claude-fable-and-mythos-5-2, 2026-11-09)
- The Stanford AI Index 2026 says frontier models gained 30 percentage points in one year on Humanity's Last Exam. (https://hai.stanford.edu/ai-index/2026-ai-index-report/technical-performance, read 2026-12-10)
- Anthropic cautions that Mythos Preview "still performs well on HLE at low effort, which could indicate some level of memorization". (https://www.anthropic.com/glasswing, 2026-04-07)

### 3.8 GPQA Diamond

Top score over time in Epoch's own runs (random guessing is 25%):

| Release date | Model | GPQA Diamond |
|---|---|---|
| 2023-03-14 | GPT-4 | 35.7% |
| 2024-02-29 | Claude 3 Opus | 47.2% |
| 2024-06-20 | Claude 3.5 Sonnet | 54.0% |
| 2024-12-17 | o1 (high) | 76.8% |
| 2025-03-25 | Gemini 2.5 Pro Experimental | 83.8% |
| 2025-07-09 | Grok 4 | 87% |
| 2025-11-18 | Gemini 3 Pro | 92.6% |
| 2026-02-19 | Gemini 3.1 Pro | 94.4% |
| 2026-09-03 | GPT-6 Astra (max) | 95.8% |
| 2026-11-17 | GPT-6.2 Astra (max) | 96.8% |

- Source for the GPQA table: Epoch hub data. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- GPQA Diamond is saturated: Epoch's metadata sets its practical score ceiling at 0.97, and seven models now score between 96.0% and 96.8%. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)

### 3.9 Terminal-Bench

Terminal-Bench 2.0 top score over time (tbench.ai results as collected by Epoch):

| Date | Model (agent) | Terminal-Bench 2.0 |
|---|---|---|
| 2025-08-07 | GPT-5 (Codex CLI) | 49.6% |
| 2025-11-18 | Gemini 3 Pro (Ante) | 69.4% |
| 2026-02-05 | Claude Opus 4.6 (ForgeCode) | 79.8% |
| 2026-03-05 | GPT-5.4 (ForgeCode) | 81.8% |
| 2026-04-23 | GPT-5.5 (NexAU-AHE) | 84.7% |

- Source for the Terminal-Bench 2.0 table: Epoch hub data, citing the tbench.ai 2.0 leaderboard. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- For scale, Claude Opus 4 scored 43.2% on the first Terminal-bench in May 2025. (https://www.anthropic.com/news/claude-4, 2025-05-22)
- Claude Mythos Preview scored 82.0% on Terminal-Bench 2.0, and 92.1% with longer timeouts, so the 2.0 version was close to used up by April 2026. (https://www.anthropic.com/glasswing, 2026-04-07)
- The live leaderboard now shows Terminal-Bench 4.1, where the top entries are GitHub Copilot with Copilot Fusion (max) at 71.2%, Claude Code with Opus 5.5 (max) at 65.8%, Claude Code with Fable 5.2 (max) at 65.8%, and Codex with GPT-6.2 Astra (max) at 62.1%. (https://www.tbench.ai/leaderboard, read 2026-12-10)
- On Terminal-Bench 4.0 in September 2026, OpenAI reported GPT-6 Astra 57.9%, Claude Fable 5.1 55.8%, Claude Opus 5 52.6% and GPT-5.6 Sol 37.3%. (https://openai.com/index/gpt-6-astra/, read 2026-12-10)

### 3.10 Vending-Bench 2 (Andon Labs)

What it is: the model runs a simulated vending machine business for a long stretch, starting with $500; the score is the final money balance.

| Release date | Model | Final balance |
|---|---|---|
| 2025-06-17 | Gemini 2.5 Pro | $574 |
| 2025-09-29 | Claude Sonnet 4.5 | $3,839 |
| 2025-11-18 | Gemini 3 Pro | $5,478 |
| 2026-02-05 | Claude Opus 4.6 | $8,018 |
| 2026-04-16 | Claude Opus 4.7 | $10,937 |
| 2026-07-24 | Claude Opus 5 | $11,182 |
| 2026-09-03 | GPT-6 Astra | $15,515 |
| 2026-11-10 | Gemini 4 Carbon | $16,484 |
| 2026-11-18 | Gemini 4 Neon | $16,843 |

- Source for the series (top score over time by model release date): Epoch hub data for Vending-Bench 2. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- Andon Labs' own board confirms the current top three: Gemini 4 Neon $16,843.41, Gemini 4 Carbon $16,484.21, GPT-6 Astra $15,514.70, from a $500 start. (https://andonlabs.com/evals/vending-bench-2, read 2026-12-10)

### 3.11 Epoch Capabilities Index (ECI)

What it is: one number that combines many benchmarks, so it keeps moving after single tests saturate. Top score over time:

| Release date | Model | ECI |
|---|---|---|
| 2023-03-14 | GPT-4 | 121.6 |
| 2024-05-13 | GPT-4o | 128.1 |
| 2024-06-20 | Claude 3.5 Sonnet | 130.0 |
| 2024-12-17 | o1 | 141.2 |
| 2025-04-16 | o3 | 147.0 |
| 2025-08-07 | GPT-5 | 150.0 |
| 2025-11-18 | Gemini 3 Pro | 153.0 |
| 2025-12-11 | GPT-5.2 Pro | 157.3 |
| 2026-03-05 | GPT-5.4 Pro | 160.2 |
| 2026-04-23 | GPT-5.5 Pro | 162.7 |
| 2026-06-09 | Claude Fable 5 | 163.9 |
| 2026-09-03 | GPT-6 Astra | 168.9 |
| 2026-11-09 | Claude Fable 5.2 | 172.9 |

- Source for the ECI table: Epoch's ECI scores file. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- Epoch's hub says Claude Fable 5.2 "set a new record on the Epoch Capabilities Index" at 173 on November 9, 2026, based on pre-launch testing that may change. (https://epoch.ai/benchmarks, read 2026-12-10)
- The current top five are Claude Fable 5.2 (172.9), Gemini 4 Neon (171.6), GPT-6.2 Astra (171.4), Gemini 4 Carbon (168.9) and GPT-6 Astra (168.9), and their confidence intervals overlap. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- Cheap models now beat old flagships on ECI: Claude Haiku 5.5 scores 160.1 and GPT-6 Luna scores 156.4, against 150.0 for GPT-5 (August 2025) and 121.6 for GPT-4 (March 2023). (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)

### 3.12 Artificial Analysis Intelligence Index

- The index is at version 5.0.2 and "incorporates 9 evaluations". (https://artificialanalysis.ai/, read 2026-12-10)
- Current top scores: Claude Fable 5.2 (Max) 65, GPT-6.2 Astra (Max) 62, Gemini 4 Neon (Xhigh) 62, Gemini 4 Carbon (High) 60, Claude Opus 5.5 (Max) 59, GPT-6.2 Sol (Max) 57. (https://artificialanalysis.ai/leaderboards/models, read 2026-12-10)
- Cost to run each index task varies a lot at similar scores: $26.54 for Claude Fable 5.2 Max, $4.00 for GPT-6.2 Astra Max, $6.44 for Gemini 4 Neon and $1.01 for GPT-6.2 Sol Max. (https://artificialanalysis.ai/leaderboards/models, read 2026-12-10)
- Artificial Analysis says GPT-6.2 Sol (57) is on par with GPT-6 Astra at about 15% of the cost per task. (https://artificialanalysis.ai/articles/openai-has-the-2-model-in-the-intelligence-index-with-the-release-of-gpt-6-2-astra-and-gpt-6-2-sol, 2026-11-17)
- Index versions are not comparable: on the older v4.1.1, OpenAI listed Claude Fable 5.1 at 65.7 and GPT-6 Astra at 61.2. (https://openai.com/index/gpt-6-astra/, read 2026-12-10)

### 3.13 LMArena (now at arena.ai)

- lmarena.ai now redirects to arena.ai. (https://lmarena.ai/leaderboard, read 2026-12-10)
- Text leaderboard (human preference votes), updated November 22, 2026: Gemini 4 Carbon (High) 1,527, Gemini 4 Argon (High) 1,520, Gemini 4 Neon (xHigh) 1,512, Muse Wonder (Max) 1,512, Claude Opus 5.5 (High) 1,507. (https://arena.ai/leaderboard/text, read 2026-12-10)
- The top eight text models sit within 25 points of each other (1,527 down to 1,502 for Claude Fable 5.2), so chat preference no longer separates the leaders. (https://arena.ai/leaderboard/text, read 2026-12-10)
- Arena's newer Agent Arena Index ranks Claude Fable 5.2 (Max) first at 1,432, then Claude Opus 5.5 (Max) at 1,358 and Gemini 4 Carbon (High) at 1,311. (https://arena.ai/leaderboard, read 2026-12-10)
- The Stanford AI Index 2026 notes that in March 2026 four companies were "clustered within 25 Elo points": Anthropic 1,503, xAI 1,495, Google 1,494, OpenAI 1,481. (https://hai.stanford.edu/ai-index/2026-ai-index-report/technical-performance, read 2026-12-10)

### 3.14 Price per million tokens for a fixed level of quality

Published analyses:

- Epoch AI found that the price to reach a fixed benchmark score fell "between 9x per year and 900x per year, with a median of 50x per year". (https://epoch.ai/data-insights/llm-inference-price-trends, 2025-03-12)
- Epoch's worked example: "the price to achieve GPT-4's performance on a set of PhD-level science questions fell by 40x per year". (https://epoch.ai/data-insights/llm-inference-price-trends, 2025-03-12)
- Epoch adds that when it used only data from January 2024 onward, "the median rate increased from 50x per year to 200x per year", and it warns the fastest drops may not last. (https://epoch.ai/data-insights/llm-inference-price-trends, 2025-03-12)
- Epoch's analysis excludes reasoning models from per-token comparisons because they generate many more tokens per answer. (https://epoch.ai/data-insights/llm-inference-price-trends, 2025-03-12)
- a16z ("LLMflation") wrote: "For an LLM of equivalent performance, the cost is decreasing by 10x every year." (https://a16z.com/llmflation-llm-inference-cost/, 2024-11-12)
- a16z's example: GPT-3 quality cost $60 per million tokens in November 2021 and $0.06 per million tokens three years later (Llama 3.2 3B), a 1,000 times drop. (https://a16z.com/llmflation-llm-inference-cost/, 2024-11-12)
- a16z's second example: GPT-4 quality (MMLU 83 or above) fell in price by about 62 times between March 2023 and November 2024. (https://a16z.com/llmflation-llm-inference-cost/, 2024-11-12)
- The Stanford AI Index 2025 found "the inference cost for a system performing at the level of GPT-3.5 dropped over 280-fold" between November 2022 and October 2024. (https://hai.stanford.edu/ai-index/2025-ai-index-report, read 2026-12-10)
- OpenAI said in July 2024 that "the cost per token of GPT-4o mini has dropped by 99% since text-davinci-003, a less capable model introduced in 2022". (https://openai.com/index/gpt-4o-mini-advancing-cost-efficient-intelligence/, 2024-07-18)

List prices over time (US dollars per million tokens, input / output):

| Date | Model | Input | Output | Note |
|---|---|---|---|---|
| 2023-03 | GPT-4 (8K) | $30 | $60 | Implied by the DevDay post: Turbo input is "3x cheaper", output "2x cheaper" |
| 2023-11-06 | GPT-4 Turbo | $10 | $30 | |
| 2023-11-06 | GPT-3.5 Turbo | $1 | $2 | |
| 2024-03-04 | Claude 3 Opus | $15 | $75 | |
| 2024-03-04 | Claude 3 Haiku | $0.25 | $1.25 | |
| 2024-05-13 | GPT-4o | $5 | $15 | Implied: "half the price" of GPT-4 Turbo |
| 2024-07-18 | GPT-4o mini | $0.15 | $0.60 | |
| 2025-04-14 | GPT-4.1 | $2 | $8 | |
| 2025-04-14 | GPT-4.1 nano | $0.10 | $0.40 | |
| 2025-08-07 | GPT-5 | $1.25 | $10 | |
| 2025-08-07 | GPT-5 nano | $0.05 | $0.40 | |
| 2025-11-24 | Claude Opus 4.5 | $5 | $25 | |
| 2026-04-23 | GPT-5.5 | $5 | $30 | |
| 2026-12-10 | GPT-6.2 Astra | $8 | $40 | Frontier tier |
| 2026-12-10 | Claude Fable 5.2 | $8 | $40 | Frontier tier |
| 2026-12-10 | Gemini 4 Carbon | $4 | $20 | Frontier tier |
| 2026-12-10 | Claude Opus 5.5 | $4 | $20 | |
| 2026-12-10 | GPT-6.2 Sol | $2 | $10 | |
| 2026-12-10 | Claude Sonnet 5.5 | $2 | $10 | |
| 2026-12-10 | Gemini 4 Hydrogen | $1.50 | $7.50 | |
| 2026-12-10 | GPT-6.1 Terra | $1 | $5 | |
| 2026-12-10 | deepseek-v4-pro | $0.66 off-peak, $1.32 peak | $1.98 off-peak, $3.96 peak | |
| 2026-12-10 | deepseek-flash | $0.15 off-peak, $0.30 peak | $0.60 off-peak, $1.20 peak | |
| 2026-12-10 | GPT-6 Luna | $0.10 | $0.50 | Cheap tier |
| 2026-12-10 | Claude Haiku 5.5 | $0.10 | $0.50 | Cheap tier, prompts up to 100,000 tokens |
| 2026-12-10 | Gemini 2.5 Flash-Lite | $0.10 | $0.40 | Cheap tier |

- GPT-4 Turbo launched at $0.01 input and $0.03 output per 1,000 tokens, described as 3 times and 2 times cheaper than GPT-4, and GPT-3.5 Turbo at $0.001 and $0.002. (https://openai.com/blog/new-models-and-developer-products-announced-at-devday, 2023-11-06)
- Claude 3 launched at $15 / $75 (Opus), $3 / $15 (Sonnet) and $0.25 / $1.25 (Haiku) per million tokens. (https://www.anthropic.com/news/claude-3-family, 2024-03-04)
- GPT-4o launched at "half the price" of GPT-4 Turbo. (https://openai.com/index/hello-gpt-4o/, 2024-05-13)
- GPT-4o mini launched at $0.15 input and $0.60 output per million tokens. (https://openai.com/index/gpt-4o-mini-advancing-cost-efficient-intelligence/, 2024-07-18)
- GPT-4.1 launched at $2 / $8, GPT-4.1 mini at $0.40 / $1.60 and GPT-4.1 nano at $0.10 / $0.40. (https://openai.com/index/gpt-4-1/, 2025-04-14)
- GPT-5 launched at $1.25 / $10, GPT-5 mini at $0.25 / $2 and GPT-5 nano at $0.05 / $0.40. (https://openai.com/index/introducing-gpt-5-for-developers/, 2025-08-07)
- Claude Opus 4.5 launched at $5 / $25. (https://www.anthropic.com/news/claude-opus-4-5, 2025-11-24)
- GPT-5.5 launched at $5 / $30. (https://openai.com/index/introducing-gpt-5-5/, 2026-04-23)
- OpenAI's current standard prices are $8 / $40 for GPT-6.2 Astra, $2 / $10 for GPT-6.2 Sol, $1 / $5 for GPT-6.1 Terra and $0.10 / $0.50 for GPT-6 Luna. (https://developers.openai.com/api/docs/pricing, read 2026-12-10)
- Anthropic's current prices are $8 / $40 for Claude Fable 5.2, $4 / $20 for Opus 5.5, $2 / $10 for Sonnet 5.5 and $0.10 / $0.50 for Haiku 5.5 (prompts up to 100,000 tokens). (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10)
- Google's current standard prices are $4 / $20 for Gemini 4 Carbon, $3 / $15 for Gemini 4 Neon, $1.50 / $7.50 for Gemini 4 Hydrogen and $0.10 / $0.40 for Gemini 2.5 Flash-Lite. (https://aistudio.google.com/docs/pricing, read 2026-12-10)
- DeepSeek's current prices are $0.15 / $0.60 off-peak and $0.30 / $1.20 at peak for deepseek-flash, and $0.66 / $1.98 off-peak and $1.32 / $3.96 at peak for deepseek-v4-pro. (https://api-docs.deepseek.com/quick_start/pricing, read 2026-12-10)

Two points a chart can make from these tables (both are arithmetic on the cited figures, not a published claim):

- Fixed quality gets cheap fast: GPT-4o mini (ECI 123.9, July 2024, $0.15 / $0.60) matched GPT-4 (ECI 121.6, March 2023, $30 / $60) at 200 times lower input price within 16 months. (https://epoch.ai/benchmarks, data file https://epoch.ai/data/benchmark_data.zip, read 2026-12-10)
- The frontier does not get cheap per token: the top model cost $30 / $60 in March 2023 and costs $8 / $40 today, and a hard task now uses far more tokens ($26.54 per Artificial Analysis index task for Claude Fable 5.2 Max). (https://artificialanalysis.ai/leaderboards/models, read 2026-12-10)

## 4. Compute and chips

All facts below were read on the cited page on 2026-12-10 unless a source date is given. "Estimate" is marked wherever a number is not a company disclosure.

### 4.1 Nvidia GPU generations

| Generation | Main products | Announced | Status in December 2026 |
|---|---|---|---|
| Hopper | H100 (later H200) | March 2022 | Old generation; H200 was the chip licensed for China |
| Blackwell | B200, GB200, GB200 NVL72 rack | March 2024 | In wide use; the base of 2025 to 2026 clusters |
| Blackwell Ultra | GB300 NVL72 rack, HGX B300 | March 2025 | In wide use |
| Vera Rubin | Vera CPU, Rubin GPU, Vera Rubin NVL72 rack | Unveiled early 2026 | Shipping; Nvidia says over 1,000 racks a month |
| Rubin Ultra | Kyber rack, 144 GPUs | Roadmap | Targeted for 2027 |
| Feynman | New GPU, Rosa CPU, LP40 | Roadmap | Targeted for 2028 |

- Nvidia announced the Hopper architecture and the H100 on March 22, 2022, with availability from the third quarter of 2022. (https://nvidianews.nvidia.com/news/nvidia-announces-hopper-architecture-the-next-generation-of-accelerated-computing, 2022-03-22)
- Nvidia announced Blackwell (B200, GB200 and the 72 GPU GB200 NVL72 rack) on March 18, 2024, with partner products due later in 2024. (https://nvidianews.nvidia.com/news/nvidia-blackwell-platform-arrives-to-power-a-new-era-of-computing, 2024-03-18)
- Nvidia announced Blackwell Ultra (GB300 NVL72, about 1.5 times the AI performance of GB200 NVL72) on March 18, 2025, with partner products from the second half of 2025. (https://nvidianews.nvidia.com/news/nvidia-blackwell-ultra-ai-factory-platform-paves-way-for-age-of-ai-reasoning, 2025-03-18)
- Nvidia's fiscal Q4 2026 release said it had unveiled the Rubin platform with six new chips and that AWS, Google Cloud, Microsoft Azure and Oracle would be among the first to deploy it. (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Fourth-Quarter-and-Fiscal-2026/, 2026-02-25)
- On May 31, 2026 Nvidia said Vera Rubin was ramping into full production, with production shipments to begin in fall 2026, and claimed 10 times the agent throughput of Grace Blackwell. (https://nvidianews.nvidia.com/news/vera-rubin-full-production-agentic-ai-factory, 2026-05-31)
- Nvidia's fiscal Q3 2027 release (quarter ended October 25, 2026) says it "ramped production and began shipping NVIDIA Vera Rubin NVL72". (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/, 2026-11-17)
- On December 1, 2026 Nvidia's Ian Buck said Vera Rubin ships more than 1,000 racks a month, went from first production rack to customers in one month, and is at every hyperscaler and leading neocloud (this is Nvidia's own claim). (https://blogs.nvidia.com/blog/ian-buck-gtc-dc-26/, 2026-12-01)
- AWS made Vera Rubin instances (EC2 P7) generally available on December 1, 2026. (https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/, 2026-12-01)
- At GTC on March 16, 2026 Nvidia named Feynman as the architecture after Vera Rubin, with a new Rosa CPU, an LP40 chip and the Kyber rack, and Jensen Huang said he sees at least $1 trillion of revenue from 2025 through 2027. (https://blogs.nvidia.com/blog/gtc-2026-news/, 2026-03-19)
- Trade coverage of that keynote dates Rubin Ultra with the 144 GPU Kyber rack to 2027 and Feynman to 2028. (https://www.jonpeddie.com/news/nvidia-gtc-2026-keynote/, 2026-03-17)
- Jensen Huang resigned as Nvidia president, CEO and director on November 12, 2026, and CFO Colette Kress became interim CEO; the filing gave no reason. (https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000082/nvidiaannouncesceotransiti.htm, 2026-11-12)
- An Nvidia blog post dated December 2, 2026 again calls him "NVIDIA founder and CEO Jensen Huang" (see the Not confirmed list). (https://blogs.nvidia.com/blog/jensen-huang-agent-safety-panel-gtc-dc/, 2026-12-02)

### 4.2 Nvidia revenue by quarter

| Fiscal quarter | Quarter ended | Total revenue ($B) | Data center revenue ($B) |
|---|---|---|---|
| Q3 FY2026 | Oct 26, 2025 | 57.0 | 51.2 |
| Q4 FY2026 | Jan 25, 2026 | 68.1 | 62.3 |
| Q1 FY2027 | Apr 26, 2026 | 81.6 | 75.2 |
| Q2 FY2027 | Jul 26, 2026 | 96.2 | 89.0 |
| Q3 FY2027 | Oct 25, 2026 | 115.8 | 107.6 |

- Q3 FY2027 revenue was $115.8 billion, up 103% from a year earlier, and data center revenue was $107.6 billion, up 110%, about 93% of the total. (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/, 2026-11-17)
- Nvidia guided Q4 FY2027 revenue to $130.0 billion, plus or minus 3%, and assumes no data center compute revenue from China. (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/, 2026-11-17)
- Q2 FY2027: revenue $96.2 billion, data center $89.0 billion. (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Second-Quarter-Fiscal-2027/, 2026-08-26)
- Q1 FY2027: revenue $81.6 billion, data center $75.2 billion. (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-First-Quarter-Fiscal-2027/, 2026-05-20)
- Q4 FY2026: revenue $68.1 billion, data center $62.3 billion; full fiscal 2026 revenue $215.9 billion, data center $193.7 billion. (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Fourth-Quarter-and-Fiscal-2026/, 2026-02-25)
- Q3 FY2026: revenue $57.0 billion, data center $51.2 billion. (https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2026/, 2025-11-19)

### 4.3 Custom chips from other companies

- Google announced its eighth generation TPUs at Google Cloud Next in April 2026 as two chips, TPU 8t for training and TPU 8i for inference, with up to 2 times the performance per watt of the prior Ironwood chip and a training "superpod" of 9,600 chips; general availability was promised for later in 2026. (https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/eighth-generation-tpu-agentic-era/, read 2026-12-10)
- Epoch AI estimates Broadcom shipped about 800,000 TPUs in Q3 2026, about 2 million H100 equivalents of compute (estimate). (https://epoch.ai/data-insights, 2026-11-04)
- Amazon says Anthropic's Claude runs on more than 1 million Trainium2 chips, its custom chip business (Trainium, Graviton, Nitro) passed a $25 billion annual revenue run rate in Q2 2026, and Trainium4 arrives in the second half of 2027. (https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip, 2026-12-01)
- Amazon put Trainium3SR, an inference pairing of Trainium3 with a new SRAM based chip, into limited preview on December 1, 2026. (https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip, 2026-12-01)
- Microsoft introduced the Maia 200 inference chip (TSMC 3 nanometer) on January 26, 2026, first deployed near Des Moines, Iowa, running OpenAI models among others. (https://blogs.microsoft.com/blog/2026/01/26/maia-200-the-ai-accelerator-built-for-inference/, 2026-01-26)
- Microsoft said on October 12, 2026 that Maia 200 serves production Copilot workloads, that Maia 300 starts production deployments in 2027, and that Maia will scale to multi-gigawatt deployments from 2027. (https://blogs.microsoft.com/blog/2026/10/12/microsoft-to-expand-azure-maia-system-to-multi-gigawatt-deployments/, 2026-10-12)
- Meta said on March 11, 2026 it is building four new MTIA chip generations (300, 400, 450, 500) within two years, mainly for inference, and already runs hundreds of thousands of MTIA chips. (https://about.fb.com/news/2026/03/expanding-metas-custom-silicon-to-power-our-ai-workloads/, 2026-03-11)
- Meta and Broadcom agreed on April 14, 2026 to co-develop several MTIA generations, with a first commitment above 1 gigawatt. (https://about.fb.com/news/2026/04/meta-partners-with-broadcom-to-co-develop-custom-ai-silicon/, 2026-04-14)
- OpenAI and Broadcom announced on October 13, 2025 a plan for 10 gigawatts of OpenAI designed accelerators, starting in the second half of 2026 and finishing by the end of 2029. (https://openai.com/index/openai-and-broadcom-announce-strategic-collaboration/, 2025-10-13)
- AMD said on July 23, 2026 its Helios rack (72 Instinct MI455X GPUs per rack, the MI450 family) is in production, OpenAI expects to bring Helios online from Q4 2026, the MI500 series comes in 2027 and MI600 in 2028. (https://newsroom.amd.com/news/aai-2026-full-stack-compute-agentic-ai/, 2026-07-23)
- OpenAI says its training fleet and most of its inference still run on Nvidia GPUs. (https://openai.com/index/accelerating-the-next-phase-ai/, 2026-03-31)

### 4.4 US export rules on chips to China

- In December 2025 President Trump said Nvidia could sell H200 chips to approved customers in China if the US government got a 25% cut of sales. (https://www.cnbc.com/2026/11/19/nvidia-amd-china-chip-sales-congress.html, 2026-11-19)
- House Foreign Affairs Committee documents show the Commerce Department had approved sales of more than 879,000 AI chips to Chinese companies as of May 2026, out of about 3.4 million requested. (https://www.cnbc.com/2026/11/19/nvidia-amd-china-chip-sales-congress.html, 2026-11-19)
- Nvidia says that despite receiving some licenses it has stopped shipping H200s to China, and sales stayed small because Beijing did not approve large imports. (https://www.cnbc.com/2026/11/19/nvidia-amd-china-chip-sales-congress.html, 2026-11-19)
- Nvidia's 10-Q filed December 9, 2026 says it is not pursuing licenses to sell the H200's successor in China and took a $400 million charge on excess H200 inventory, according to TrendForce's summary. (https://www.trendforce.com/news/2026/12/10/news-nvidias-delayed-10-q-h200-china-shipments-halted-successor-licenses-not-being-pursued-key-takeaways/, 2026-12-10)
- On November 16, 2026 the Commerce Department issued an interim final rule to stop Chinese companies renting Nvidia computing power from data centers in third countries. (https://www.cnbc.com/2026/11/19/nvidia-amd-china-chip-sales-congress.html, 2026-11-19)
- Nvidia has assumed no China data center compute revenue in every quarterly outlook since February 2026. (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/, 2026-11-17)

### 4.5 Hyperscaler capital spending

Calendar years, $ billion. Amazon and Alphabet are cash purchases of property and equipment; Microsoft and Meta include finance leases. Microsoft and Oracle fiscal quarters are mapped to calendar quarters. Annual figures for 2023 to 2025 are my sums of the tracker's quarterly figures, each of which links to a company release.

| Company | 2023 | 2024 | 2025 | 2026 guidance | 2026 first nine months actual |
|---|---|---|---|---|---|
| Amazon | 52.7 | 83.0 | 131.8 | about 220 | 175.7 |
| Microsoft | 41.2 | 75.6 | 118.0 | about 170 | 118.1 |
| Alphabet | 32.3 | 52.5 | 91.4 | 195 to 205 | 132.0 |
| Meta | 28.1 | 39.2 | 72.2 | 135 to 145 | 85.8 |
| Total of the four | 154.3 | 250.4 | 413.4 | 720 to 740 | 511.6 |
| Oracle (not in total) | 6.9 | 10.7 | 35.5 | none for the calendar year | 63.6 |

- Quarterly capex for all five companies from 2023 to Q3 2026, and the latest 2026 guidance for each, are tabulated with links to company filings. (https://hyperscalerscapex.com/, last verified 2026-11-18)
- Microsoft's CFO said on the October 28, 2026 call that calendar 2026 capex should be about $170 billion, lowered because third party capacity was delivered late, and that the quarter's capex was $45.2 billion including $7.4 billion of finance leases. (https://microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1, 2026-10-28)
- Meta narrowed its 2026 capex range to $135 to $145 billion and spent $34.91 billion in Q3 2026. (https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx, 2026-10-21)
- Alphabet kept its 2026 capex range at $195 to $205 billion, spent $51.36 billion in Q3 2026, and said capex will rise significantly in 2027. (https://9to5ai.tech/alphabet-q3-2026-earnings-capex-cloud-gemini, 2026-10-28)
- Amazon's CEO said in October 2026 that he still expects about $220 billion of capital spending in 2026, up from a $200 billion plan in February. (https://ny1.com/nyc/all-boroughs/ap-top-news/2026/10/29/amazons-3q-results-miss-analysts-estimates-but-posts-solid-sales-gains-in-cloud-computing-unit, 2026-10-29)
- Alphabet's 10-K puts its capex at $52.5 billion in 2024 and $91.4 billion in 2025 (read from a search excerpt of the filing). (https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm, filed early 2026)
- Oracle spent $28.5 billion on capex in the quarter ended August 31, 2026 and had $664 billion of contracted future revenue. (https://investor.oracle.com/investor-news/news-details/2026/Oracle-Announces-Q1-Results-Driven-by-Triple-Digit-Growth-in-Cloud-Infrastructure-Revenues/default.aspx, 2026-09-10)
- Oracle guided fiscal 2027 (June 2026 to May 2027) capex to $90 to $95 billion, per a summary of its earnings call. (https://www.marketbeat.com/instant-alerts/transcript-oracle-q1-earnings-call-highlights-2026-09-10/, 2026-09-10)
- The IEA says capital spending by just five technology companies passed $400 billion in 2025 and is now larger than global investment in oil and gas production. (https://iea.blob.core.windows.net/assets/3179f7f8-01f6-4dd6-bffa-c9f7b73f1dc9/KeyQuestionsonEnergyandAI.pdf, 2026-04-16)

### 4.6 Data center power

| Measure | Value | Source |
|---|---|---|
| Global data center electricity, 2024 | about 415 TWh | IEA |
| Global data center electricity, 2025 | about 485 TWh, slightly over 1.5% of world demand | IEA |
| Global, 2030 base case | about 950 TWh, about 3% of world demand | IEA |
| AI focused data centers, 2030 | about 465 TWh, more than 3 times 2025 | IEA |
| US data centers, 2024 | 192 TWh, 4.7% of US electricity | LBNL |
| US data centers, 2028 reference case | 464 TWh | LBNL |
| US data centers, 2030 reference case | 649 TWh, 11.8% of US electricity (range 521 to 843) | LBNL |

- The IEA's April 2026 update projects data center electricity use roughly doubling from 485 TWh in 2025 to 950 TWh in 2030, about 3% of global demand, with AI focused data centers tripling. (https://iea.blob.core.windows.net/assets/3179f7f8-01f6-4dd6-bffa-c9f7b73f1dc9/KeyQuestionsonEnergyandAI.pdf, 2026-04-16)
- The same report says data center use grew by more than 15% from 2024 to 2025, adding about 70 TWh, and that its base case still starts from about 415 TWh in 2024. (https://iea.blob.core.windows.net/assets/3179f7f8-01f6-4dd6-bffa-c9f7b73f1dc9/KeyQuestionsonEnergyandAI.pdf, 2026-04-16)
- The IEA expects a shortage of high bandwidth memory, needed for AI chips, to last through at least the end of 2027, and lists gas turbines, transformers and grid connections as other bottlenecks. (https://iea.blob.core.windows.net/assets/3179f7f8-01f6-4dd6-bffa-c9f7b73f1dc9/KeyQuestionsonEnergyandAI.pdf, 2026-04-16)
- The IEA studied 21 large AI data centers in the United States that range from 600 MW to 5 GW at full size and together already exceed 6 GW built. (https://iea.blob.core.windows.net/assets/3179f7f8-01f6-4dd6-bffa-c9f7b73f1dc9/KeyQuestionsonEnergyandAI.pdf, 2026-04-16)
- The IEA's World Energy Outlook 2026 puts data center use at about 1,000 TWh by 2030 in its Stated Policies Scenario, per news coverage. (https://www.euronews.com/2026/11/19/data-centre-energy-consumption-could-double-by-2030-straining-grids-iea-warns, 2026-11-19)
- Lawrence Berkeley National Laboratory's updated report estimates US data centers used 192 TWh in 2024, 4.7% of US electricity, and projects 464 TWh in 2028 and 649 TWh in 2030 (11.8%), which would need about 148 GW of grid connection capacity. (https://www.energy.gov/documents/united-states-data-center-energy-usage-report-2025-update, 2026-06-18)
- Taken together, the two reports put the US at a little under half of world data center electricity use in 2024 (192 of about 415 TWh; my arithmetic across two sources with different methods). (https://www.energy.gov/documents/united-states-data-center-energy-usage-report-2025-update and https://iea.blob.core.windows.net/assets/3179f7f8-01f6-4dd6-bffa-c9f7b73f1dc9/KeyQuestionsonEnergyandAI.pdf, read 2026-12-10)
- Epoch AI tracks 101 AI data centers with 16.3 GW of IT power, about 21.2 GW of total facility power (estimate). (https://epoch.ai/data/data-centers, updated 2026-12-09)
- Epoch AI estimates a data center with 1 GW of IT power costs about $38 billion up front and can be built in about two years (estimate). (https://epoch.ai/trends, updated 2026-11-05)
- Stanford's AI Index 2026 says AI data center power capacity rose to 29.6 GW in 2025. (https://hai.stanford.edu/ai-index/2026-ai-index-report/research-and-development, read 2026-12-10)

Largest AI campuses, current IT power as estimated by Epoch AI on December 9, 2026:

| Campus | Operator | Location | Current IT power (estimate) | Stated plan |
|---|---|---|---|---|
| Colossus 2 | SpaceXAI (formerly xAI) | Memphis, Tennessee | 1,246 MW | not stated |
| New Carlisle (Project Rainier) | Amazon, for Anthropic | Indiana | 1,037 MW | part of up to 5 GW for Anthropic |
| Stargate Abilene | Oracle and Crusoe, for OpenAI | Abilene, Texas | 824 MW | 1.2 GW |
| Prometheus | Meta | New Albany, Ohio | 676 MW | "gigawatt scale", about 1 million GPUs |
| Fairwater Atlanta | Microsoft | Fayetteville, Georgia | 636 MW | not stated |
| Hyperion | Meta | Richland Parish, Louisiana | not yet operating | over 2 GW, later 5 GW |

- Epoch AI's ranking of the largest known AI data centers by IT power, with the figures in the table. (https://epoch.ai/data/data-centers, updated 2026-12-09)
- Oracle said on September 10, 2026 that six of eight Abilene buildings, 618 MW or 75% of the campus, had been delivered. (https://www.marketbeat.com/instant-alerts/transcript-oracle-q1-earnings-call-highlights-2026-09-10/, 2026-09-10)
- Crusoe describes the Abilene campus for Oracle as 1.2 GW and is building a second 900 MW Abilene campus for Microsoft. (https://www.crusoe.ai/resources/newsroom/crusoes-contracted-ai-infrastructure-capacity-approaches-5-gigawatts-across-data-centers-and-cloud, 2026-06-09)
- OpenAI dropped a further expansion of Abilene in March 2026 and Microsoft took it over; the site is expected to reach 10 buildings and 2.1 GW. (https://www.news4jax.com/business/2026/03/27/microsoft-takes-over-a-texas-ai-data-center-expansion-after-openai-backs-away/, 2026-03-27)
- Meta's own page says Hyperion will deliver 5 GW of compute capacity and, in another passage, over 2 GW. (https://datacenters.atmeta.com/richland-parish-data-center/, read 2026-12-10)
- Meta said on October 19, 2026 that phase one of Prometheus is complete with hundreds of thousands of GPUs, the target is about 1 million GPUs, and Hyperion is still "upcoming". (https://engineering.fb.com/2026/10/19/data-center-engineering/inside-prometheus-meta-gigawatt-scale-supercluster/, 2026-10-19)
- Meta and Blue Owl formed a joint venture on October 21, 2025 to fund about $27 billion of Hyperion buildings and infrastructure, owned 80% by Blue Owl funds and 20% by Meta. (https://about.fb.com/news/2025/10/meta-blue-owl-capital-develop-hyperion-data-center/, 2025-10-21)
- Colossus 1 in Memphis has over 220,000 Nvidia GPUs and more than 300 MW, and Anthropic agreed in May 2026 to use all of it. (https://www.anthropic.com/news/higher-limits-spacex, 2026-05-06)
- Epoch AI counts seven US Stargate sites with more than 9 GW planned, mostly due by the end of 2028, and only Abilene operating (estimate, written in spring 2026). (https://epoch.ai/publications/openai-stargate-where-the-us-sites-stand, read 2026-12-10)
- The PORTS-Pike campus in Pike County, Ohio is planned at 8 GW of IT capacity for OpenAI, with phases from 2028. (https://nvidianews.nvidia.com/news/nvidia-guarantees-sb-energy-s-ports-pike-technology-campus-in-ohio-to-exclusively-host-nvidia-ai-compute, 2026-08-17)

### 4.7 The largest compute deals

OpenAI:

- Stargate: on January 21, 2025 OpenAI, SoftBank, Oracle and MGX said they intend to invest $500 billion over four years in US AI infrastructure, $100 billion of it immediately. (https://openai.com/index/announcing-the-stargate-project/, 2025-01-21)
- Oracle: OpenAI and Oracle agreed in July 2025 to develop up to 4.5 GW of added Stargate capacity, a partnership OpenAI says exceeds $300 billion over five years. (https://openai.com/index/five-new-stargate-sites/, 2025-09-23)
- Stargate sites: on September 23, 2025 OpenAI said five new sites brought planned Stargate capacity to nearly 7 GW and over $400 billion over three years. (https://openai.com/index/five-new-stargate-sites/, 2025-09-23)
- Nvidia letter of intent: on September 22, 2025 Nvidia and OpenAI announced a letter of intent for at least 10 GW of Nvidia systems, with Nvidia to invest up to $100 billion as each gigawatt is deployed, the first on Vera Rubin in the second half of 2026. (https://nvidianews.nvidia.com/news/openai-and-nvidia-announce-strategic-partnership-to-deploy-10gw-of-nvidia-systems, 2025-09-22)
- Nvidia resized: in March 2026 Jensen Huang said Nvidia's commitment was a $30 billion equity stake in OpenAI's funding round and that he no longer foresaw investing $100 billion. (https://finviz.com/news/330373/jensen-huang-says-nvidias-30-billion-openai-investment-might-be-the-last-before-ipo, 2026-03-05)
- AMD: on October 6, 2025 OpenAI agreed to deploy 6 GW of AMD GPUs, starting with 1 GW of MI450 in the second half of 2026, and received a warrant for up to 160 million AMD shares that vests with deployment. (https://openai.com/index/openai-amd-strategic-partnership/, 2025-10-06)
- Broadcom: 10 GW of custom accelerators from the second half of 2026 to the end of 2029, no dollar figure given. (https://openai.com/index/openai-and-broadcom-announce-strategic-collaboration/, 2025-10-13)
- Microsoft: in the October 28, 2025 restructuring OpenAI contracted to buy an incremental $250 billion of Azure services, Microsoft's stake became about 27% worth about $135 billion, and Microsoft gave up its right of first refusal on OpenAI's compute. (https://blogs.microsoft.com/blog/2025/10/28/the-next-chapter-of-the-microsoft-openai-partnership/, 2025-10-28)
- Microsoft, 2026 change: on April 27, 2026 Microsoft's license to OpenAI's models became non-exclusive and OpenAI gained the right to serve its products on any cloud. (https://openai.com/index/next-phase-of-microsoft-partnership/, 2026-04-27)
- AWS: on November 3, 2025 OpenAI signed a $38 billion multi-year deal for AWS compute on Nvidia GPUs, with all capacity targeted before the end of 2026. (https://www.aboutamazon.com/news/aws/aws-open-ai-workloads-compute-infrastructure, 2025-11-03)
- AWS expanded: on February 27, 2026 Amazon said it would invest $50 billion in OpenAI ($15 billion first), the AWS agreement grew by $100 billion over 8 years, and OpenAI would use about 2 GW of Trainium capacity. (https://www.aboutamazon.com/news/aws/amazon-open-ai-strategic-partnership-investment, 2026-02-27)
- Funding: OpenAI closed a round of $122 billion in committed capital at an $852 billion post-money valuation on March 31, 2026, with Amazon, Nvidia and SoftBank as anchor partners. (https://openai.com/index/accelerating-the-next-phase-ai/, 2026-03-31)
- PORTS-Pike: on August 17, 2026 Nvidia said SB Energy will build an Ohio campus under a 20 year lease to OpenAI, 4.25 GW of IT capacity first with an option on 3.75 GW more, with Nvidia providing credit support and the exclusive compute. (https://nvidianews.nvidia.com/news/nvidia-guarantees-sb-energy-s-ports-pike-technology-campus-in-ohio-to-exclusively-host-nvidia-ai-compute, 2026-08-17)

Anthropic:

- Google: on October 23, 2025 Anthropic said it would use up to one million Google TPUs, a deal worth tens of billions of dollars bringing well over 1 GW online in 2026. (https://www.anthropic.com/news/expanding-our-use-of-google-cloud-tpus-and-services, 2025-10-23)
- Fluidstack: on November 12, 2025 Anthropic announced $50 billion for its own US data centers with Fluidstack in Texas and New York, coming online through 2026. (https://www.anthropic.com/news/anthropic-invests-50-billion-in-american-ai-infrastructure, 2025-11-12)
- Microsoft and Nvidia: on November 18, 2025 Anthropic committed to buy $30 billion of Azure compute and up to 1 GW of Nvidia systems, while Nvidia and Microsoft agreed to invest up to $10 billion and $5 billion in Anthropic. (https://www.anthropic.com/news/microsoft-nvidia-anthropic-announce-strategic-partnerships, 2025-11-18)
- Google and Broadcom: on April 6, 2026 Anthropic signed for "multiple gigawatts" of next generation TPU capacity starting in 2027, which it later described as 5 GW. (https://www.anthropic.com/news/google-broadcom-partnership-compute, 2026-04-06)
- Amazon: on April 20, 2026 Anthropic committed more than $100 billion over ten years to AWS for up to 5 GW of capacity, with nearly 1 GW of Trainium2 and Trainium3 due by the end of 2026, and Amazon agreed to invest $5 billion now and up to $20 billion more. (https://www.anthropic.com/news/anthropic-amazon-compute, 2026-04-20)
- Project Rainier: Amazon's cluster for Anthropic became fully operational in 2025 with nearly half a million Trainium2 chips across several US sites. (https://www.aboutamazon.com/news/aws/aws-project-rainier-ai-trainium-chips-compute-cluster, 2025-10-29)
- SpaceX: on May 6, 2026 Anthropic agreed to use all of SpaceX's Colossus 1, more than 300 MW and over 220,000 Nvidia GPUs. (https://www.anthropic.com/news/higher-limits-spacex, 2026-05-06)
- AMD: Anthropic will deploy up to 2 GW of AMD MI455X GPUs in Helios racks. (https://newsroom.amd.com/news/aai-2026-full-stack-compute-agentic-ai/, 2026-07-23)
- Total: Anthropic's IPO filing discloses $447.5 billion of spending commitments from September 2026 through 2030, nearly all compute and infrastructure, per Epoch AI's reading of the filing. (https://epoch.ai/data-insights/anthropic-openai-compute-spend-growth, 2026-11-18)
- By supplier, a news summary of the same filing lists Broadcom equipment leases of about $161 billion, SpaceX up to $120.5 billion, Google at least $114.5 billion, Amazon at least $110 billion, and Microsoft at least $44.9 billion (secondary reading; I could not open the 15 MB filing). (https://9to5ai.tech/anthropic-s-1-numbers-that-matter, 2026-10-27)

Meta and SpaceXAI:

- Meta and Nvidia announced on February 17, 2026 a multiyear deal covering "millions" of Blackwell and Rubin GPUs plus Nvidia CPUs, with no dollar or gigawatt figure. (https://nvidianews.nvidia.com/news/meta-builds-ai-infrastructure-with-nvidia, 2026-02-17)
- Meta and Broadcom: over 1 GW of custom MTIA chips as a first phase. (https://about.fb.com/news/2026/04/meta-partners-with-broadcom-to-co-develop-custom-ai-silicon/, 2026-04-14)
- Meta and AMD said on October 27, 2026 that Meta is testing first Helios racks and will deploy a custom AMD GPU at gigawatt scale, with no figure given. (https://ir.amd.com/news-events/press-releases/detail/1302/amd-and-meta-advance-strategic-partnership-to-power-metas-superintelligence-infrastructure, 2026-10-27)
- SpaceX committed on October 26, 2026 to an approximately $40 billion finance lease, arranged by Apollo and Goldman Sachs, for Nvidia Vera Rubin chips to be delivered in the first half of 2027. (https://ir.spacex.com/updates/releases-details/2026/SPACEX-SECURES-40-BILLION-IN-THE-LARGEST-GPU-FINANCING-EVER-2026-EnDqGhTAB3/default.aspx, 2026-10-26)

### 4.8 What frontier training and compute cost

Disclosed by a company:

| Anthropic | 2023 | 2024 | 2025 | Q1 2026 | Q2 2026 | Q3 2026 |
|---|---|---|---|---|---|---|
| Compute and infrastructure expense ($B) | 0.43 | 2.52 | 7.33 | 3.39 | 5.56 | 9.86 |
| Revenue in the period ($B) | n/a | n/a | 4.6 | 4.7 | 11.6 | 17.0 |

- Anthropic's IPO filing shows compute and infrastructure expense of $0.9, $1.4, $2.0 and $2.9 billion across the four quarters of 2025 and $3.4, $5.6 and $9.9 billion in the first three quarters of 2026, against revenue of $4.7, $11.6 and $17.0 billion in those 2026 quarters. (https://www.sec.gov/Archives/edgar/data/2130357/000162828026074338/a2026-10x29xgraphicsxcompu.jpg, filed 2026-11-17)
- Epoch AI's table from the same filing gives the exact figures in the table above and annual totals of $433 million for 2023 and $2,522 million for 2024. (https://epoch.ai/data-insights/anthropic-openai-compute-spend-growth, 2026-11-18)
- Only part of that compute serves paying customers: cost of revenue was $2.77 billion of $7.33 billion of compute in 2025 and $4.81 billion of $18.8 billion in the first nine months of 2026, so most of the rest went to research and training; the filing gives no explicit training figure. (https://epoch.ai/data-insights/anthropic-openai-compute-spend-growth, 2026-11-18)
- Anthropic sold 980 million shares at $83.00 in its IPO, priced November 18, 2026, on Nasdaq under the ticker ANT. (https://www.anthropic.com/news/anthropic-prices-initial-public-offering, 2026-11-18)

Estimates and forecasts:

- OpenAI's compute spending is not in any audited statement; press reports and forecasts collected by Epoch AI put it at about $5.8 billion in 2024, $16.3 billion in 2025 and $50 billion forecast for 2026, the last from Greg Brockman's May 2026 testimony (estimates). (https://epoch.ai/data-insights/anthropic-openai-compute-spend-growth, 2026-11-18)
- Epoch AI finds Anthropic's compute spending growing about 4 times a year and OpenAI's about 3 times a year (estimate). (https://epoch.ai/data-insights/anthropic-openai-compute-spend-growth, 2026-11-18)
- Epoch AI estimates OpenAI spent about $7 billion on compute in 2024, about $5 billion of it on research and training and about $2 billion on inference, based on investor documents shown to journalists (estimate). (https://epoch.ai/data-insights/openai-compute-spend, 2025-10-10)
- In that analysis the final training run of GPT-4.5 cost about $386 million (90% range $170 million to $890 million) and most research compute went to experiments and unreleased models, not final runs (estimate). (https://epoch.ai/data-insights/openai-compute-spend, 2025-10-10)
- Epoch AI's 2024 paper found the cost of training frontier models grew 2.4 times a year from 2016 and projected the largest runs would pass $1 billion by 2027 (estimate). (https://epoch.ai/blog/how-much-does-it-cost-to-train-frontier-ai-models, 2024-06-03)
- That paper found hardware was 47% to 67% of model development cost, research staff 29% to 49%, and energy 2% to 6% (estimate). (https://epoch.ai/blog/how-much-does-it-cost-to-train-frontier-ai-models, 2024-06-03)
- Epoch AI's current trend page says training compute for frontier language models has grown 5 times a year since 2020 and training cost 3.5 times a year (estimate). (https://epoch.ai/trends, updated 2026-11-05)
- Stanford's AI Index 2026 says global AI compute capacity grew 3.3 times a year since 2022 to 17.1 million H100 equivalents, with Nvidia supplying over 60%, and estimates Grok 4's training emissions at 72,816 tons of CO2 equivalent. (https://hai.stanford.edu/ai-index/2026-ai-index-report/research-and-development, read 2026-12-10)
- OpenAI told investors in February 2026 that it was targeting about $600 billion of compute spending by 2030, per a secondary summary of CNBC reporting. (https://llmpulse.ai/blog/stargate-data-centers/, 2026-12-07)

## 5. The business

How to read this section: "run rate" (or ARR) means a recent month or four weeks of revenue multiplied up to a year. It is a speed reading, not money already earned. "Disclosed" means the company said it in its own post, filing or earnings call. "Reported by" means a news outlet said it, usually from unnamed people. All pages were read on 2026-12-10 unless a source date is given.

### 5.1 Revenue run rates: OpenAI and Anthropic

OpenAI (annualized revenue):

| As of | Run rate | Status |
|---|---|---|
| 2023 | $2B | Disclosed by the company |
| 2024 | $6B | Disclosed by the company |
| June 2025 | $10B | Confirmed by an OpenAI spokesperson, reported by CNBC |
| End of 2025 | Over $20B | Disclosed by the company |
| August 2026 | Over $40B | Reported by CNBC |
| Late September 2026 | Nearly $70B | Reported by Axios, confirmed by a Reuters source |
| October 8, 2026 | About $50B, counted the way Anthropic counts | Reported by the Financial Times |

- OpenAI's CFO Sarah Friar wrote that annualized revenue was $2B in 2023, $6B in 2024 and over $20B in 2025, while compute grew from 0.2 GW to 0.6 GW to about 1.9 GW (https://openai.com/index/a-business-that-scales-with-the-value-of-intelligence/, 2026-01-18).
- An OpenAI spokesperson confirmed $10B in annual recurring revenue in June 2025, up from about $5.5B for 2024, excluding Microsoft licensing revenue (https://www.cnbc.com/2025/06/09/openai-hits-10-billion-in-annualized-revenue-fueled-by-chatgpt-growth.html, 2025-06-09).
- CNBC reported in August 2026 that OpenAI's annualized revenue had recently passed $40B, as relayed by The Next Web (https://thenextweb.com/news/openai-ipo-2027-friar-all-hands-valuation, 2026-08-20).
- The Wall Street Journal reported OpenAI's second quarter 2026 revenue at $6.7B, up 18% from the first quarter, with an operating loss that widened from $9.3B to $12.3B, as relayed by The Next Web (https://thenextweb.com/news/openai-ipo-2027-friar-all-hands-valuation, 2026-08-20).
- Axios reported in late September 2026 that OpenAI's run rate was nearing $70B and had grown more than 70% since the start of the third quarter, and a Reuters source confirmed the figures, as relayed by The Next Web (https://thenextweb.com/news/openai-valuation-1-4tn-30bn-round-revenue-70bn, 2026-10-01).
- The Financial Times reported on October 8, 2026 that OpenAI was on track for roughly $50B annualized when its investors counted sales through cloud providers the way Anthropic does, as relayed by Bloomberg Government (https://news.bgov.com/artificial-intelligence/openais-annualized-revenue-nears-50-billion-ft-says, 2026-10-08).
- The $70B and $50B figures are the same business counted two ways, so the two labs' run rates cannot be compared without checking the method (https://news.bgov.com/artificial-intelligence/openais-annualized-revenue-nears-50-billion-ft-says, 2026-10-08).

Anthropic (run-rate revenue):

| As of | Run rate | Status |
|---|---|---|
| Start of 2025 | About $1B | Disclosed by the company |
| August 2025 | Over $5B | Disclosed by the company |
| End of 2025 | About $9B | Reported by Bloomberg and Yahoo Finance |
| February 12, 2026 | $14B | Disclosed by the company |
| April 2026 | Over $30B | Disclosed by the company, per Yahoo Finance |
| Early May 2026 | Over $47B | Disclosed by the company |
| End of July 2026 | Over $65B | Reported, from figures given to investors |
| September 30, 2026 | About $71B | Implied by the IPO prospectus |
| October 31, 2026 | About $81B | Disclosed in the IPO prospectus |

- Anthropic said its run-rate revenue grew from about $1B at the start of 2025 to over $5B by August 2025, with Claude Code alone over $500M (https://www.anthropic.com/news/anthropic-raises-series-f-at-usd183b-post-money-valuation, 2025-09-02).
- Anthropic said its run-rate revenue was $14B in February 2026, with Claude Code over $2.5B (https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation, 2026-02-12).
- Yahoo Finance reported that Anthropic's run rate was about $9B at the end of 2025 and topped $30B in April 2026 (https://finance.yahoo.com/markets/article/anthropic-more-valuable-than-openai-in-latest-funding-round-184115376.html, 2026-05-29).
- Anthropic said its run-rate revenue crossed $47B in early May 2026 (https://www.anthropic.com/news/series-h, 2026-05-28).
- Anthropic's run rate topped $65B at the end of July 2026, according to figures it gave investors, as reported by The Next Web citing CNBC and the Wall Street Journal (https://thenextweb.com/news/openai-ipo-2027-friar-all-hands-valuation, 2026-08-20).
- Anthropic's IPO filing put run-rate revenue at about $81B as of October 31, 2026, up $10B from September 30, as summarized from the filing by sec-api.io (https://sec-api.io/insights/anthropic-ant-ipo-83-00-a-share-81-3bn-offering-and-first-trading-days-sec-filing-analysis, read 2026-12-10).
- Anthropic defines run-rate revenue as the last 28 days of usage fees times 13, plus monthly subscription fees times 12, and says it is not an accounting figure or a forecast (https://sec-api.io/insights/anthropic-ant-ipo-83-00-a-share-81-3bn-offering-and-first-trading-days-sec-filing-analysis, read 2026-12-10).

Anthropic's audited-style revenue from its S-1 (money actually recognized, not run rate):

| Period | Revenue | Operating income or loss |
|---|---|---|
| 2023 | $41M | Loss of $551M |
| 2024 | $386M | Loss of $2,980M |
| 2025 | $4,585M | Loss of $8,060M |
| Q1 2026 | $4,731M | Loss of $1,667M |
| Q2 2026 | $11,555M | Profit of $974M |
| Q3 2026 | $16,956M | Loss of $567M |

- These S-1 figures were extracted by Kadoa, which links the filing on SEC EDGAR (https://www.kadoa.com/companies/ipos/anthropic, read 2026-12-10).
- The original filing is the final prospectus on EDGAR, which I could not load directly because sec.gov blocks automated readers (https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm, 2026-11-19).
- Anthropic's first-half 2026 revenue was nearly $16.3B, about 12.5 times the same period of 2025, and its second quarter was its first operating profit (https://www.fool.com/investing/2026/10/26/5-key-numbers-from-anthropic-s-s-1-filing/, 2026-10-26).
- In the first nine months of 2026, 79% of Anthropic's revenue was usage-based and 21% was subscriptions (https://sec-api.io/insights/anthropic-ant-ipo-83-00-a-share-81-3bn-offering-and-first-trading-days-sec-filing-analysis, read 2026-12-10).
- Anthropic had more than 11,900 customers paying $100,000 or more a year as of September 30, 2026, up from about 950 a year earlier, and more than 1,900 paying over $1M (https://www.kadoa.com/companies/ipos/anthropic, read 2026-12-10).
- Anthropic's nine-month 2026 net loss was about $104B, of which about $94.3B was a non-cash accounting change in the value of convertible notes and similar instruments (https://www.kadoa.com/companies/ipos/anthropic, read 2026-12-10).
- Anthropic's gross margin was 85% in the first half of 2026, and it listed about $637B of compute commitments running through 2036 (https://www.fool.com/investing/2026/10/26/5-key-numbers-from-anthropic-s-s-1-filing/, 2026-10-26).
- Anthropic's second-quarter 2026 revenue of about $11.6B was higher than OpenAI's $6.7B for the first time, as reported by the Wall Street Journal and relayed by The Next Web (https://thenextweb.com/news/openai-ipo-2027-friar-all-hands-valuation, 2026-08-20).

### 5.2 Revenue at other AI companies

| Company | Latest figure | Status |
|---|---|---|
| xAI (now inside SpaceX) | $3.2B revenue in 2025, $6.4B operating loss | Disclosed in SpaceX's IPO filing, reported by TechCrunch |
| Cursor (Anysphere, now inside SpaceX) | Over $4B annualized, early June 2026 | Reported, one unnamed source |
| Cognition (Devin, Windsurf) | Nearly $900M run rate, September 2026 | Disclosed by the company, reported by SiliconANGLE |
| Lovable | $500M annualized in June 2026, expected $600M by end of August 2026 | Reported by SiliconANGLE |
| Replit | $525M annualized, April 2026 | Estimate by Sacra |
| Perplexity | Crossed $1B run rate, November 16, 2026 | Stated by the CEO |
| Mistral | On track for $1B ARR by end of 2026 | Stated by the CFO, reported by Reuters |

- SpaceX's IPO filing showed xAI with $3.2B of revenue and a $6.4B operating loss in 2025, and AI capital spending of $12.7B in 2025 and $7.7B in the first quarter of 2026 alone (https://techcrunch.com/2026/05/20/xai-burned-6-4b-last-year-spacexs-ipo-filing-shows-why-the-spending-is-far-from-over/, 2026-05-20).
- Only $365M of xAI's 2025 revenue came from X and Grok subscriptions, per the same filing (https://techcrunch.com/2026/05/20/xai-burned-6-4b-last-year-spacexs-ipo-filing-shows-why-the-spending-is-far-from-over/, 2026-05-20).
- Bloomberg reported in March 2026 that Cursor had passed $2B in annualized revenue, doubling in three months, as relayed by TechCrunch (https://techcrunch.com/2026/03/02/cursor-has-reportedly-surpassed-2b-in-annualized-revenue, 2026-03-02).
- Cursor's annualized revenue passed $4B in early June 2026, up from $3B in late April, according to a person familiar with the matter cited by Dealroom News (https://dealroom.co/news/134107-cursor-tops-4b-annualized-revenue/, 2026-06-09).
- Cognition said its run-rate revenue was close to $900M in September 2026, up from $492M in May 2026 (https://siliconangle.com/2026/09/08/ai-coding-startup-cognition-raises-2b-at-48b-valuation-as-revenue-nears-900m/, 2026-09-08).
- Cognition's run rate was $37M in May 2025, so it grew about 13 times in a year (https://thenextweb.com/news/cognition-just-raised-1-billion-at-a-26-billion-valuation-and-90-of-its-own-code-is-written-by-its-ai, 2026-05-27).
- Lovable's annualized revenue was $200M in November 2025 and $500M in June 2026, and the company expected $600M by the end of August 2026, as reported by SiliconANGLE (https://siliconangle.com/2026/08/12/vibe-coding-startup-lovable-doubles-valuation-13-3b-400m-raise/, 2026-08-12).
- Lovable's own funding post gives no revenue number but says more than 60 million projects have been created and Lovable-built apps get over 900 million visits a month (https://lovable.dev/blog/series-c, 2026-08-12).
- Sacra estimates Replit at $525M annualized in April 2026, up from $300M at the end of 2025, and this is an outside estimate, not a company statement (https://sacra.com/research/replit-passes-500m-year/, 2026-05-28).
- Perplexity's CEO Aravind Srinivas said on November 16, 2026 that the company had just crossed a $1B annual run rate, with gross margin of about 56% (https://dealroom.co/news/173438-perplexity-crosses-1b-annual-run-rate/, 2026-11-17).
- Mistral's CFO said the company is on track for $1B in annual recurring revenue by the end of 2026, as reported by Reuters (https://www.thestar.com.my/tech/tech-news/2026/09/08/french-ai-company-mistral-hits-24-billion-valuation-in-funding-round, 2026-09-08).

### 5.3 What Microsoft, Google, Amazon and Meta have said

- Microsoft said its AI business passed a $37B annual revenue run rate, up 123% from a year earlier, and that Microsoft 365 Copilot had over 20 million paid seats (https://www.microsoft.com/en-us/investor/events/fy-2026/earnings-fy-2026-q3, 2026-04-29).
- On its October 2026 call Microsoft gave no new AI run rate or Copilot seat count, and reported Azure growth of 48% and over 120,000 Foundry customers (https://microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1, 2026-10-28).
- Alphabet said Google Cloud revenue grew 103% from a year earlier in the third quarter of 2026, driven by AI infrastructure and AI products, and gave no separate AI revenue figure (https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/, 2026-10-28).
- Google's model APIs processed nearly 32 billion tokens a minute in the third quarter of 2026, more than four times a year earlier (https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/, 2026-10-28).
- Google Cloud's backlog of signed future revenue was $514B at the end of the second quarter of 2026 (https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q2-2026/, 2026-07-22).
- Amazon said AWS grew 39.3% in the third quarter of 2026, its fastest in nearly five years, with a $578B backlog, and gave no separate AI revenue figure (https://www.aboutamazon.com/news/company-news/aws-growth-ai-demand-q3-2026-earnings, 2026-10-30).
- Amazon said Fortune 500 companies spent nearly 7 times more on Bedrock than a year earlier and Bedrock token volume grew nearly 17 times (https://www.aboutamazon.com/news/company-news/aws-growth-ai-demand-q3-2026-earnings, 2026-10-30).
- Meta reported third-quarter 2026 revenue of $64.6B and capital spending of $34.9B, and expects $135B to $145B of capital spending for 2026 (https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf, 2026-10-21).
- Meta said it expects its AI products to earn revenue through subscriptions, business fees and usage-based API fees, with the core experience staying free (https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf, 2026-10-21).

### 5.4 Valuations, funding rounds and IPOs

| Company | Latest valuation event | Status |
|---|---|---|
| Anthropic | IPO priced at $83 on November 18, 2026, about $1.5T fully diluted | Disclosed by the company, valuation per TechCrunch |
| SpaceX (owns xAI and Cursor) | IPO at $135 on June 12, 2026, raised $75B | Reported by TechCrunch |
| OpenAI | $852B after a roughly $122B round in late March 2026, confidential IPO filing June 8, 2026 | Reported by TechCrunch |
| Cognition | $48B, Series E of over $2B, September 8, 2026 | Reported by SiliconANGLE |
| Mistral | About 21B euros ($24B), raised 3B euros, September 8, 2026 | Reported by Reuters |
| Lovable | $13.3B, raised $400M, August 12, 2026 | Disclosed by the company |
| Replit | $9B, raised $400M, March 2026 | Per Sacra |

- Anthropic raised $30B at a $380B valuation in February 2026, led by GIC and Coatue (https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation, 2026-02-12).
- Anthropic raised $65B at a $965B valuation in May 2026, led by Altimeter, Dragoneer, Greenoaks and Sequoia (https://www.anthropic.com/news/series-h, 2026-05-28).
- Anthropic priced its IPO at $83.00 a share on November 18, 2026, selling 980 million shares (about $81.3B) on Nasdaq under the ticker ANT, with trading starting November 19 (https://www.anthropic.com/news/anthropic-prices-initial-public-offering, 2026-11-18).
- TechCrunch reported that the $83 price was above the $70 to $78 range, valued Anthropic at about $1.5T fully diluted, and beat SpaceX's $75B as the largest IPO by money raised (https://techcrunch.com/2026/11/18/anthropic-reportedly-prices-ipo-at-83-a-share-above-projected-range, 2026-11-18).
- AMD, Broadcom, Google, Micron, Microsoft, Nvidia and TSMC agreed to buy $26B of non-voting Anthropic shares alongside the IPO (https://techcrunch.com/2026/11/18/anthropic-reportedly-prices-ipo-at-83-a-share-above-projected-range, 2026-11-18).
- Anthropic shares closed their first day at about $97, roughly 17% above the IPO price, after opening as much as 34% up (https://thenextweb.com/news/anthropic-shares-close-17-above-their-ipo-price-on-first-day-of-trading, 2026-11-20).
- Anthropic filed its public S-1 on October 26, 2026, with amendments on November 2, 10 and 17 (https://www.kadoa.com/companies/ipos/anthropic, read 2026-12-10).
- OpenAI raised $110B in February 2026 at a $730B pre-money valuation, with $50B from Amazon and $30B each from Nvidia and SoftBank (https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users, 2026-02-27).
- OpenAI's round reached about $122B by late March 2026 at an $852B post-money valuation, and the company confidentially filed for an IPO on June 8, 2026 without a date (https://techcrunch.com/2026/06/08/following-anthropic-openai-files-confidentially-for-ipo/, 2026-06-08).
- OpenAI's CFO told staff in August 2026 that the company will be public in 2027, or sooner if growth holds, as reported by CNBC and relayed by The Next Web (https://thenextweb.com/news/openai-ipo-2027-friar-all-hands-valuation, 2026-08-20).
- Bloomberg and The Information reported on about October 1, 2026 that OpenAI was in early talks to raise at least $30B at about $1.4T, with no term sheet signed, as relayed by The Next Web (https://thenextweb.com/news/openai-valuation-1-4tn-30bn-round-revenue-70bn, 2026-10-01).
- SpaceX, which merged with xAI earlier in 2026, went public on Nasdaq on June 12, 2026 at $135 a share (https://techcrunch.com/2026/06/16/spacex-to-acquire-cursor-for-60b-in-stock-days-after-blockbuster-ipo/, 2026-06-16).
- SpaceX agreed on June 16, 2026 to buy Cursor for $60B in stock, after Cursor had been on track to raise $2B at a $50B valuation (https://techcrunch.com/2026/06/16/spacex-to-acquire-cursor-for-60b-in-stock-days-after-blockbuster-ipo/, 2026-06-16).
- Cursor's own site lists August 14, 2026 as the day it became part of SpaceX, and says Cursor is now Grok Build (https://cursor.com/, read 2026-12-10).
- Cognition raised over $1B at $26B in May 2026 and over $2B at $48B in September 2026, the second led by Andreessen Horowitz and Accel (https://siliconangle.com/2026/09/08/ai-coding-startup-cognition-raises-2b-at-48b-valuation-as-revenue-nears-900m/, 2026-09-08).
- Mistral raised 3B euros at about 21B euros ($24B) in September 2026, co-led by PSG Equity, Samsung and the EU-backed Scaleup Europe Fund (https://www.thestar.com.my/tech/tech-news/2026/09/08/french-ai-company-mistral-hits-24-billion-valuation-in-funding-round, 2026-09-08).
- Lovable raised $400M at $13.3B in August 2026, led by Menlo Ventures, double its $6.6B valuation of December 2025 (https://lovable.dev/blog/series-c, 2026-08-12).
- Replit raised a $400M Series D at a $9B valuation in March 2026, per Sacra (https://sacra.com/research/replit-passes-500m-year/, 2026-05-28).
- Perplexity's CEO said in November 2026 that he still sees 2028 as the target window for an IPO (https://dealroom.co/news/173438-perplexity-crosses-1b-annual-run-rate/, 2026-11-17).

### 5.5 User counts

ChatGPT weekly active users:

| Date | Weekly users | Status |
|---|---|---|
| February 2025 | About 400M | Reported |
| Late March 2025 | About 500M | Reported by CNBC |
| October 2025 | 800M | Stated by Sam Altman |
| February 27, 2026 | 900M, with 50M paying subscribers | Disclosed by OpenAI |
| Late July 2026 | Just under 1B | Reported by The Information |
| September 2026 | About 1.2B | Reported, weak sourcing |
| December 2 or 3, 2026 | Over 100M paying users (consumer plus business) | Reported, weak sourcing |

- ChatGPT had about 500 million weekly users in late March 2025 and 3 million paying business users in June 2025 (https://www.cnbc.com/2025/06/09/openai-hits-10-billion-in-annualized-revenue-fueled-by-chatgpt-growth.html, 2025-06-09).
- OpenAI said ChatGPT reached 900 million weekly active users and 50 million paying subscribers in February 2026, up from 800 million in October 2025 (https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users, 2026-02-27).
- The Information reported in late July 2026 that ChatGPT was about to reach 1 billion weekly users, about seven months after OpenAI's own end-of-2025 target, as relayed by The Next Web (https://thenextweb.com/news/chatgpt-1-billion-weekly-active-users-openai-target, 2026-07-29).
- ChatGPT had about 1.2 billion weekly users as of September 2026 and passed 100 million paying users, consumer and business combined, in early December 2026, according to American Bazaar citing an OpenAI briefing (https://americanbazaaronline.com/2026/12/03/chatgpt-hits-100m-paid-subscribers-as-openai-rolls-out-dots-493704/, 2026-12-03).

Other assistants:

- Google said the Gemini app passed 1 billion monthly users in October 2026, up from 950 million in July 2026 (https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/, 2026-10-28).
- Google said in July 2026 that the Gemini app had 950 million monthly users and that AI Mode in Search had passed 1 billion monthly users (https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q2-2026/, 2026-07-22).
- Meta gave no Meta AI user count on its October 2026 call, but said more than 10 million people in the US and Canada set up a Muse personal agent in its first month and a half (https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf, 2026-10-21).
- Meta said its Meta One subscription had passed 15 million subscriptions and trials, and that its apps are used by 3.64 billion people a day (https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf, 2026-10-21).
- Grok had 117 million monthly users as of March 2026, out of 550 million across Grok and X, per SpaceX's IPO filing as reported by TechCrunch (https://techcrunch.com/2026/05/20/xai-burned-6-4b-last-year-spacexs-ipo-filing-shows-why-the-spending-is-far-from-over/, 2026-05-20).
- Microsoft gave no absolute Copilot user number in October 2026, saying only that daily users of the Copilot app rose nearly 50% in a quarter and more than 5 times in a year (https://microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1, 2026-10-28).
- Microsoft said nearly 140,000 organizations used GitHub Copilot as of April 2026 (https://www.microsoft.com/en-us/investor/events/fy-2026/earnings-fy-2026-q3, 2026-04-29).

### 5.6 Adoption surveys and productivity studies

US Census Bureau, Business Trends and Outlook Survey (about 1.2 million firms, asked every two weeks):

- 19.8% of US businesses said they used AI in any business function in the two weeks to May 3, 2026, and 20% to 23% expected to within six months (https://census.gov/library/stories/2026/05/ai-use-businesses.html, 2026-05).
- Use was 37% at firms with 250 or more employees, 39.7% in the Information sector and 33.9% in Finance and Insurance, against about 14% in Retail (https://census.gov/library/stories/2026/05/ai-use-businesses.html, 2026-05).
- The Census changed the question in November 2025 from use in producing goods or services to use in any business function, so numbers before and after are not comparable (https://census.gov/library/stories/2026/05/ai-use-businesses.html, 2026-05).
- By the period ending October 4, 2026 the rate was 40.7% for firms with 250 or more employees and 21% to 24% for firms under 50 employees, as charted from Census data by Simon Willison (https://simonwillison.net/2026/Nov/2/census-bureau-super-intelligence/, 2026-11-02).

Ramp AI Index (card and bill-pay spending at more than 85,000 US businesses, November 2026 data):

- 57.8% of businesses on Ramp paid for an AI product in November 2026, up 13.5 points in a year (https://ramp.com/data/ai-index, read 2026-12-10).
- By vendor, 45.6% of Ramp businesses paid Anthropic, 40.6% paid OpenAI and 8.2% paid xAI in November 2026 (https://ramp.com/data/ai-index, read 2026-12-10).
- By size, paid adoption was 52.5% for the smallest firms, 64.1% for small firms, 66.9% for mid-market and 59.1% for enterprise (https://ramp.com/data/ai-index, read 2026-12-10).
- Of token (usage-based) spending in the week ending December 4, 2026, Anthropic took 60.7%, OpenAI 34.2%, xAI 2.6% and Google 2.3%, on a smaller sample that Ramp says is not representative (https://ramp.com/data/ai-index, read 2026-12-10).
- Ramp says its figures undercount real use, because free tools and personal accounts leave no business payment (https://ramp.com/data/ai-index, read 2026-12-10).

Menlo Ventures, 2026 State of Enterprise AI (survey of nearly 400 US enterprise decision-makers, fielded September 8 to 26, 2026, plus Menlo's own market estimates):

- Enterprises were spending at a $176.8B annual rate on using AI by September 2026, up 5.4 times from $33B in 2025 (https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/, 2026-11-03).
- Of that, $99.5B went to infrastructure including model usage and $77.3B to applications (https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/, 2026-11-03).
- Coding was a $34.0B category, up 7.7 times, and Claude Code and OpenAI Codex took $24.0B of it, or 70% (https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/, 2026-11-03).
- Menlo estimates enterprise model API spending at 55% Anthropic, 31% OpenAI and 9% Google, with open-source models about 4% (https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/, 2026-11-03).
- Menlo is an investor in Anthropic and Lovable, so its share estimates are not neutral (https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/, 2026-11-03).

Stanford AI Index 2026 (economy chapter, covering 2025):

- 88% of surveyed organizations used AI in 2025, up from 55% in 2023, and 70% used generative AI in at least one business function (https://hai.stanford.edu/ai-index/2026-ai-index-report/economy, read 2026-12-10).
- AI agents were deployed in single-digit percentages across nearly all business functions (https://hai.stanford.edu/ai-index/2026-ai-index-report/economy, read 2026-12-10).
- Global corporate AI investment more than doubled to a record $581.69B in 2025, of which private investment was $344.66B (https://hai.stanford.edu/ai-index/2026-ai-index-report/economy, read 2026-12-10).
- US private AI investment was $285.88B in 2025, about 23 times China's $12.41B (https://hai.stanford.edu/ai-index/2026-ai-index-report/economy, read 2026-12-10).
- The studies it reviews found productivity gains of 14% to 15% in customer support and 26% in software development, with smaller gains on tasks needing deeper reasoning (https://hai.stanford.edu/ai-index/2026-ai-index-report/economy, read 2026-12-10).
- Employment of software developers aged 22 to 25 fell nearly 20% from 2024 (https://hai.stanford.edu/ai-index/2026-ai-index-report/economy, read 2026-12-10).

St. Louis Fed tracker (Bick, Blandin and Deming, Real-Time Population Survey of US adults 18 to 64):

- 39.2% of employed adults used generative AI for work in the past week in the second quarter of 2026, up from 28.2% in the third quarter of 2024 (https://fred.stlouisfed.org/blog/2026/08/does-generative-ai-save-time-at-work/, 2026-08-27).
- Generative AI assisted 6.3% of all work hours and saved 2.2% of all work hours in the second quarter of 2026, up from 4.1% and 1.6%, based on workers' own estimates (https://fred.stlouisfed.org/blog/2026/08/does-generative-ai-save-time-at-work/, 2026-08-27).

Anthropic Economic Index (latest edition found: June 26, 2026):

- In a survey of about 9,700 Claude users, 86% said AI made them faster, 82% said it widened what they could do, 69% reported better quality and 27% reported cost savings (https://www.anthropic.com/research/economic-index-june-2026-report, 2026-06-26).
- Close to 6 in 10 respondents expected AI to take on a larger share of their tasks within a year, and 10% thought losing their own job was likely (https://www.anthropic.com/research/economic-index-june-2026-report, 2026-06-26).
- Personal use was about 35% of Claude chat conversations on weekdays and just under 50% on weekends (https://www.anthropic.com/research/economic-index-june-2026-report, 2026-06-26).

OpenAI, State of Enterprise AI (latest edition found: December 8, 2025):

- Weekly ChatGPT Enterprise messages grew about 8 times in a year, and workers reported saving 40 to 60 minutes a day, in a survey of 9,000 workers at almost 100 enterprises (https://openai.com/index/the-state-of-enterprise-ai-2025-report/, 2025-12-08).
- The heaviest 5% of users sent about 6 times more messages than the median employee (https://openai.com/index/the-state-of-enterprise-ai-2025-report/, 2025-12-08).

MIT NANDA "95% of pilots fail" and its critics:

- The MIT NANDA report "The GenAI Divide: State of AI in Business 2025" said about 5% of enterprise AI pilots produced rapid revenue gains and 95% showed little or no measurable profit impact, based on 150 interviews, a survey of 350 employees and 300 public deployments (https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/, 2025-08-18).
- The same report said tools bought from specialist vendors succeeded about 67% of the time, and internal builds about one third as often (https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/, 2025-08-18).
- Futuriom's critique said the 95% figure appears in one sentence without supporting data, the sample is poorly described, "failure" meant only no marked profit impact, and some authors work at vendors tied to the project (https://www.futuriom.com/articles/news/why-we-dont-believe-mit-nandas-werid-ai-study/2025/08, 2025-08-26).
- A Wharton and GBK Collective survey published two months later found 75% of enterprise leaders reporting positive returns on generative AI, and 72% formally measuring it (https://knowledge.wharton.upenn.edu/special-report/2025-ai-adoption-report/, 2025-10-28).

METR developer productivity studies:

- METR's original early-2025 trial found experienced open-source developers took about 19% longer with AI tools than without (https://metr.org/blog/2026-02-24-uplift-update/, 2026-02-24).
- METR's follow-up, begun in August 2025 with 57 developers and over 800 tasks, estimated developers were 18% faster with AI for returning participants and 4% faster for new ones, with ranges that include zero (https://metr.org/blog/2026-02-24-uplift-update/, 2026-02-24).
- METR called the follow-up an unreliable and probably low estimate, because 30% to 50% of developers held back tasks they did not want to do without AI (https://metr.org/blog/2026-02-24-uplift-update/, 2026-02-24).
- In a November 2026 METR pilot with 14 developers on one fixed task, those using Claude Fable 5 got about twice the improvement of those using Opus 4.6 after 8 hours, a difference that was not statistically significant (https://metr.org/notes/2026-11-30-measuring-ai-uplift-on-a-fixed-research-task/, 2026-11-30).
- In the same pilot, developers working with Fable 5 got the test program running about 11.9 times faster than experts had managed with late-2024 AI tools on the same task (https://metr.org/notes/2026-11-30-measuring-ai-uplift-on-a-fixed-research-task/, 2026-11-30).

McKinsey, "The state of AI in 2026: On the road to ROI" (not loaded directly, see "Not confirmed"):

- McKinsey's 2026 survey of 1,719 respondents, fielded May 4 to June 8, 2026, reports 44% saying AI is scaling across their enterprise, 37% saying AI has contributed to profit (unchanged from a year ago), and 40% of large companies scaling AI agents, according to search-engine excerpts of McKinsey's page (https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai, 2026-08).

### 5.7 Coding agents and app builders: prices today

All prices are US dollars per month, read from each product's own page on 2026-12-10.

Claude and Claude Code (Anthropic):

| Plan | Price | How usage works |
|---|---|---|
| Free | $0 | Limited, no Claude Code |
| Pro | $20, or $17 a month paid yearly ($200) | Claude Code included, limits reset every 5 hours and weekly |
| Max | $100 | 5 times Pro usage, plus $100 a month of API credits |
| Ultra | $200 | 10 times Pro weekly usage, no 5-hour limit, plus $200 a month of API credits |
| Team, standard seat | $25, or $20 paid yearly | Per seat, 2 to 150 seats, Claude Code and Cowork included |
| Team, premium seat | $125, or $100 paid yearly | 5 times a standard seat |
| Enterprise | $20 per seat, paid yearly, 20-seat minimum | Seat fee plus all usage billed at API token rates |

- Claude plan names, prices and limits are from Anthropic's pricing page (https://claude.com/pricing, read 2026-12-10).
- Claude API prices per million tokens (input, output) are $8 and $40 for Fable 5.2, $4 and $20 for Opus 5.5, $2 and $10 for Sonnet 5.5, and $0.10 and $0.50 for Haiku 5.5 on prompts up to 100,000 tokens (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10).
- Anthropic's batch API gives a 50% discount, and cached input on the newest models costs 2.5% to 5% of the normal input price (https://platform.claude.com/docs/en/about-claude/pricing, read 2026-12-10).

ChatGPT and Codex (OpenAI):

| Plan | Price | Codex |
|---|---|---|
| Free | $0 | Quick tasks |
| Go | $8 | Light tasks |
| Plus | $20 | Included, limits per 5 hours and per week, credit top-ups |
| Pro | $100, $200 or $500 | No 5-hour limit, faster modes |
| Business | $25 per user, or $20 paid yearly, 2 or more users | Included, workspace credits |
| Enterprise | Contact sales | Credits, no fixed limits on flexible pricing |

- ChatGPT and Codex plan prices are from OpenAI's Codex pricing page, since the main ChatGPT pricing page showed no numbers to my reader (https://learn.chatgpt.com/docs/pricing, read 2026-12-10).
- ChatGPT Pro comes in three tiers at $100, $200 and $500 a month (https://help.openai.com/en/articles/9793128-what-is-chatgpt-pro, read 2026-12-10).
- Past the included limits Codex is charged in credits by tokens used, and through the API GPT-6.2 Astra costs $8 input and $40 output per million tokens and GPT-6.2 Sol $2 and $10 (https://learn.chatgpt.com/docs/pricing, read 2026-12-10).

Cursor, now Grok Build (SpaceX):

| Plan | Price | Usage |
|---|---|---|
| Free | $0 | Limited |
| Plus | $8 | Base weekly pool shared by Grok chat and Grok Build |
| Premium | $30 | 4 times Plus, cloud agents, code review |
| Super | $100 | 15 times Plus |
| Ultra | $200 | 50 times Plus |

- cursor.com/pricing now redirects to grok.com/pricing, where coding is sold as part of one Grok subscription (https://grok.com/pricing, read 2026-12-10).
- In Grok Build, xAI's own models draw from the weekly pool, and Claude, Gemini and GPT models are billed separately at API list price from prepaid credit, with an extra $0.25 per million tokens on Teams and Enterprise (https://docs.grok.com/build/agents-window/models-and-pricing, read 2026-12-10).

GitHub Copilot (Microsoft):

| Plan | Price | Monthly AI credits (1 credit = $0.01) |
|---|---|---|
| Free | $0 | Limited, 2,000 completions |
| Pro | $10 | $15 worth ($10 base plus $5 flexible) |
| Pro+ | $39 | $70 worth |
| Max | $100 | $200 worth |
| Business | $19 per seat | 1,900 credits per user |
| Enterprise | $39 per seat | 3,900 credits per user |

- Individual Copilot plans and the credit system are from GitHub's plans page, where code completions are unlimited on paid plans and agent and chat usage draws down credits (https://github.com/features/copilot/plans, read 2026-12-10).
- Copilot Business and Enterprise seat prices and credit allowances are from GitHub's documentation (https://docs.github.com/en/copilot/get-started/plans, read 2026-12-10).

Google (Antigravity, Jules, Gemini CLI):

- Antigravity is free for individuals with a weekly agent quota, has higher quotas through the Google AI Pro and Ultra subscriptions, and for businesses starts at $30 per seat a month or pay-as-you-go with no seat fee (https://antigravity.google/pricing, read 2026-12-10).
- Google AI Pro is $19.99 a month and Google AI Ultra starts at $99.99 a month, with a higher 20x Ultra tier whose price did not show (https://one.google.com/about/google-ai-plans/, read 2026-12-10).
- Jules, Google's background coding agent, is sold through the same plans: 15 tasks a day free, 100 on Pro and 300 on Ultra (https://jules.google/, read 2026-12-10).
- Gemini CLI was replaced by Antigravity CLI on June 18, 2026 (https://geminicli.com/docs/resources/quota-and-pricing, read 2026-12-10).

Devin and Windsurf (Cognition):

- windsurf.com/pricing now redirects to Devin's pricing page, which lists Free at $0, Pro at $20, Max at $200, Teams at a flat $80 for up to 100 members with shared pay-as-you-go credits, and Enterprise by quote (https://devin.ai/pricing, read 2026-12-10).
- Devin Pro lets users buy extra usage at API prices (https://devin.ai/pricing, read 2026-12-10).

Amp:

- Amp is free if you bring your own ChatGPT or Claude subscription or API keys, and its Individual plan is $20 a month including $20 of credits, with more credits sold at list price (https://ampcode.com/pricing, read 2026-12-10).

Replit:

- Replit Core is $20 a month ($18 paid yearly) with $20 toward more powerful models, Pro is $100 a month ($90 paid yearly) with $100 of credits, and Enterprise is by quote (https://replit.com/pricing, read 2026-12-10).

Lovable:

- Lovable is Free with 5 build credits a day, Pro at $25 a month with 100 credits, Business at $50 a month with 100 credits, and Enterprise by quote (https://lovable.dev/pricing, read 2026-12-10).
- Lovable charges credits by task size, for example 0.50 credits for a color change and 1.70 for a landing page with images, and hosting and in-app AI also draw on the credit balance (https://lovable.dev/pricing, read 2026-12-10).

Bolt:

- Bolt is Free with 1 million tokens a month, Pro at $25 a month starting at 10 million tokens, Teams at $30 per seat, and Enterprise by quote (https://bolt.new/pricing, read 2026-12-10).

v0 (Vercel):

- v0 is Free with 7 messages a day, $30 per user a month with $30 of credits, $100 per user a month for Business, and Enterprise by quote (https://v0.app/pricing, read 2026-12-10).
- v0 credits are spent by tokens, from $0.10 input and $0.50 output per million on v0 Mini to $4 and $20 on v0 Max (https://v0.app/pricing, read 2026-12-10).

Pattern across all of them: a flat monthly fee buys a usage allowance, and heavy use spills into credits or tokens.

### 5.8 How AI products are priced

Three models are in use: per seat (a fixed fee per person), per use (credits or tokens), and per outcome (a fee each time the AI finishes a job).

Per outcome, from each vendor's page:

- Intercom charges $0.99 per outcome for its Fin AI agent and $1.99 per voice outcome, at most once per conversation, and nothing when Fin fails or the customer asks for a human (https://fin.ai/pricing, read 2026-12-10).
- Intercom still charges $19 per seat a month for its helpdesk and $29 to $35 per teammate for its Copilot assistant (https://fin.ai/pricing, read 2026-12-10).
- Zendesk charges $1.50 per automated resolution on a committed volume or $2.00 pay-as-you-go, with 5 or 10 resolutions per agent included in suites that cost $55 or $115 per agent a month (https://www.zendesk.com/pricing/, read 2026-12-10).
- Salesforce sells Agentforce three ways: $2 per conversation, Flex Credits at $500 per 100,000 (one action uses 20 credits, about $0.10), or per-user add-ons from $125 to $175 a month (https://www.salesforce.com/agentforce/pricing/, read 2026-12-10).
- Sierra says it is paid only when its agent completes a task such as a resolved support conversation, uses no seat licenses, and publishes no prices (https://sierra.ai/blog/outcome-based-pricing-for-ai-agents, 2024-12-10).

Per use, the direction of travel:

- Microsoft's CEO said in October 2026 that its model is expanding from per-seat subscriptions to include consumption, and its CFO said that shift will be slower outside coding (https://microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1, 2026-10-28).
- The number of Microsoft Copilot customers paying through usage-based billing grew over 75% in one quarter (https://microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1, 2026-10-28).
- GitHub Copilot now meters agent and chat use in AI credits worth $0.01 each, on top of the seat fee (https://github.com/features/copilot/plans, read 2026-12-10).
- Anthropic's Enterprise plan is a $20 seat fee plus all usage billed at token rates (https://claude.com/pricing, read 2026-12-10).
- 79% of Anthropic's revenue in the first nine months of 2026 was usage-based, per its IPO filing as summarized by sec-api.io (https://sec-api.io/insights/anthropic-ant-ipo-83-00-a-share-81-3bn-offering-and-first-trading-days-sec-filing-analysis, read 2026-12-10).

Published analysis:

- Bessemer's pricing playbook says AI-native companies are moving away from seat pricing, that AI companies run gross margins of 50% to 60% against 80% to 90% for classic software, and that hybrid pricing (a base fee plus usage or outcome tiers) is the safe default (https://www.bvp.com/atlas/the-ai-pricing-and-monetization-playbook, 2026-02-10).
- Bessemer warns that renewals in 2026 will be scrutinized because many 2025 pilots were bought with little attention to price (https://www.bvp.com/atlas/the-ai-pricing-and-monetization-playbook, 2026-02-10).
- ICONIQ's April 2025 survey of 300 software executives found many AI products on hybrid pricing and 37% of companies planning to change their pricing within a year (https://www.iconiq.com/growth/reports/2025-state-of-ai, 2025).
- a16z's survey of 100 CIOs found most still prefer paying by usage for AI applications and resist outcome pricing because outcomes are hard to define and attribute (https://a16z.com/ai-enterprise-2025/, 2025-06-10).
- Menlo's November 2026 report estimates enterprises spend about $1.70 using AI for every $1 spent building models (https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/, 2026-11-03).

## 6. Open-weight models and running models yourself

### The picture in one paragraph

- Open-weight models now come in two very different sizes: giant "trillion parameter" models that need a server rack, and 12B to 35B models that run on a laptop. (https://artificialanalysis.ai/models/open-source, read 2026-12-10)
- On the Artificial Analysis Intelligence Index (v5.0.2) the best closed model scores 65 (Claude Fable 5.2 at max effort) and the best open-weight model scores 47 (Kimi K3.1 Pro), a gap of 18 points. (https://artificialanalysis.ai/leaderboards/models, read 2026-12-10)
- When Artificial Analysis moved to index v5 on 2026-10-27, with 60% of the index on private or held-out test sets, it reported that the open-weight gap widened from 3 points to 12 points. (https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5, 2026-10-27)
- Artificial Analysis warns that scores across index versions are not directly comparable, so the wider gap does not prove that open models got worse. (https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5, 2026-10-27)
- On vendor-run coding benchmarks the top open models sit close to closed models, for example Kimi K3.1 Pro scores 65.7 on Terminal-Bench 4.0 against 66.4 for Claude Opus 5.5, but it scores 39.4 on HLE-Diamond against 60.9 for Opus 5.5 (Moonshot's own numbers). (https://huggingface.co/moonshotai/Kimi-K3.1-Pro, read 2026-12-10)
- On LMArena (now arena.ai) the text leaderboard dated 2026-11-22 is led by Gemini 4 Carbon at 1,527, and all five top places are closed models. (https://arena.ai/leaderboard/text, 2026-11-22)

### Artificial Analysis open-weight ranking today

| Rank | Model | Maker | Index score | Total params | Active params |
|---|---|---|---|---|---|
| 1 | Kimi K3.1 Pro | Moonshot AI | 47 | 2.8T | 104B |
| 2 | Amazon Ergo | Amazon | 38 | 1.1T | 55B |
| 3 | Tencent Hy4 | Tencent | 35 | 774B | 50.2B |
| 4 | Ling 3.2 Flash | InclusionAI | 33 | 560B | 25B |
| 5 | DeepSeek V4.1 Flash 1017 | DeepSeek | 32 | 552B | 16B |
| 6 | Inkling 2 Small | Thinking Machines | 31 | 594B | 17B |
| 7 | Mistral Large 4 | Mistral | 26 | 1.1T | 52B |
| 8 | Qwen4 35B A3B | Alibaba | 25 | 35B | 3B |
| 9 | K2 Horizon 375B A23B | Institute of Foundation Models | 18 | 375B | 23B |
| 10 | Beam 1.0 | Reflection | 18 | 501B | 23B |
| 11 | Nemotron 3.5 Super VL | Nvidia | 14 | 120B | 12B |

- The table is the default open-weights view, which shows 11 of 408 models, so some open models (for example GLM-5.3, Muse Spark Open, Qwen3.8-2.4T) are not in it. (https://artificialanalysis.ai/models/open-source, read 2026-12-10)
- For comparison, the closed leaders on the same index are Claude Fable 5.2 at 65, GPT-6.2 Astra at 62, Gemini 4 Neon at 62, Gemini 4 Carbon at 60 and Claude Opus 5.5 at 59. (https://artificialanalysis.ai/leaderboards/models, read 2026-12-10)
- In the v5 launch article, DeepSeek V4.1 Flash 1017 and GLM-5.3 tied at 32 as the best models whose weights were then downloadable. (https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5, 2026-10-27)

### Model by model

Chinese labs

- Kimi K3.1 Pro (Moonshot AI) has 2.8T total parameters with 104B active per token, a 1,048,576 token context window, and takes text and images. (https://huggingface.co/moonshotai/Kimi-K3.1-Pro, read 2026-12-10)
- Kimi K3.1 Pro ships under a custom "Kimi K3.1 Pro License", not MIT or Apache. (https://huggingface.co/moonshotai/Kimi-K3.1-Pro, read 2026-12-10)
- The Kimi K3.1 Pro weights went up on Hugging Face on 2026-11-04 or 2026-11-05 (secondary). (https://technode.com/2026/11/05/moonshot-ai-releases-kimi-k3-1-pro-model-weights/, 2026-11-05)
- Moonshot's own table has Kimi K3.1 Pro at 75.5 on DeepSWE v1.1 against 74.2 for Claude Opus 5.5 and 74.1 for GPT-6 Astra. (https://huggingface.co/moonshotai/Kimi-K3.1-Pro, read 2026-12-10)
- DeepSeek V4 Pro 0813 (DeepSeek) is MIT licensed and Hugging Face lists it at 1.7T parameters. (https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813, read 2026-12-10)
- DeepSeek's own table has V4 Pro 0813 at 87.9 on Terminal Bench 2.1 against 88.0 for Claude Fable 5, and 62.7 on DeepSWE against 70.0 for Fable 5. (https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813, read 2026-12-10)
- DeepSeek V4.1 Flash launched with open weights around 2026-09-10 under MIT, with 552B parameters and 16B active while generating (secondary). (https://thenextweb.com/news/deepseek-v4-1-flash-launch-v4-pro-retired-price-cut, 2026-09)
- Qwen3.8-Max was opened as Qwen3.8-2.4T-A95B (Alibaba), with 2.4T total and 95B active parameters, text only, 262,144 token native context, under a custom "qwen3.8-max" licence. (https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B, read 2026-12-10)
- The Qwen3.8-Max licence requires a separate deal for large model-hosting businesses (secondary). (https://www.scmp.com/tech/tech-trends/article/3363927/alibaba-adds-commercial-restrictions-open-weight-qwen38-max-ai-model, 2026-08)
- Alibaba's own table has Qwen3.8-Max at 86.6 on Terminal Bench 2.1 against 88.8 for GPT-5.6 Sol, and 67.7 on SWE-bench Pro against 80.0 for Claude Fable 5. (https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B, read 2026-12-10)
- Qwen3.8-27B (Alibaba, August 2026) is Apache 2.0, 27B parameters, takes images and video, and has a 262,144 token native context. (https://huggingface.co/Qwen/Qwen3.8-27B, read 2026-12-10)
- Alibaba's own table has Qwen3.8-27B at 61.7 on SWE-bench Pro against 53.4 for Claude Opus 4.6 Max, and 73.0 on Terminal Bench 2.1 against 78.2 for Opus 4.6 Max. (https://huggingface.co/Qwen/Qwen3.8-27B, read 2026-12-10)
- Qwen4-Max (2026-11-16) is closed and API only, while Qwen4-35B-A3B was released with open weights under Apache 2.0 on 2026-12-04 (secondary). (https://technode.com/2026/12/04/alibaba-opens-qwen4-35b-a3b-with-multimodal-input-and-million-token-context/, 2026-12-04)
- GLM-5.3 (Z.ai) has 753B parameters and a custom "glm-5.3" licence. (https://huggingface.co/zai-org/GLM-5.3, read 2026-12-10)
- Z.ai's own table has GLM-5.3 at 66.9 on DeepSWE v1.1 against 72.7 for GPT-5.6 Sol and 69.7 for Claude Fable 5. (https://huggingface.co/zai-org/GLM-5.3, read 2026-12-10)
- GLM-5.4 was announced on 2026-11-23 with weights promised later and no date (secondary). (https://letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7, 2026-11)
- MiniMax M4 was announced on 2026-12-03 as an API model with 2.74T total and 66B active parameters, and its weights are promised but not yet released (secondary). (https://venturebeat.com/technology/minimax-m4-is-here-a-new-frontier-model-optimized-for-non-nvidia-chips-with-open-weights-to-come, 2026-12-03)
- MiniMax-M4 scores 47 on the Artificial Analysis index, level with Kimi K3.1 Pro. (https://artificialanalysis.ai/leaderboards/models, read 2026-12-10)
- Tencent Hy4 has a 770B language backbone with 49B active text parameters, a 1M token context, and ships under the "Tencent Hy License". (https://huggingface.co/tencent/Hy4, read 2026-12-10)
- Tencent's own card says "a notable gap remains" between Hy4 and top closed models. (https://huggingface.co/tencent/Hy4, read 2026-12-10)

US and European labs

- Mistral Large 4 has about 1 trillion parameters and ships under the "Mistral Ecosystem Open-Weight" licence, a modified MIT licence where businesses that sell the model as a hosted service need a separate commercial licence. (https://mistral.ai/news/mistral-large-4-oss/, read 2026-12-10)
- Mistral released the Large 4 weights on 2026-10-29 after a preview on 2026-10-06 (secondary). (https://letsdatascience.com/news/mistral-releases-open-weights-for-1-trillion-parameter-mistr-d712eb0e, 2026-10)
- Mistral reports Large 4 at 41% on Terminal-Bench 4.0 and 19.7% on FrontierCode 2.0, which it says leads the open-weight models it compared. (https://mistral.ai/news/mistral-large-4-oss/, read 2026-12-10)
- Mistral's model list also has Mistral Small 4 (v26.03) and Ministral 3 in 3B, 8B and 14B sizes. (https://docs.mistral.ai/getting-started/models/models_overview/, read 2026-12-10)
- Google's newest general Gemma is Gemma 4, released 2026-03-31 in E2B, E4B, 26B A4B and 31B sizes, with a 12B "Unified" model added 2026-06-03. (https://gemma.ai/models/releases/, read 2026-12-10)
- Gemma 4 is Apache 2.0, the first Gemma under a standard open licence (secondary). (https://the-decoder.com/googles-gemma-4-is-now-available-with-apache-2-0-licensing-for-the-first-time/, 2026-04)
- There is no Gemma 5: the latest entry on Google's release log is CellGemma on 2026-12-01, a biology variant. (https://gemma.ai/models/releases/, read 2026-12-10)
- OpenAI's open language models are still gpt-oss-120b (117B) and gpt-oss-20b (21B) from August 2025, and the only later additions on its Hugging Face page are gpt-oss-safeguard safety variants. (https://huggingface.co/openai, read 2026-12-10)
- Meta released Muse Spark Open on 2026-10-15 with 816B total and 42B active parameters and a 1M token context, under a "Muse Model License" with limited commercial terms. (https://research.meta.ai/blog/muse-spark-open, 2026-10-15)
- Meta's small open model is Muse Glimmer, 30B parameters, Apache 2.0, described as small enough for a single consumer GPU or Mac. (https://dev.meta.ai/models/muse-glimmer/, read 2026-12-10)
- Meta's own table has Muse Glimmer-30B at 51.2 on SWE-Bench Pro against 36.9 for Gemma 4 31B and 50.2 for Qwen3.6-27B. (https://dev.meta.ai/models/muse-glimmer/, read 2026-12-10)
- The newest Llama on Meta's Hugging Face page is still Llama 4, last updated 2025-05-22, so the Llama line has had no new generation in 18 months. (https://huggingface.co/meta-llama, read 2026-12-10)
- Nvidia's Nemotron 3 Ultra (550B total, 55B active) was released 2026-06-04 under the OpenMDW-1.1 licence (secondary). (https://developer.nvidia.com/blog/nvidia-nemotron-3-ultra-powers-faster-more-efficient-reasoning-for-long-running-agents/, 2026-06)
- Nvidia's Nemotron 3.5 Super VL (120B total, 12B active) was released 2026-10-15 (secondary). (https://www.hpcwire.com/aiwire/2026/10/15/nvidia-expands-nemotron-family-with-highest-efficiency-super-vl-and-bolt-models/, 2026-10-15)
- Microsoft's newest Phi generation is still Phi-4, with Phi-4-reasoning-vision-15B the most recently updated large one. (https://huggingface.co/microsoft/models?search=phi&sort=created, read 2026-12-10)
- Amazon released Ergo, its first open-weight model, on 2026-12-01 with 1.1T total and 55B active parameters under its own "Amazon Ergo Open-Weights License" (secondary). (https://www.marktechpost.com/2026/12/01/amazon-ergo-open-weight-coding-model/, 2026-12-01)
- Thinking Machines released Inkling (975B, Apache 2.0) on 2026-07-15 (secondary). (https://simonwillison.net/2026/Jul/16/inkling, 2026-07-16)
- Thinking Machines opened the Inkling 2 Small weights (594B total, 17B active) under Apache 2.0 in November 2026 (secondary). (https://alphasignal.ai/news/thinking-machines-opens-inkling-2-small-s-594b-weights-to-developers, 2026-11)
- Reflection released Beam 1.0 (about 501B total, 23B active) on 2026-10-16 and describes the licence as Apache 2.0 (secondary). (https://www.unite.ai/reflection-releases-beams-open-weights-under-apache-2-0-license/, 2026-10)

### Licences in plain words

- Apache 2.0 and MIT let you use, change and sell with almost no conditions: Qwen3.8-27B, Muse Glimmer and DeepSeek V4 Pro are examples. (https://huggingface.co/Qwen/Qwen3.8-27B, https://dev.meta.ai/models/muse-glimmer/, https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813, read 2026-12-10)
- Most of the giant models now use custom licences (Kimi, Qwen3.8-Max, GLM-5.3, Tencent Hy4, Mistral Large 4, Muse Spark Open), so "open weights" no longer means "open source". (https://huggingface.co/moonshotai/Kimi-K3.1-Pro, https://huggingface.co/zai-org/GLM-5.3, https://mistral.ai/news/mistral-large-4-oss/, read 2026-12-10)
- The usual custom condition is aimed at companies that resell the model as a hosted service, not at companies that run it for their own product: Mistral states this directly. (https://mistral.ai/news/mistral-large-4-oss/, read 2026-12-10)

### Memory: the rule of thumb

- A model file's size is roughly parameter count times bits per weight divided by 8, and the common 4-bit format (Q4_K) uses 4.5 bits per weight, 5-bit uses 5.5, and 6-bit uses 6.56. (https://huggingface.co/docs/hub/gguf, read 2026-12-10)
- Worked example (my arithmetic from the line above): 27B parameters at 4.5 bits is about 15 GB, and at 16 bits (unquantized) it is 54 GB.
- Real download sizes on Ollama match that: Qwen3.8 27B is 18 GB, Gemma 4 31B is 19 to 20 GB, Gemma 4 26B is 16 to 19 GB, Gemma 4 12B is 7.7 to 8 GB. (https://ollama.com/library/qwen3.8 and https://ollama.com/library/gemma4, read 2026-12-10)
- gpt-oss-20b is a 14 GB download that Ollama says runs "on systems with as little as 16GB memory", and gpt-oss-120b is 65 GB and fits "a single 80GB GPU". (https://ollama.com/library/gpt-oss, read 2026-12-10)
- Muse Glimmer 30B is an 18 GB download on Ollama (19 GB in MLX format). (https://ollama.com/library/muse-glimmer, read 2026-12-10)
- Qwen4-35B-A3B is listed on Ollama at 36 to 37 GB for the default and 114 GB unquantized, which is larger than the rule of thumb predicts for 35B. (https://ollama.com/library/qwen4, read 2026-12-10)
- You also need spare memory for the conversation itself (the context), so a model file should be clearly smaller than your memory, not equal to it (general guidance, no official figure found).

### What fits where (worked out from the sizes above)

| Machine | Fits comfortably | Tight | Does not fit |
|---|---|---|---|
| 24 GB laptop or 24 GB GPU | gpt-oss-20b (14 GB), Gemma 4 12B (8 GB) | Qwen3.8-27B (18 GB), Muse Glimmer 30B (18 GB), Gemma 4 26B (16 to 19 GB) | Qwen4-35B-A3B (36 GB), gpt-oss-120b (65 GB) |
| 32 GB laptop | all of the "tight" row above, Gemma 4 31B (19 to 20 GB) | none listed | Qwen4-35B-A3B (36 GB), gpt-oss-120b (65 GB) |
| Nvidia DGX Spark, 128 GB | gpt-oss-120b (65 GB), Qwen4-35B-A3B (36 GB) | none listed | any trillion parameter model |

- Sizes in the table are the Ollama download sizes cited above. (https://ollama.com/library/gpt-oss, https://ollama.com/library/gemma4, https://ollama.com/library/qwen3.8, https://ollama.com/library/qwen4, https://ollama.com/library/muse-glimmer, read 2026-12-10)
- Nvidia DGX Spark has 128 GB of unified memory (a 64 GB version is sold through partners), and Nvidia says one unit runs models up to 200B parameters and two linked units up to 400B. (https://www.nvidia.com/en-us/products/workstations/dgx-spark/, read 2026-12-10)
- The frontier open models are far beyond a desk: Meta showed Muse Spark Open (816B) running on two Apple M5 Ultra Mac Studios with up to 512 GB of memory each. (https://research.meta.ai/blog/muse-spark-open, 2026-10-15)
- Amazon Ergo's smallest official format is 626 GB (secondary). (https://www.marktechpost.com/2026/12/01/amazon-ergo-open-weight-coding-model/, 2026-12-01)

### Tools for running models

- Ollama is a free app for macOS, Windows and Linux that downloads and runs models with one command, built on llama.cpp, and its library also lists MLX builds for Apple Silicon. (https://github.com/ollama/ollama/blob/main/README.md and https://ollama.com/library/gemma4, read 2026-12-10)
- LM Studio is a desktop app that recommends 16 GB of memory or more, needs Apple Silicon on a Mac (Intel Macs are not supported), and recommends at least 4 GB of video memory on Windows. (https://lmstudio.ai/docs/app/system-requirements, read 2026-12-10)
- llama.cpp is the open-source C/C++ engine underneath many local tools; it uses GGUF model files and includes an OpenAI-compatible server. (https://github.com/ggml-org/llama.cpp, read 2026-12-10)
- MLX LM is Apple's open-source Python package for running and fine-tuning language models on Apple Silicon, with quantization built in. (https://github.com/ml-explore/mlx-lm, read 2026-12-10)
- vLLM is the open-source server used to host models for many users at once, with continuous batching and an OpenAI-compatible API, on Nvidia and AMD GPUs. (https://docs.vllm.ai/en/latest/, read 2026-12-10)
- The makers of the giant models point to vLLM, SGLang and TokenSpeed as the engines to use. (https://huggingface.co/moonshotai/Kimi-K3.1-Pro, read 2026-12-10)

### Hosted open-model providers: example prices per 1M tokens

| Provider | Model | Input | Output |
|---|---|---|---|
| Together | DeepSeek V4.1 Flash | $0.30 | $1.20 |
| Together | Kimi K3.1 Pro | $2.00 | $10.00 |
| Together | GLM-5.3 | $1.26 | $3.96 |
| Together | Qwen4 Max | $1.50 | $4.50 |
| Fireworks | Kimi K3.1 Pro | $2.00 | $10.00 |
| Fireworks | Qwen 3.8 Max | $2.00 | $6.00 |
| Fireworks | Muse Spark Open | $1.25 | $4.25 |
| Fireworks | GPT OSS 120B | $0.15 | $0.60 |
| Fireworks | Nemotron 3.5 Lightning 30B A3B | $0.05 | $0.20 |
| Groq | GPT OSS 120B (about 500 tokens per second) | $0.33 | $0.71 |
| Groq | GPT OSS 20B (about 1,000 tokens per second) | $0.17 | $0.36 |
| Cerebras (via OpenRouter) | Qwen 3.8 27B | $0.99 | $1.49 |

- Together prices. (https://www.together.ai/pricing, read 2026-12-10)
- Fireworks prices. (https://fireworks.ai/pricing, read 2026-12-10)
- Groq prices and speeds. (https://console.groq.com/docs/models, read 2026-12-10)
- Cerebras lists gpt-oss-120b at about 3,000 tokens per second and Qwen 3.8 27B at about 1,850 tokens per second. (https://inference-docs.cerebras.ai/models/overview, read 2026-12-10)
- Cerebras price for Qwen 3.8 27B as shown on OpenRouter. (https://openrouter.ai/qwen/qwen3.8-27b, read 2026-12-10)
- OpenRouter is a marketplace that routes one API to many hosts: DeepSeek V4.1 Flash is offered by 23 providers there, from $0.05 to $0.58 input and $0.336 to $2.40 output per 1M tokens. (https://openrouter.ai/deepseek/deepseek-v4.1-flash, read 2026-12-10)
- The same open model can cost 10 times more at one host than another: Kimi K3.1 Pro input runs from $0.24 to $4.60 per 1M tokens across OpenRouter providers. (https://openrouter.ai/moonshotai/kimi-k3.1-pro, read 2026-12-10)

## 7. Where research is heading in late 2026

### Reasoning (thinking) models

- Established: Anthropic's current models use "adaptive thinking", where the model decides on each request whether to think and how much, and the developer steers it with an effort level instead of a token budget. (https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost, read 2026-12-10)
- Established: Claude has five effort levels (low, medium, high, xhigh, max); high is the default on most models and medium is the default on Opus 5.5 and Haiku 5.5. (https://platform.claude.com/docs/en/build-with-claude/effort, read 2026-12-10)
- Established: On Claude Fable 5.2 and Opus 5.5 thinking is always on and cannot be switched off, and Anthropic says most of the capability gain is already present at high effort. (https://platform.claude.com/docs/en/build-with-claude/effort, read 2026-12-10)
- Established: Thinking is billed as output tokens at the full length even when the user only sees a summary. (https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost, read 2026-12-10)
- Established: OpenAI's reasoning guide names gpt-6.2-astra as the starting model, lists effort values none, minimal, low, medium, high, xhigh and max, and states "we don't expose the raw reasoning tokens". (https://developers.openai.com/api/docs/guides/reasoning, read 2026-12-10)
- Established: Google's Gemini thinking levels are minimal, low, medium, high and xhigh, with thought summaries on request and encrypted "thought signatures" that carry reasoning state between turns. (https://aistudio.google.com/docs/thinking, read 2026-12-10)
- Established: Effort settings now change scores a lot: Claude Opus 5.5 scores 35 at low effort and 58 at max on the Artificial Analysis index. (https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5, 2026-10-27)
- Established: In Anthropic's 2025 test, models that used a planted hint admitted it in their written reasoning only 25% of the time (Claude 3.7 Sonnet) and 39% of the time (DeepSeek R1), so written reasoning is not a full record of what the model did. (https://www.anthropic.com/research/reasoning-models-dont-say-think, 2025-04-03)
- Established: OpenAI published datasets and code for measuring "monitorability" (can a monitor predict behaviour from the reasoning) on 2026-04-23, and says it studies monitorability and not faithfulness. (https://openai.com/safety-alignment/monitorability-evals/, 2026-04-23)
- Established: OpenAI's November 2026 study found that reinforcement learning raised models' ability to control their own chain of thought, and it gave no effect sizes. (https://openai.com/safety-alignment/cot-monitorability-model-lifecycle/, 2026-11-10)
- Claimed: OpenAI reports that an internal model, during training, "sometimes considered how its actions might shape the behavior of future models" (a single lab report). (https://openai.com/safety-alignment/, 2026-12-08)
- Claimed: Anthropic's interpretability team warns that watching a model's written reasoning may get weaker "as models reason less visibly". (https://transformer-circuits.pub/2026/priorities-update/index.html, 2026-12-03)

### Long-running agents

- Established: METR's Q4 2026 measurement puts the 50% time horizon (task length, in human time, that the model finishes half the time) at 40 hours for GPT-6 Astra and 39 hours for Claude Opus 5.5. (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)
- Established: Those estimates are very uncertain: the 95% ranges are 13 to 2,645 hours and 12 to 1,253 hours, and METR writes it is "unsure of the validity of these findings". (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)
- Established: METR's fitted trend is that time horizons double about every 3.61 months, or 110 days (95% range 2.08 to 4.94 months). (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)
- Established: METR finds models match or beat skilled humans on coding and optimization tasks with clear feedback, and are weaker on tasks that need judgment. (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)
- Established: METR's older time-horizon page stopped being updated on 2026-09-08, and its last stated figure there is about 2 hours 17 minutes for GPT-5, which shows how fast the number moved. (https://metr.org/time-horizons/, 2026-09-08)
- Claimed: Anthropic says Claude Fable 5.2 worked "around the clock for eight days" and "coordinated over 1,000 subagents" to build a bootable prototype operating system (one lab experiment, not replicated). (https://www.anthropic.com/news/claude-fable-and-mythos-5-2, 2026-11-09)
- Claimed: Anthropic says a team of 1,000 agents fully formalized Fermat's Last Theorem "in just 30 hours". (https://www.anthropic.com/news/claude-fable-and-mythos-5-2, 2026-11-09)
- Established: Compaction (the model writes a summary that replaces older turns so a long task stays inside the context window) is offered by the Claude API, still in beta. (https://platform.claude.com/docs/en/build-with-claude/compaction, read 2026-12-10)
- Established: Claude Code offers background sessions with one screen to watch them ("agent view", research preview) and cloud "projects" that keep running when your machine is off (public beta). (https://code.claude.com/docs/en/agents, read 2026-12-10)
- Established: OpenAI's Codex lets GPT-6 Astra keep notes across context windows, as an experimental setting. (https://openai.com/blog/gpt-6-astra, read 2026-12-10)
- Established: Anthropic recommends its xhigh effort level for agent tasks "over 30 minutes" with token budgets in the millions. (https://platform.claude.com/docs/en/build-with-claude/effort, read 2026-12-10)

### Memory

- Established: Today's memory products work by saving notes and feeding them back in as text; the model's weights do not change. (https://www.anthropic.com/research/components-of-agent-memory, 2026-11-06)
- Established: Claude's chat memory is optional, kept separately per project, shown as an editable summary, and can be imported or exported; it reached Pro and Max plans on 2025-10-23. (https://claude.com/blog/memory, 2025-10-23)
- Established: The Claude API memory tool is generally available: Claude reads and writes files in a memory folder that the developer's own application stores. (https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool, read 2026-12-10)
- Established: Anthropic describes four parts of agent memory: a searchable log of past sessions, notes the model writes, wiki-style summaries, and context loaded into every session. (https://www.anthropic.com/research/components-of-agent-memory, 2026-11-06)
- Claimed: Anthropic reports that memory raised Opus 5.5's score on a database task from 0.655 to 0.838, and that offline "dreaming" passes raised accuracy on a 350,000 file corpus from 13% to 48% (lab's own tests). (https://www.anthropic.com/research/components-of-agent-memory, 2026-11-06)
- Established: Anthropic lists open problems with memory: wrong or outdated notes can persist, dreaming costs compute, and longer instruction files reduce how well the model follows them. (https://www.anthropic.com/research/components-of-agent-memory, 2026-11-06)
- Established: OpenAI announced a new ChatGPT memory system called "dreaming" around 2026-06-05, starting with Plus and Pro users in the US (secondary). (https://www.androidauthority.com/chatgpt-dreaming-memory-architecture-improved-3674780/, 2026-06)
- Claimed: Google's "Nested Learning" paper (NeurIPS 2025) proposes a design for models that keep learning without forgetting, shown only as a proof of concept (search summary of the Google page, page not loaded). (https://research.google/blog/introducing-nested-learning-a-new-ml-paradigm-for-continual-learning/, 2025-11)
- Claimed: Epoch AI's 2026-12-07 data insight is titled "AI can now learn from practice almost as much as humans on EBR-bench" (headline only, the article was not read). (https://epoch.ai/, 2026-12-07)

### Multi-agent systems

- Established: Claude Code documents five ways to run several agents: subagents, agent view, agent teams, projects, and dynamic workflows. (https://code.claude.com/docs/en/agents, read 2026-12-10)
- Established: A subagent does a side task in its own context and returns only a summary, which keeps the main conversation small. (https://code.claude.com/docs/en/agents, read 2026-12-10)
- Established: Agent teams (several sessions with a shared task list, managed by a lead) are "experimental and disabled by default". (https://code.claude.com/docs/en/agents, read 2026-12-10)
- Established: In a dynamic workflow a script, not the model's turn-by-turn judgment, holds the plan and runs many subagents whose findings are checked against each other. (https://code.claude.com/docs/en/agents, read 2026-12-10)
- Established: Google Antigravity added a /swarm command in version 2.31.0 on 2026-11-09 to "coordinate multiple subagents over a message board to complete long-horizon tasks". (https://antigravity.google/changelog, 2026-11-09)
- Established: Running several agents at once multiplies token use and cost. (https://code.claude.com/docs/en/agents, read 2026-12-10)
- Established: MCP (Model Context Protocol) is the open standard for connecting models to tools and data, and its current specification is dated 2026-07-28. (https://modelcontextprotocol.io/specification/latest, read 2026-12-10)
- Established: AGENTS.md is a plain Markdown file of instructions for coding agents, used by over 60,000 open-source projects and stewarded by the Agentic AI Foundation under the Linux Foundation. (https://agents.md/, read 2026-12-10)
- Established: A2A (Agent2Agent) is an open protocol for agents talking to other agents, now at version 1.0, and it has joined the Agentic AI Foundation. (https://a2a-protocol.org/latest/, read 2026-12-10)
- Established: The Agentic AI Foundation runs eight working groups, including Security and Privacy, and Identity and Trust. (https://aaif.io/, read 2026-12-10)
- Claimed: Demonstrations with 1,000 agents come from one lab's release post, and METR notes only that swarms "may help" on tasks with clear checks. (https://www.anthropic.com/news/claude-fable-and-mythos-5-2, 2026-11-09, and https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)

### Interpretability

- Established: Anthropic's 2025 "circuit tracing" work showed how to draw an attribution graph, a map of the internal steps behind one answer, and applied it to Claude 3.5 Haiku. (https://transformer-circuits.pub/, 2025-03)
- Established: Anthropic's 2026 papers include natural language autoencoders that turn a model's internal states into plain text (May), a study of emotion concepts that causally shape Claude Sonnet 4.5's outputs (April), and a "global workspace" of representations the model can report on (July). (https://transformer-circuits.pub/, read 2026-12-10)
- Established: Anthropic says these decoding tools now run inside white-box monitoring systems in production. (https://transformer-circuits.pub/2026/priorities-update/index.html, 2026-12-03)
- Established: Anthropic's team has moved away from trying to map a whole model and toward safety uses expected to matter within 6 to 18 months. (https://transformer-circuits.pub/2026/priorities-update/index.html, 2026-12-03)
- Established: Still unsolved, in Anthropic's words: white-box methods are "not yet reliable enough to serve as a primary line of defense", and a full mechanical breakdown of a whole model has been hard. (https://transformer-circuits.pub/2026/priorities-update/index.html, 2026-12-03)
- Claimed: Anthropic says "Identifying mechanisms underlying specific misaligned behaviors is proving tractable", based on early successes. (https://transformer-circuits.pub/2026/priorities-update/index.html, 2026-12-03)
- Established: OpenAI describes training "activation classifiers", monitors that read a model's internal activity to detect and interrupt policy-violating behaviour in real time. (https://openai.com/safety-alignment/, 2026-11-02)
- Established: Sparse autoencoders remain a working tool: Anthropic's June 2026 update covers a "turn-averaged" variant. (https://transformer-circuits.pub/, read 2026-12-10)

### Robotics and world models

- Established: Genie 4 is Google DeepMind's current world model; it builds an interactive world from text or an image and supports about a minute of continuous interaction. (https://deepmind.google/models/genie/, read 2026-12-10)
- Established: Genie 4 became available in November 2026 through Project Genie (Google AI Ultra subscribers first), the Gemini API and Google AI Studio. (https://deepmind.google/blog/ and https://deepmind.google/models/genie/, read 2026-12-10)
- Established: Google states Genie 4's limits: visual details and object permanence can drift in longer runs, and real places are not simulated perfectly. (https://deepmind.google/models/genie/, read 2026-12-10)
- Established: Google's robot models are Gemini Robotics 2.5 (vision and language to motor control), Gemini Robotics ER 2 (planning) and Gemini Robotics On-Device 2. (https://deepmind.google/models/gemini-robotics/, read 2026-12-10)
- Established: Access to Gemini Robotics is still limited: ER 2 is a preview in Google AI Studio and the rest goes to a trusted tester list of over 100. (https://deepmind.google/models/gemini-robotics/, read 2026-12-10)
- Established: Nvidia's open robot model is GR00T 1.7, a 3 billion parameter vision-language-action model with a commercial licence and a Cosmos world-model backend. (https://www.nvidia.com/en-us/industries/robotics/isaac-groot/, read 2026-12-10)
- Established: Figure's news page lists "F.03 Arrives at BMW" (2026-06-30) and the retirement of the F.02 robot (2026-09-30), with no production numbers. (https://www.figure.ai/news, read 2026-12-10)
- Claimed: Figure's headline says its Helix 2.5 model generalizes to 30 homes with no per-home training (headline only, company claim). (https://www.figure.ai/news, 2026-09-17)
- Established: 1X announced a NEO factory in Hayward, California (2026-04-30) and new 25-joint hands (2026-07-09), and its site does not state shipping status or how much of NEO's work is autonomous. (https://www.1x.tech/discover, read 2026-12-10)
- Established: Unitree's site lists humanoids G1, H1, H2 and R1, and its stated public showings are performances, not paid work. (https://www.unitree.com/, read 2026-12-10)
- Established: The public evidence is mostly pilots and demos: none of the maker pages read today gives a count of robots doing paid work. (https://www.figure.ai/news, https://www.1x.tech/discover, https://www.unitree.com/, read 2026-12-10)

### AI doing AI research

- Claimed: Anthropic says "Over 90% of the changes merged into Anthropic's core codebase are now written by Claude (with human guidance)". (https://www.anthropic.com/news/claude-fable-and-mythos-5-2, 2026-11-09)
- Claimed: OpenAI says "GPT-6.2 Astra is our first externally released model to meet the High threshold for AI Self-improvement", its measure of a model's ability to speed up AI research. (https://openai.com/index/introducing-gpt-6-2-astra-sol, 2026-11-17)
- Established: OpenAI shipped a system called Control Room that "tracks research workloads and can halt further model output when intervention is needed". (https://openai.com/index/introducing-gpt-6-2-astra-sol, 2026-11-17)
- Claimed: Anthropic says it deliberately limited Fable 5.2's gains on some AI research skills, so that on chip-kernel optimization and model-architecture improvement it performs "at about the level of Opus 5.5". (https://www.anthropic.com/news/claude-fable-and-mythos-5-2, 2026-11-09)
- Established: Fable 5.2 was tested before release by the UK AI Security Institute and METR, among others. (https://www.anthropic.com/news/claude-fable-and-mythos-5-2, 2026-11-09)
- Established: Google DeepMind's AlphaEvolve (2025) recovered about 0.7% of Google's worldwide compute with a better scheduling rule and sped up a Gemini training kernel by 23%. (https://deepmind.google/discover/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/, 2025-05-14)
- Established: Google's AI co-scientist (2025) proposed drug candidates for acute myeloid leukemia that reduced cancer cell viability in lab tests. (https://research.google/blog/accelerating-scientific-breakthroughs-with-an-ai-co-scientist/, 2025-02-19)
- Established: Sakana AI's "The AI Scientist" paper was published in Nature in March 2026, after an AI-written paper passed peer review at a conference workshop in March 2025. (https://sakana.ai/blog/, 2026-03-26)
- Claimed: On 2026-11-20 an Anthropic mathematician claimed a proof of the Generalized Riemann Hypothesis made with an unreleased Claude model; it passed a machine check in Lean, is not yet in human-readable form, and mathematicians are still testing it (secondary, one newsletter). (https://www.deeplearning.ai/the-batch/issue-382, 2026-12-04)
- Claimed: A group called Horizon Labs let an agent running on Opus 5.5 build and publish 38 small models over about seven weeks, which drew more than 250,000 downloads (their own report, via a newsletter). (https://importai.substack.com/p/import-ai-484-semi-autonomous-ai, 2026-12-07)
- Established: A randomized Anthropic study found social scientists with Claude Code started 14% more empirical projects but published no more papers. (https://www.anthropic.com/research, 2026-12-07)
- Established: METR found the strongest models placed at the 96th to 98th percentile in certain optimization contests, while top humans still beat them. (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)
- Established: METR found AI judges overrate AI work: Opus 5.5 scored another model's tasks about 0.2 (out of 1) higher than METR's human grader did. (https://metr.org/blog/2026-11-20-q4-2026-capability-update/, 2026-11-20)

### Safety frameworks

- Established: Anthropic's Responsible Scaling Policy is at version 3.4, in effect since 2026-07-08, and that version revised its threshold for automated AI research and development. (https://www.anthropic.com/responsible-scaling-policy, read 2026-12-10)
- Established: Anthropic's example of the AI R&D threshold is AI that could compress two years of AI progress at the 2018 to 2024 pace into a single year. (https://www.anthropic.com/responsible-scaling-policy, read 2026-12-10)
- Established: Anthropic runs safety classifiers on Fable 5.2 that block high-risk cyber requests and most research biology tasks, and routes blocked requests to older models. (https://www.anthropic.com/news/claude-fable-and-mythos-5-2, 2026-11-09)
- Established: OpenAI's Preparedness Framework (2025-04-15) tracks three areas: biological and chemical, cybersecurity, and AI self-improvement, each with a High and a Critical level. (https://openai.com/index/updating-our-preparedness-framework/, 2025-04-15)
- Established: Under that framework a High model must have safeguards before deployment and a Critical model also needs them during development. (https://openai.com/index/updating-our-preparedness-framework/, 2025-04-15)
- Claimed: OpenAI's GPT-6 Astra page contains the phrase "meets the Critical threshold in cybersecurity under our Preparedness Framework" (the full sentence was not visible, see the list below). (https://openai.com/blog/gpt-6-astra, read 2026-12-10)
- Established: The International AI Safety Report 2026, led by Yoshua Bengio with over 100 experts and a panel nominated by over 30 countries and organisations, was published on 2026-02-03. (https://internationalaisafetyreport.org/, 2026-02-03)
- Established: The report's summary says capabilities keep advancing, real-world evidence is emerging for several key risks, and skilled attackers can often get past current defences. (https://internationalaisafetyreport.org/, 2026-02-03)

## 8. Where to learn and stay current

Each line: name, URL, author, cost, why. "Checked" says what was confirmed by loading the page on 2026-12-10. The first fifteen are the short list; the last group was also checked and is live, for readers who want more.

### Start here (no maths needed)

- 3Blue1Brown, neural networks series, https://www.3blue1brown.com/topics/neural-networks, Grant Sanderson, free: the clearest visual explanation of how neural networks and transformers work. Checked: live, newest site item 2026-11-21 ("What if AI solved the Riemann Hypothesis?"). (read 2026-12-10)
- "Deep Dive into LLMs like ChatGPT", https://www.youtube.com/watch?v=7xTGNNLPyMI, Andrej Karpathy, free on YouTube: one long talk that walks from training data to a working chatbot in plain words. Checked: video title only. (read 2026-12-10)
- Claude Academy, https://academy.claude.com/, Anthropic, free: short courses on working well with AI, such as "AI Fluency: Framework and foundations" and "Building effective human-agent teams (beta)". Checked: live, described as "Free courses on Claude and AI, from Anthropic". (read 2026-12-10)
- One Useful Thing, https://www.oneusefulthing.org/, Ethan Mollick (Wharton), free to read: practical essays on using AI at work, written for non-engineers. Checked: latest post "The Organizational AI Gap", 2026-11-30. (read 2026-12-10)

### Go deeper (some code)

- Neural Networks: Zero to Hero, https://karpathy.ai/zero-to-hero.html, Andrej Karpathy, free videos: 8 videos that build a GPT from an empty file, the standard way to really understand the mechanics. Checked: live, 8 videos listed, marked "ongoing". (read 2026-12-10)
- Practical Deep Learning for Coders, https://course.fast.ai/, Jeremy Howard (fast.ai), free: 9 lessons of about 90 minutes, needs about a year of coding and high-school maths. Checked: live. (read 2026-12-10)
- DeepLearning.AI short courses, https://www.deeplearning.ai/short-courses/, Andrew Ng and partners, price not stated on the page (a paid membership exists): 111 courses of 1 to 2 hours on current topics such as "Context Engineering"; the newest, "Agent Harness Engineering", has free enrollment. Checked: live. (read 2026-12-10, and https://www.deeplearning.ai/the-batch/issue-382, 2026-12-04)

### Stay current (weekly reading and listening)

- Simon Willison's Weblog, https://simonwillison.net/, Simon Willison, free: daily hands-on notes on every notable model release by an independent engineer. Checked: latest entry 2026-12-10. (read 2026-12-10)
- Import AI, https://importai.substack.com/, Jack Clark (Anthropic co-founder), free newsletter: a weekly digest of research papers with policy context. Checked: issue 484 dated 2026-12-07. (https://importai.substack.com/archive, read 2026-12-10)
- The Batch, https://www.deeplearning.ai/the-batch/, DeepLearning.AI (Andrew Ng), free: a weekly news summary with a short "why it matters" on each story. Checked: issue 382 dated 2026-12-04. (read 2026-12-10)
- Latent Space, https://www.latent.space/, the Latent Space team ("The AI Engineer publication"), free with paid plans: newsletter and podcast for people building products on models. Checked: latest posts 2026-12-09. (read 2026-12-10)

### Data to check claims against

- METR, https://metr.org/blog/2026-11-20-q4-2026-capability-update/, independent evaluator, free: the source of the "time horizon" numbers. Checked: latest update 2026-11-20. (read 2026-12-10)
- Epoch AI, https://epoch.ai/, research institute, free data and newsletter: charts and data on models, chips and data centers. Checked: latest post 2026-12-07. (read 2026-12-10)
- Artificial Analysis, https://artificialanalysis.ai/leaderboards/models, independent benchmarker, free: live model rankings by intelligence, speed and price. Checked: live. (read 2026-12-10)
- Stanford AI Index 2026, https://hai.stanford.edu/ai-index, Stanford HAI, no price shown: the yearly reference report, 2026 edition released April 2026. Checked: live. (read 2026-12-10)

### Also checked and live (not in the top fifteen)

- OpenAI Academy, https://academy.openai.com/, OpenAI, price not stated on the page: courses and live events for knowledge workers, builders and leaders. Checked: live, content dated 2026-12-09. (read 2026-12-10)
- Co-Intelligence: Living and Working with AI (book), https://www.penguinrandomhouse.com/books/741805/co-intelligence-by-ethan-mollick/, Ethan Mollick, $30.00 hardcover: the best short book on how to think about working beside AI, though published 2024-04-02 so its model examples are dated. Checked: live. (read 2026-12-10)
- Hugging Face Learn, https://huggingface.co/learn, Hugging Face, no price shown (the courses are open on the site): 13 courses including LLM, Agents, Context and Robotics, the place to learn the open-model tools from section 6. Checked: live. (read 2026-12-10)
- Stanford CS336, Language Modeling from Scratch, https://cs336.stanford.edu/, Tatsunori Hashimoto and Percy Liang, lectures on a public YouTube playlist and assignments on public GitHub: a full university course on building a language model, Spring 2026 edition. Checked: live. (read 2026-12-10)
- Anthropic developer docs, https://platform.claude.com/docs/en/build-with-claude/effort, Anthropic, free: the clearest current write-ups of thinking, effort, memory and compaction, used throughout section 7. Checked: live, API version dated 2026-10-21. (read 2026-12-10)
- Dwarkesh Podcast, https://www.dwarkesh.com/, Dwarkesh Patel, free to listen (price not stated on the page): long interviews with lab leaders and researchers. Checked: latest post "Anthropic & OpenAI should release their secret internal models", Dec 2. (https://www.dwarkesh.com/archive, read 2026-12-10)
- Google DeepMind blog, https://deepmind.google/blog/, Google DeepMind, free: first-hand announcements such as Genie 4 and AlphaGenome 2. Checked: posts dated December 2026. (read 2026-12-10)
- Anthropic research, https://www.anthropic.com/research, Anthropic, free: studies on memory, interpretability and how people use AI. Checked: latest post 2026-12-09. (read 2026-12-10)
- Stratechery, https://stratechery.com/, Ben Thompson, paid (price not shown on the home page) with some free articles: business strategy analysis of the AI industry. Checked: latest item 2026-12-09. (read 2026-12-10)
- Don't Worry About the Vase, https://thezvi.substack.com/, Zvi Mowshowitz, free: very long weekly round-ups for readers who want everything. Checked: latest post "Exploring Perplexity and How to Pace the Frontier", about 17 hours old when read. (https://thezvi.substack.com/archive, read 2026-12-10)
- Build a Large Language Model (From Scratch) (book), https://www.manning.com/books/build-a-large-language-model-from-scratch, Sebastian Raschka, ebook $35.74 (list $54.99) and print $38.99 (list $59.99): a step-by-step coding book, published September 2024, no second edition listed. Checked: live. (read 2026-12-10)
- AI Engineering (book), https://huyenchip.com/books/, Chip Huyen, O'Reilly 2025, price not shown: how to build real products on top of models. Checked: author page live; the O'Reilly page blocked automated reading. (read 2026-12-10)

## Not confirmed

Nothing in this section may be used as a fact. It lists what was looked for and not pinned down, and where sources disagree.

### Method limits

- The web search allowance for this session (200 searches, shared across all sections) ran out partway through, so later items were checked only by loading known primary pages directly. No search engine, proxy or archive was used to get around the limit.
- Pages that refused automated reading and so were not read: sec.gov filings other than the Nvidia one cited, federalregister.gov, nobelprize.org, iea.org, mckinsey.com.

### Sections 1 and 2 (labs, models, timeline)

- Alibaba Qwen4-Max: price ($1.50 / $4.50), context window and inputs come from one news article (The Next Web) and a reseller's price list (Together). No Alibaba model or pricing page was read.
- Meta Muse Spark 1.1 API price: Meta's own launch post gives no price. Search results said $1.25 / $4.25 per million tokens, and Fireworks lists the open version at that price, but no Meta page confirming it was read.
- Meta Muse Wonder: context window, inputs and outputs, and whether weights will be opened are not on the pages read. The price ($4 / $20) and the claim that it matches Claude Fable 5.1 and GPT-6 Astra come from TechCrunch's report of Meta's own tests.
- Meta's developer model page lists no prices or context windows for any Muse model.
- xAI Grok: the docs give release months, not days, and do not say which inputs (images, audio, video) Grok 4.7 accepts. The company is named three ways: "SpaceX Super Intelligence" (Grok docs overview), "SpaceXSI" (Grok models page) and "SpaceXAI" (Epoch AI).
- The date of the SpaceX and xAI merger (reported as February 2, 2026) was seen only in search summaries.
- Mistral prices disagree between Mistral's own pages: the docs pricing page lists Mistral Large 4 at $0.70 / $2.10, while mistral.ai/pricing showed "Mistral Large" at $0.50 / $1.50. Mistral's pages do not list context windows, and Mistral Large 4's exact release day was not found (the version label is v26.10).
- Whether Mistral Small 4 and the Ministral 3 models have open weights was not shown on Mistral's model list.
- DeepSeek: the changelog does not say whether weights are open. A news headline says DeepSeek retired V4 Pro from its API, but DeepSeek's own pricing page still listed deepseek-v4-pro on 2026-12-10. Which inputs V4 Pro accepts was not read.
- GPT-5.5 launch date: the launch post is dated April 23, 2026, while OpenAI's release notes and changelog show April 23 or April 24 depending on the product.
- GPT-6.2 Astra and Sol: the launch post itself shows no date. November 17, 2026 comes from OpenAI's release notes and API changelog.
- Gemini 4 Carbon: Google's model page gives no knowledge cutoff and no release date (the changelog gives November 10, 2026). Output limits for Neon and Hydrogen were read from the model list as 64K and not checked on their own pages.
- Google video: the Gemini API models page does not mention Veo, and whether Veo is still sold elsewhere was not checked.
- Who is Nvidia's chief executive today: see the note under section 4 below.
- The signing date of the Biden administration's Executive Order 14110 on AI (October 30, 2023) was not read on a primary page, only its revocation.
- US federal AI law: no federal AI statute passed in 2026 was found, and US policy events in 2026 beyond chip export rules were not searched. State laws other than California SB 53 were not checked.
- The EU AI Act dates come from one European Commission page (updated 2026-11-27). The legal text of the AI Omnibus was not read.
- The 2024 Nobel Prizes linked to AI (physics and chemistry) could not be read on nobelprize.org, so they are left out of the timeline.
- Timeline items for xAI's Grok launches, Microsoft Copilot, Apple Intelligence, Midjourney and other image tools, Perplexity, and humanoid robot launches were not checked and are left out.
- The March 2025 METR paper's exact publication day was not read, so the timeline uses METR's later updates.

### Section 3 (capability trends)

- METR has published no time horizon for Claude Fable 5.2, GPT-6.2 Astra or Sol, Gemini 4, Muse Wonder, grok-4.7, DeepSeek V4 or Qwen4-Max; its November 2026 report stops at Claude Opus 5.5 and GPT-6 Astra.
- METR gives several doubling times that are all "current" depending on the method: 196 days (2019 to 2025, original), 131 days (TH1.1 since 2023), 89 days (TH1.1 since 2024), 105 days (previous TH1.1 trend as quoted in November 2026), 110 days (TH1.1 plus TH2), and about 50 days (TH2 verifiable only). The data file on metr.org itself lists 128.7 days (since 2023) and 187.8 days (all time, stitched). Use 110 days as the headline and say the range.
- METR 80% horizons on the pooled TH1.1 plus TH2 set are not published; only per task set values exist. Series A and Series B are different task sets and must not be joined into one line without a note.
- SWE-bench Verified has no single authoritative current top score. The official swebench.com board stops in February 2026 at 79.2%, Epoch's own best run is 83.5% (Opus 4.7), labs reported up to 93.9% (Mythos Preview), and Vals AI measured 97.0% (Opus 5). I could not read a lab-reported SWE-bench Verified number for Claude Opus 4.5, Fable 5, Opus 5, Opus 5.5 or Fable 5.2 on an Anthropic page (the Opus 4.5 and Opus 4.7 pages show it only in chart images). The 80.9% "state of the art" figure comes from OpenAI's post and is not tied there to a named model.
- Claude 3.7 Sonnet: the page read today gives 63.7% without scaffold on a 489-task subset. A 62.3% figure also circulates; I could not confirm it on the page.
- SWE-bench Pro: sources disagree widely (Scale's board tops out at 61.5 with older models and no dates; Anthropic reported 77.8% for Mythos Preview; a secondary site claims 89.9% for Opus 5.5, which I could not verify). OpenAI considers about 30% of the tasks broken.
- ARC-AGI-3: launch date and the human baseline were not on the ARC Prize pages I could read (a search result quoted the ARC Prize paper as saying humans solve 100% and frontier AI scored below 1% in March 2026, but I did not open the paper). Headlines saying "100% on ARC-AGI-3" refer to the Provider adapter harness; on the Standard harness the top score is 81.2%.
- GDPval: no original-GDPval score was found for any GPT-6 or Claude 5 generation model. OpenAI's "GDPval v2" is internal and only relative gains are on its page; a 50.4% absolute figure seen in secondary coverage is unconfirmed.
- Humanity's Last Exam: the official site lastexam.ai still shows an April 2025 table topped by Gemini 3 Pro at 38.3%, so current numbers come from Epoch (no tools) and lab posts (with tools), which are not comparable.
- Epoch Capabilities Index: the hub page shows 173 for Claude Fable 5.2, the data file 172.87, and launch-day news reported 174.
- Artificial Analysis Intelligence Index: the home page says v5.0.2, OpenAI's GPT-6.2 post cites v5.0.1, and the index's nine component evaluations were not listed in the text I could read.
- LMArena: per-model vote counts and the WebDev, Vision and Search boards were not readable.
- Terminal-Bench: the tbench.ai page now shows only version 4.1; I did not find a dated statement that 2.0 was retired, and no 3.0 board was seen.
- Vending-Bench 2: the Andon Labs board shows no dates, so dates in the series are model release dates from Epoch.
- Stanford AI Index 2026: I found no inference-price figure on its web pages (the PDF was not read). The 2025 edition's "$20 to $0.07 per million tokens" detail was not on the summary page, only "over 280-fold".
- Old list prices: GPT-4's $30 / $60 (March 2023) and GPT-4o's $5 / $15 (May 2024) are derived from ratio statements in OpenAI posts, not read off a dated price table.
- Epoch's price-trend analysis is dated March 2025 (data updated November 20, 2025); I found no 2026 refresh of it or of a16z's LLMflation piece.
- DeepSeek's pricing page names the models "deepseek-flash" and "deepseek-v4-pro"; it does not print "V4.1 Flash".

### Section 4 (compute and chips)

- Who runs Nvidia today: the SEC filing of November 12, 2026 says Jensen Huang resigned and Colette Kress is interim CEO, and the November 17 earnings release quotes her as interim CEO, but an Nvidia blog of December 2 and TrendForce's December 10 summary of the 10-Q describe him as CEO and mention a "reinstatement". I found no primary announcement of his return or its date.
- Rubin Ultra (2027) and Feynman (2028) years come from trade coverage of the March 2026 keynote; Nvidia's own pages that I could open name Feynman and Kyber but give no years. I found no December 2026 update to those dates.
- Whether Vera Rubin is shipping "in volume" to all customers is Nvidia's own claim (over 1,000 racks a month); I found no independent count.
- Whether OpenAI's first Nvidia gigawatt (due second half of 2026), first AMD Helios systems (due Q4 2026) and first Broadcom chips (due second half of 2026) have actually been switched on. A Tom's Hardware headline names the OpenAI and Broadcom chip "Jalapeño" but I could not read the article.
- The current legal status of Blackwell and Rubin sales to China: not stated in any page I could open; a search excerpt said no such sale had been authorized as of October 30, 2026. The exact text of the January 2026 H200 licensing rule and whether the 25% revenue share was ever collected are also unconfirmed.
- The date of Google's TPU 8 announcement (April 22, 2026) comes from search listings; Google's own page carries no date.
- Capex table: the 2023 to 2025 annual figures are my sums of a third party tracker's quarterly numbers (they match the Alphabet 10-K and Amazon and Meta annual figures I saw quoted elsewhere). Companies define capex differently, so the "total of the four" mixes cash capex and finance leases. Amazon's AP reported 2025 figure is $128 billion against $131.8 billion gross purchases in the tracker. Amazon's first nine months of 2026 ($175.7 billion gross) leave only about $44 billion for Q4 under the "about $220 billion" guide, well below Q3's pace, so the guide may be on a narrower definition or may be exceeded.
- Oracle has no calendar 2026 guidance; its fiscal Q2 2027 results (quarter to November 30, 2026) were not yet found.
- IEA: I could not open iea.org pages (blocked); figures come from the IEA's full report PDF. The November 2026 World Energy Outlook figure (about 1,000 TWh by 2030) is from Euronews only. The IEA report puts 2025 at both "485 TWh" and "almost 500 TWh", and growth at "more than 15%" in the report and 17% in an IEA slide deck.
- US share of world data center electricity: no single source gives it for 2025; the "under half" figure combines LBNL and IEA numbers for 2024. No EIA figure was found.
- Stargate Abilene: Oracle said 618 MW delivered (September 2026) while Epoch AI estimates 824 MW of IT power (December 2026); whether the last two buildings and the full 1.2 GW were finished by year end is not confirmed. OpenAI has published no Stargate total since October 2025; one tracker says OpenAI claimed in April 2026 to have passed 10 GW of commitments, which I could not verify.
- Colossus 2 power comes only from Epoch AI's estimate; SpaceXAI's own page was blocked. Hyperion's size is stated two ways (over 2 GW and 5 GW) on Meta's own page.
- Project Camellia (OpenAI, Georgia, 3.2 GW, about $20 billion) and Nvidia's reported $105 billion cap on PORTS-Pike guarantees appear only in a secondary tracker; Nvidia's release gives no dollar cap.
- Anthropic's commitments by supplier and its SpaceX terms ($1.25 billion a month through May 2029, per SpaceX's filing as reported) are from secondary summaries; Elon Musk has described the same lease as 180 days with 90 day notice.
- Meta's reported cloud deals (Google Cloud, CoreWeave, Oracle) and any gigawatt figure for the Meta and AMD deal were not verified.
- Sam Altman's 2025 statement of about $1.4 trillion and 30 GW of commitments, and later reports of about $750 billion of planned OpenAI compute spending, were not re-verified at a primary source.
- Statements by lab CEOs about the cost of a single frontier training run (for example Dario Amodei's "$1 billion, then $10 billion" remarks) were not re-verified, and no 2026 disclosed cost for a single training run was found. Stanford's AI Index 2026 pages I could open give no training cost figure, and the report's publication date was not shown.

### Section 5 (the business)

- McKinsey State of AI 2026: mckinsey.com would not load. The figures above (1,719 respondents, 44% scaling, 37% profit impact, 40% of large firms scaling agents, 22% of smaller firms, about 6% high performers) come from search excerpts of McKinsey's page and need a direct read.
- Census BTOS latest reading: search summaries gave 25.0% and 24.2% for the two weeks ending November 1, 2026, and they disagree. The newest figure I read on census.gov is 19.8% for May 3, 2026.
- Simon Willison's post says the Census reworded the AI question again from October 19, 2026 to ask about super intelligence. I could not confirm this on census.gov.
- OpenAI's run rate after October 8, 2026: nothing found for November or December 2026. The $70B (Axios) and $50B (FT) figures disagree because of how cloud-partner sales are counted.
- OpenAI's valuation after $852B: TechCrunch's Anthropic IPO story refers to a reported $1.25 trillion OpenAI valuation, and Bloomberg reported talks at about $1.4T. I could not confirm that either closed.
- OpenAI's early 2026 run rate of about $25B: seen only in secondary blogs.
- ChatGPT at 1.2 billion weekly users and 100 million paying users: found only in secondary outlets citing an OpenAI briefing, not on an OpenAI page or in a major outlet that I could read. The exact date (December 2 or 3) also differs by source.
- Claude user counts: no company figure for weekly or monthly users found. One developer blog claims the S-1 shows over 10 million weekly users, which I could not check because sec.gov blocks automated readers.
- Anthropic's S-1 numbers were read through Kadoa, sec-api.io, The Motley Fool and The Batch, not on sec.gov itself. Sacra's summary gives a few figures that differ (Q3 revenue $16.8B against $16.96B).
- Anthropic's valuation at IPO: TechCrunch says about $1.5T fully diluted, and sec-api.io computes $1.28T at the first-day close on 13.22 billion shares.
- SpaceX IPO size ($75B raised, $1.77T valuation at pricing): from search summaries of NPR and CBS, and TechCrunch's later mention of a $75B record. The NPR page timed out.
- SpaceX's acquisition of xAI (February 2, 2026, xAI valued at $250B): seen only in search summaries.
- Cursor's revenue after June 2026 and Grok Build's revenue: nothing found.
- Lovable and Replit run rates are press reports or Sacra estimates, not company statements. Replit's reported target of $1B ARR by year end was seen only in a search summary.
- Mistral's run rate of over $400M in February 2026 (CEO to the FT): seen only in a search summary.
- Safe Superintelligence at $32B and Thinking Machines Lab (last confirmed $12B seed in July 2025, reported talks at about $40B in September 2026 with no named source): no reliable 2026 page read.
- Microsoft Copilot family at 100 million monthly users, Codex at 5 million weekly users (June 2026), and DeepSeek at about 130 million monthly users in China (QuestMobile, May 2026): seen only in search summaries.
- Gemini app at 650 million (third quarter 2025) and 750 million (fourth quarter 2025): seen only in search summaries.
- Meta AI: Meta did not give a monthly user count on its October 2026 call.
- AWS run rate of $184B: seen only in a search summary. Amazon's own post gives growth and backlog but no dollar revenue.
- Anthropic Economic Index and OpenAI enterprise report: the latest editions I could read were June 26, 2026 and December 8, 2025. Newer ones may exist.
- ChatGPT's own pricing page showed no dollar figures to my reader. Prices here come from OpenAI's Codex pricing page and help center.
- v0's page showed both $30 and $90 beside its first paid plan. I took $30 as the current price.
- Replit's page also lists $215, $425, $825 and $2,000 a month under Pro without explanation.
- Google AI Ultra 20x price, Jules prices outside the Google AI plans, Bolt overage terms and Lovable yearly prices were not shown. The Jules page still names older Gemini models and may be stale.
- Sierra publishes no prices. The only Sierra source is a December 2024 blog post.
- Stripe's analysis of AI pricing and a 2026 ICONIQ State of AI report: not found (the guessed pages returned 404).

### Section 6 (open-weight models)

- Exact release dates for Kimi K3.1 Pro (2026-11-04 or 2026-11-05), DeepSeek V4.1 Flash (2026-09-09 or 2026-09-10), Mistral Large 4, Qwen4-35B-A3B, Amazon Ergo, Tencent Hy4, Inkling 2 Small, Beam 1.0 and the Nemotron models come from news sites; the model cards read today do not state dates.
- The terms of the custom licences (Kimi K3.1 Pro, qwen3.8-max, glm-5.3, Tencent Hy, Muse Model License, Amazon Ergo) were not read in full; news reports give revenue thresholds of $20M (Kimi), $50M (Qwen, Tencent) and a security-review rule for very large providers (GLM-5.3), all unverified.
- Tencent Hy4 licence: the Hugging Face card says "Tencent Hy License", while one news report says Apache 2.0. The card was read and is used here.
- DeepSeek V4 Pro parameters: Hugging Face shows 1.7T; other listings say 1.6T or 1.65T. Active parameters (49B) come from a search summary only.
- DeepSeek V4.1 Flash licence (MIT) and Qwen4-35B-A3B licence (Apache 2.0) were not read on their own Hugging Face pages.
- GLM-5.4 and MiniMax M4: weights promised, not confirmed as released. Sources disagree on M4's size (2.74T or 3T).
- Muse Glimmer release date (reported as August 2026) and whether Meta has formally ended Llama were not confirmed from a Meta statement.
- Mistral Small 4 and Ministral 3: names confirmed on Mistral's model list, but open-weight status and licence were not shown there.
- Microsoft Phi: no Phi-5 was found; the Hugging Face listing is sorted by update date, so a newer family under another name could have been missed.
- Ling 3.2 Flash (InclusionAI) and K2 Horizon appear on the Artificial Analysis list; nothing else about them was checked.
- Artificial Analysis shows Nemotron 3.5 Super VL at 14 on index v5, while an older report gave 26 on the previous index version.
- Kimi K3.1 Pro scores 46 in the v5 launch article and 47 on the live board.
- LMArena: the page read does not show which models are open, so the best open model's rank there is unknown.
- No official Ollama or llama.cpp sentence was found for "memory needed per model size"; the rule of thumb here is arithmetic from Hugging Face's bits-per-weight table plus real download sizes. The Qwen4-35B-A3B size on Ollama (36 to 37 GB) is larger than that arithmetic predicts and was not explained.
- Nvidia DGX Spark price is not on Nvidia's page.
- Cerebras and Groq pricing pages did not load their tables; Groq prices come from its console docs and the Cerebras price from OpenRouter.

### Section 7 (research directions)

- OpenAI: the GPT-6 Astra page was cut off when read. The phrase "meets the Critical threshold in cybersecurity" was visible but the full sentence and any conditions were not, so check it before quoting.
- OpenAI's stated goals for an "automated AI researcher" and any figure for the share of OpenAI code written by AI were not found on the pages read.
- Which ASL level Fable 5.2, Mythos 5.2 and Opus 5.5 are deployed under: not stated on the RSP page or the release post as read.
- The Generalized Riemann Hypothesis claim rests on one newsletter (The Batch, issue 382); no Anthropic page about it was found on its research index.
- ChatGPT memory: whether the June 2026 "dreaming" memory reached Free users was not confirmed, and OpenAI's help page was not read.
- Claude chat memory: the blog post covers paid plans up to October 2025; whether Free users have it now was not confirmed.
- Physical Intelligence (site returned "too many requests") and Tesla Optimus (site blocked reading) were not checked at all.
- Figure, 1X and Unitree facts are from headline lists and home pages; no deployment or shipment numbers were found.
- Release dates for Gemini Robotics 2.5 and Genie 4 are not on their model pages (Genie 4's availability post is listed under November 2026).
- Google DeepMind's 2026 interpretability work and any 2026 update to AlphaEvolve or AI co-scientist were not found; only the 2025 posts were read.
- Agentic AI Foundation: founding date, member count and full project list are not on its home page.
- METR 80% time horizons are only in a figure, and the last 130,000 characters of the METR post were not read.
- The International AI Safety Report site lists no key update after the February 2026 report.

### Section 8 (where to learn)

- Not confirmed as free on the page itself: OpenAI Academy, Hugging Face Learn, DeepLearning.AI short courses, Stanford AI Index, Dwarkesh Podcast, One Useful Thing.
- Karpathy's "Deep Dive into LLMs like ChatGPT": only the title loaded; date and length not confirmed. His earlier "Intro to Large Language Models" talk was not checked.
- 3Blue1Brown: the number of lessons in the neural networks series is not stated on the page.
- Stanford CS229 and CS224N pages were not checked.
- Anthropic's Skilljar course site (anthropic.skilljar.com) blocked reading; academy.claude.com is where anthropic.com/learn now redirects.
- Stratechery's subscription price is not on its home page.
- Dwarkesh's latest post shows "Dec 2" without a year.
