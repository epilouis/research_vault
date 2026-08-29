Research Vault — Comment Delete + Shared Sidebar Fix

Upload these files to the matching paths in your Research Vault web root:

- research.php
- ajax_react_comment.php
- includes/sidebar.php

What this fixes:

- Comment deletion now submits and validates the active Phase 1 CSRF token.
- Rating, comment, and reply POST forms on research.php use the same token.
- Comment reactions now submit a CSRF token and the AJAX endpoint validates it.
- research.php now loads the complete shared purple sidebar from includes/sidebar.php.
- The stale, incomplete hardcoded research-page sidebar was removed.
- Duplicate delete confirmation prompts were reduced to one.

No database migration is required.

After upload:

1. Sign in and open a research details page.
2. Confirm the complete Workspace / Administration sidebar appears.
3. Delete one of your own comments.
4. As an admin, confirm you can delete another user's comment.
5. Confirm a student cannot see a delete button on another user's comment.
6. Confirm comment likes/dislikes still update.

Keep your live includes/private_config.php and uploads folders unchanged.
