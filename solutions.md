# Solutions / Instructor notes for Chaos Edition

This bundle is intentionally full of problems. Key issues for students to find and fix:

- Accessibility: no skip links, autoplay audio, blink/marquee, missing alt text, wrong ARIA usage, hidden main content via aria-hidden.
- Semantic HTML: use of <center>, <marquee>, duplicate IDs, heading order problems.
- CSS: poor contrast, fixed sizes, abuse of !important, deprecated properties.
- JavaScript: assignment-in-if (if (n = '')), unhandled exceptions (bad JSON.parse), globals, memory leaks (setInterval not cleared), syntax errors in broken.js, inline event handlers.
- Forms & interactions: tabindex misuse, inputs lacking labels/for, invisible CAPTCHA image, form uses GET but JS POSTs, inconsistent API payloads.
- Server: inconsistent response shapes, random 500s, poor validation.

Suggested fixes:
- Remove autoplay audio or provide controls and ensure it's not forced. Provide meaningful alt text.
- Fix typos in attributes and ensure external scripts/styles load (src/srcc, href).
- Replace deprecated tags with modern CSS.
- Fix JavaScript bugs: use ===/!==, proper JSON, clear intervals, avoid global leaks.
- Standardise API responses to { success: true } and use correct status codes.
