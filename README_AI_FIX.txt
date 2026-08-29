Research Vault AI UI + Index Clarity Fix

Overwrite these files in your live Research Vault root:
- ask_research_vault.php
- semantic_search.php
- includes/ai.php

What this patch fixes:
1. Ask Research Vault dark-mode contrast, including the pale correction notice.
2. AI Smart Search dark-mode contrast.
3. Exact-title questions are locked to the named research paper instead of drifting to a different paper.
4. AI status wording now distinguishes:
   - Not in AI index
   - Indexed · Abstract only
   - Indexed · Partial PDF
   - Indexed · Upgrade needed
   - Full PDF indexed
5. The model is told not to call a paper "not indexed" when it actually has abstract/metadata coverage.
6. Admin re-index messages now explain when the PDF body could not be extracted.

Important:
If a paper still shows "Indexed · Abstract only" after re-indexing, the live server is not extracting the PDF body. The current Research Vault build uses the pdftotext command for full-PDF extraction, so the server must have pdftotext available and PHP must be allowed to execute it. Otherwise the AI can still search the paper title, metadata, and abstract, but not sections buried in the PDF.

After overwrite:
- Hard refresh the browser (Ctrl+F5).
- Open Admin AI Index.
- Re-index the affected paper once.
- Check whether its badge becomes "Full PDF indexed" or remains "Indexed · Abstract only".
