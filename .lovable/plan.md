# THE MUSEUM OF US — Implementation Plan

## Goal and confirmed starting point

Create a mobile-first, intimate romantic journey that moves through the eight requested chapters and ends with an unpressured choice. The visual reference establishes a cinematic, dark-romantic identity: antique gold, warm ivory, burgundy, editorial serif typography, candlelit highlights, and atmospheric depth.

The current project is a blank React 19 / TypeScript / TanStack Start starter with Tailwind CSS v4; it has no connected data backend. Lovable Cloud is available and will provide the app's managed database and file storage. Framer Motion is not currently installed. The uploaded image is a design reference, not one of the museum photographs.

## 1. Page and component architecture

Keep the main experience as one cohesive story at `/`, rather than splitting the emotional sequence across disconnected pages. A journey controller owns the active chapter, next/back transitions, progress, and the current visit ID. Each chapter is a focused, reusable view; the museum has its own room and frame subcomponents. A separate `/privacy` page explains what is saved and who can access it, linked beside the birthday form and from the experience footer.

Suggested structure:

- `src/routes/index.tsx` — story shell, chapter transitions, journey progress, page metadata.
- `src/routes/privacy.tsx` — plain-language data notice and deletion instructions.
- `src/components/journey/` — Landing, Birthday, Apology, Promise, Letter, Quiz, Reflection, Finale, and shared navigation/progress pieces.
- `src/components/museum/` — museum shell, rooms, angled display walls, photograph frames, captions, and room navigation.
- `src/lib/journey-content.ts` — typed, editable chapter copy, question/answer keys, room labels, and image manifest data; keep personal story details out of layout code.
- `src/lib/journey-validation.ts` and `src/lib/journey.functions.ts` — input schemas and validated server-side write operations.
- `src/styles.css` — semantic design tokens, type roles, and reusable atmospheric effects.
- `src/assets/museum/` — Lovable Asset pointer files for approved photographs; no raw photo binaries committed to the source repository.

All relationship-specific copy, quiz answers, room captions, and photograph descriptions must come from the owner. Do not invent personal history. The reference's room labels can be used as provisional names until the real chronology is supplied.

## 2. User journey and navigation

1. **Cinematic landing** — introduce the experience and one clear “Enter” action; the first portrait loads eagerly.
2. **Birthday discovery** — accept any real calendar date, past or future. Before saving, plainly say the date is stored with this visit's answers. Confirm it playfully, offer correction, and continue regardless of the entered date. Never compare the date to a secret or use it to unlock, deny, or authenticate access.
3. **A little apology** — a short, sincere passage with a clear continue action.
4. **The promise** — reassurance and commitment, presented as readable text rather than a timed sequence.
5. **The royal letter** — a deliberate seal interaction reveals the letter; visitors can open it with keyboard or touch and can read it without waiting for animation.
6. **The Memory Museum** — move through multiple named rooms with a persistent, compact room index and natural scrolling.
7. **The quiz and relationship questions** — multiple-choice prompts first, then thoughtful open responses. Show what is optional and provide a gentle skip for any question that feels too personal.
8. **The finale** — animated flowers and petals, a clear yes choice, and a distinct kind alternative for no. The no path ends warmly without bargaining, guilt, or repeated prompts; “Explore again” remains optional.

Keep back/continue controls predictable, label the current chapter for assistive technology, and let visitors revisit the museum after the ending. Starting over creates a new visit record rather than silently overwriting earlier answers.

## 3. Design system and visual rules

- Build a dark, candlelit foundation with near-black/brown surfaces, antique-gold accents, warm ivory text and parchment, and restrained burgundy/rose moments.
- Use a high-contrast editorial serif for titles and letters; keep utility text highly legible with a calm companion face. Use semantic tokens in `src/styles.css`, not one-off color classes.
- Make light feel like pools from sconces, candles, display cases, and sunset windows. Use restrained gradients, soft vignettes, and fine texture; avoid noisy overlays that compete with photographs or text.
- Use generous editorial spacing, thin gold rules, layered paper and frame edges, and low-gloss surfaces. Avoid generic cards, a conventional photo grid, and a generic 3D hallway.
- Keep body copy readable on small screens; test gold and ivory contrast against the darkest backgrounds.
- Respect `prefers-reduced-motion`: replace parallax, unfolding, and petals with short fades or static states. No audio autoplay.

## 4. Museum implementation strategy

Create a custom, image-led architectural gallery with distinct connected spaces—not a grid and not a single corridor. On desktop, compose each room from layered wall planes and angled display alcoves using CSS perspective and 2D transforms. Use scroll progress to move the visitor's focal point between architectural compositions; keep native browser scrolling and use Framer Motion only for transform/opacity work. Room changes should feel like passing thresholds, with lighting and framing changing to signal a new chapter of the relationship.

Use varied frame sizes and placements, preserve each photograph's original aspect ratio, and show uncropped images unless a specific crop is approved. Give each image a descriptive alt text and optional owner-supplied caption. Lazy-load images below the first viewport and decode them near arrival.

On mobile, recompose the same rooms into a vertical, touch-first sequence of layered walls and frames. Do not force horizontal scrolling, hijack the wheel, or render one oversized 3D scene. Keep transforms composited, avoid continuous animation, and keep an accessible room list available if motion is disabled.

## 5. Data model, storage, and security

After plan approval, enable Lovable Cloud before adding persistent data or file storage. Use four small, purpose-specific tables:

- `visit_sessions`: opaque UUID, `created_at`; this groups the rows from one visit and is not an authentication credential.
- `birthday_entries`: visit ID, date value, and creation time. No earliest/latest-date rule.
- `quiz_answers`: visit ID, stable question key, selected option key, and creation time; one answer per visit/question.
- `relationship_responses`: visit ID, stable prompt key, bounded response text, and creation time; one row per prompt.

Add foreign keys, useful indexes, uniqueness for one answer per visit/question and one response per visit/prompt, and database checks for allowed keys and text length. Avoid collecting names, email, IP address, or browser fingerprints unless separately requested. A suggested initial text limit is 2,000 characters per response.

Enable row-level security on every table. The public-link experience needs anonymous inserts for its submissions, but must have no visitor-facing `SELECT`, `UPDATE`, or `DELETE` access. Validate submitted payloads in the server function and again with database constraints/policies. The app must never offer a public response-reading endpoint. The project owner can review or remove collected rows through project-level Cloud access; do not expose an owner inbox without a separately protected owner sign-in.

Because there is no visitor sign-in, anyone who receives the link can open the journey and submit answers; the site cannot verify that a visitor is the intended person. A visit UUID only groups rows and must not be treated as a secret. The on-screen notice must say that dates and answers are stored and that link access is not identity verification. Confirm the final retention period and deletion instructions before collecting real responses; the initial plan assumes no automatic deletion and owner-managed deletion.

For the 28 photographs, keep a manifest with stable ID, room/order, source aspect ratio, alt text, caption, and asset pointer. After the owner supplies the originals and explicitly approves the hosting audience, optimize delivery copies and store them as Lovable Asset pointers rather than repository binaries. Since this is an anyone-with-the-link experience, displayed photographs and their direct URLs must be treated as copyable by link visitors; they are not confidential. If the photographs must be restricted beyond the shared link, that would require changing the access decision and adding a real access mechanism.

## 6. Animation and interaction plan

- Use Framer Motion for chapter transitions, the letter opening, museum focus shifts, and the finale; add the dependency only after approval.
- Animate the wax seal and parchment as short, interruptible sequences. The letter's content remains available to screen readers and keyboard users before and after the animation.
- Use a small number of drifting petals, with no expensive particle canvas. Stop or simplify effects under reduced motion and when the page is hidden.
- Use scroll-linked transforms only for the museum's architectural planes and image emphasis; keep text stable and scrolling native.
- Make buttons and interactive frames work by keyboard, touch, and pointer, with visible focus and generous hit areas.

## 7. Asset organization

Organize roughly 28 real photographs into the owner-approved room order, with consistent IDs such as `room-01-frame-01` rather than invented names or dates. Keep the mapping in one typed manifest, including original dimensions/aspect ratio, display size class, alt text, caption, and loading priority. Preserve originals outside the source repository; use optimized delivery copies and asset pointers in the app. Do not use the uploaded mood-board as a content image or fabricate replacement relationship photos. Ask for the actual photographs and approved captions before the museum is populated.

## 8. Milestones and verification

1. **Confirm content and privacy copy** — collect the 28 photographs, room order, real captions, quiz choices, reflection prompts, final yes/no copy, and the intended retention/deletion wording. Keep any missing personal content clearly unfilled rather than making it up.
2. **Connect Lovable Cloud** — enable it in Build mode, then create the four tables, constraints, and RLS policies before writing real entries.
3. **Build the visual foundation and story shell** — replace the starter page, establish tokens and typography, implement the chapter controller, responsive navigation, and privacy notice.
4. **Build chapters 1–5 and 7–8** — implement the form, letter, question flow, and respectful endings with accessible, reduced-motion states.
5. **Build and tune the museum** — add rooms and real assets, then check image loading, aspect ratios, mobile composition, scroll performance, and fallback behavior.
6. **Connect persistence and harden validation** — exercise insert flows, confirm data is saved, and verify visitors cannot read or alter stored responses.
7. **End-to-end review** — test desktop at 1280×1800 and representative mobile sizes; cover keyboard-only use, reduced motion, refresh/re-entry, date correction, no-response finale, loading failures, and readable contrast.

Add focused tests for the owner-facing rules: past and future birthdays are accepted, birthday never changes access, and declining the finale leads to a complete respectful ending. Add validation tests for malformed/oversized answers, and verify RLS behavior with anonymous visitors. Check the finished preview in a browser before calling the experience complete.

## Technical risks and custom work

- The architectural museum, scroll-linked perspective, wax-seal letter, and flower/petal finale require custom interaction and layout work; ordinary generated sections will not satisfy the reference.
- Twenty-eight large originals can slow mobile loading; resize delivery files, preserve ratios, prioritize only the first image, and lazy-load the rest.
- Public-link access is intentionally not authentication. Anyone with the link may submit; photographs displayed to visitors can be copied. Anonymous responses must remain unreadable from the public app.
- Scroll effects can cause jank or discomfort; use transforms sparingly, keep native scrolling, and provide reduced-motion and mobile compositions.
- Exact personal copy, image choices, room order, and retention/deletion wording are not present in the brief and must come from the owner before launch.
