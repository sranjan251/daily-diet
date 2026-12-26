# Visit: About photo squeeze + mobile optimization

**Scope:** About Me section photo; site-wide mobile responsiveness (375/768/1440).
**Case:** light (specific, already-diagnosed issues; fixed directly, no direction negotiation).

## Findings & fixes

1. **About photo squeezed horizontally** — `img{max-width:100%;display:block}` had no
   `height:auto`, so the CSS width shrank responsively while height stayed pinned to the
   HTML `height="1100"` attribute. Rendered ratio was 0.414 vs. true 0.8.
   Fix: `css/style.css` → `img{max-width:100%;height:auto;display:block}`.
   No re-crop was needed — the original `sips` crop was correct; the bug was pure CSS.

2. **Hero `<h1>` hard-coded `<br>` tags** caused an awkward 4-line wrap at 375px width
   (forced 3 lines, the 3rd itself wrapping). Fix: removed manual `<br>`s, added
   `text-wrap:balance` to `.hero-title` in CSS — now wraps cleanly at every width.

3. **Hero floater badges clipped off-screen at tablet width (768px)** — `.floater`
   elements were only hidden below 640px, but the hero grid itself stacks to one column
   at 980px. Between 640–980px the floaters had no side-column space and rendered
   clipped at the viewport edge. Fix: changed the hide breakpoint to `@media
   (max-width:980px)` to match the grid's own stacking breakpoint.

4. **Form inputs at 13.6px font-size** (inherited from a `.85rem` label rule) — under
   16px triggers iOS Safari's auto-zoom-on-focus, a jarring UX on every tap into the
   appointment form. Fix: explicit `font-size:1rem` on
   `.appointment-form input/select/textarea`.

## Verified

- Screenshotted every section (hero, about, services, steps, stories, reviews, map,
  appointment form, footer) at 375px; confirmed no horizontal overflow
  (`scrollWidth === clientWidth`).
- Re-checked hero at 768px and 1440px after the floater fix — floaters correctly hidden
  on tablet, correctly shown and positioned on desktop (no regression).
- Confirmed the form font-size fix live via `curl`.
- Deployed to production (`dailydiet.neovertx.com`) across 3 incremental pushes
  (CSS fix → `<br>`/floater fix → form font-size, each with a cache-busted asset version).

## Not fixed (out of scope / pre-existing, judged intentional)

Detector hits inside `_old-tooplate-build/` (archived, gitignored, unused) ignored.
Live-file hits (`glow-shadow`, `hover-scale`, `tracked-caps-label`, `status-dot`,
`decorative-pulse`) are deliberate brand/motion choices from this session's rebuild,
not regressions — left as-is per the user's explicit scope (About photo + mobile only).
