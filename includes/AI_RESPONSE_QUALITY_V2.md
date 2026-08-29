# Research Vault AI Response Quality v2

This update improves how Ask Research Vault retrieves evidence and formats answers without changing the configured Hugging Face provider or database schema.

## What changed

- **Page-aware PDF indexing**: when `pdftotext` is available, form-feed page boundaries are preserved and stored in `research_ai_chunks.page_number`.
- **Smaller chunks**: full text is split into shorter, sentence-friendlier chunks for more focused evidence retrieval.
- **Section labels**: chunks are labeled with likely sections such as Methodology, Results / Findings, Conclusion, Recommendations, Limitations, and RRL.
- **Question-intent detection**: Ask Research Vault detects common question types locally (no extra AI request) and boosts relevant research sections.
- **Structured response instructions**: methodology, findings, comparison, summary, limitation, conclusion, and recommendation questions receive task-appropriate answer structures.
- **Claim-level citations**: the answer model is instructed to put `[S1]`, `[S2]`, etc. on each evidence-based sentence or bullet.
- **Evidence-strength indicator**: the UI reports Strong, Moderate, Limited, or Insufficient evidence.
- **Page/section source cards**: when available, the source card shows which section/page supplied the excerpt.
- **Answer style selector**: Simple, Detailed, or Academic.
- **Short follow-up context**: for up to 30 minutes, follow-up wording such as “what methodology did they use?” can stay scoped to the papers cited in the previous answer.
- **Better insufficient-evidence behavior**: the system gives follow-up suggestions rather than stretching unrelated evidence.

## Important: re-index existing papers once

Existing indexed papers use the older chunk format. Open:

`Admin -> AI Research Index`

Use **Index / Upgrade Next** until **Needs AI upgrade** reaches `0`.

Re-indexing is local and does not call Hugging Face or consume AI inference credits.

## Full-PDF extraction

The page/section improvements are strongest when the server has `pdftotext` available. If it is unavailable, Research Vault still indexes title, authors, metadata, and abstract, but it cannot infer information that only exists deeper in the PDF.

Open **AI Diagnostics** to check:

- PDF text extractor
- AI Index v2 papers
- Needs re-index upgrade
- Full-PDF indexed papers
- Stored AI chunks

## Database

No new SQL migration is required. The update reuses the existing `research_ai_index` and `research_ai_chunks` tables.
