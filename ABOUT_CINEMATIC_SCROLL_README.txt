ResearchVault About Cinematic Scroll
====================================

The About page now starts with a pinned, scroll-scrubbed story while keeping the normal
ResearchVault sidebar, global theme toggle, purple/yellow design tokens, and detailed
About sections below it.

Scroll sequence:
1. ResearchVault introduction
2. "Unlock the Vault" research-paper archive reveal
3. Purpose statement over existing ResearchVault imagery
4. All research mentors shown with equal visual weight
5. Release into the normal Purpose / Mentors / Team / Creator / Technology sections

Implementation:
- No new JavaScript dependencies or CDN requirements.
- Native requestAnimationFrame scroll progress.
- Light/dark mode continues to use the shared ResearchVault design system.
- Mobile timeline is shortened and layouts adapt to smaller screens.
- prefers-reduced-motion users receive a static intro instead of forced scrub animation.

New media:
assets/media/about-cinematic/research-1.webp ... research-4.webp
These are optimized first-page previews generated from existing research PDFs in the project.
