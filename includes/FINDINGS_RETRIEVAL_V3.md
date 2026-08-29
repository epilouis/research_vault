# Research Vault AI Retrieval v3

This update improves targeted questions such as "What were the major findings?" and "What methodology was used?".

## What changed
- Section detection now prefers heading-like lines (for example, CHAPTER IV / RESULTS AND DISCUSSION) instead of labeling a section merely because a word appears in normal prose.
- Follow-up questions can directly retrieve Results, Discussion, Conclusion, Methodology, Limitations, or Recommendations chunks from the previously discussed research.
- Standalone targeted questions first identify the most relevant paper from topic words, then search the appropriate section inside that paper.
- Conversation context is preserved for 30 minutes even when the prior answer was cautious/insufficient, so a follow-up can still remain on the same research.
- Simple answer style avoids unnecessary formal/Latin wording such as "per se".
- Basic Markdown emphasis from AI answers now renders correctly instead of showing literal **asterisks**.

## Important
The engine version changed to `hf-rag-v3-targeted-sections`. Re-index existing papers from Admin > AI Research Index so the improved heading-aware section labels are applied.

Re-indexing is local and does not call Hugging Face.
