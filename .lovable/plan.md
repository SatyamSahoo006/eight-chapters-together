# THE MUSEUM OF US — Implementation Plan

## Goal and confirmed starting point

Create a mobile-first, intimate romantic journey that moves through the eight requested chapters and ends with an unpressured choice. The landing page is an independent cinematic welcome and must not show her photographs. The two designated portraits belong together at the Memory Museum entrance, before its first exhibition room. The visual reference establishes a cinematic, dark-romantic identity: antique gold, warm ivory, burgundy, editorial serif typography, candlelit highlights, and atmospheric depth.

Preserve the current React 19 / TypeScript / TanStack Start starter with Tailwind CSS v4; do not replace its framework. It has no connected data backend. Lovable Cloud is available and will provide the app's managed database and file storage. Framer Motion is not currently installed and should be added only for interactions that need it. The mounted uploads currently show the design reference and brief, not the reported 51-file archive or the two intended entrance portraits; treat those assets as pending until available.

## 1. Page and component architecture

Keep the main experience as one cohesive story at `/`, rather than splitting the emotional sequence across disconnected pages. A journey controller owns the active chapter, next/back transitions, progress, and the current visit ID. Each chapter is a focused, reusable view; the museum has its own room and frame subcomponents. A separate `/privacy` page explains what is saved and who can access it, linked beside the birthday form and from the experience footer.

Suggested structure:

- `src/routes/index.tsx` — story shell, chapter transitions, journey progress, page metadata.
- `src/routes/privacy.tsx` — plain-language data notice and deletion instructions.
- `src/components/journey/` — independent Landing, Birthday, Apology, Promise, Letter, Quiz, RelationshipQuestions, Finale, and shared navigation/progress pieces.
- `src/components/museum/` — museum shell, paired entrance portrait installation, rooms, angled display walls, photograph frames, captions, and room navigation.
- `src/lib/journey-content.ts` — typed, editable chapter copy, four multiple-choice question/option sets, five Yes/No relationship prompts, stable answer keys, room labels, and image manifest data; keep personal story details out of layout code.
- `src/lib/journey-validation.ts` and `src/lib/journey.functions.ts` — input schemas and validated server-side write operations.
- `src/styles.css` — semantic design tokens, type roles, and reusable atmospheric effects.
- `src/assets/museum/` — Lovable Asset pointer files for approved photographs; no raw photo binaries committed to the source repository.

The first four fun/personality question texts and options, room captions, and photograph descriptions must come from or be approved by the owner. The five relationship prompts below are fixed. Do not invent personal history. The reference's room labels can be used as provisional names until the real chronology is supplied.

## 2. User journey and navigation

1. **Cinematic landing** — an independent welcome with one clear “Enter” action, built from typography, light, atmosphere, and abstract scene-setting. It contains no photographs of her or of the relationship.
2. **Birthday discovery** — accept any real calendar date, past or future. Before entry, plainly say the date will be saved with this visit's answers after confirmation. Show a playful confirmation and a correction choice; save the submitted date and confirmed status only when the visitor confirms. Continue regardless of the date. Never compare it to a secret or use it to unlock, deny, or authenticate access.
3. **A little apology** — a short, sincere passage with a clear continue action.
4. **The promise** — reassurance and commitment, presented as readable text rather than a timed sequence.
5. **The royal letter** — a deliberate seal interaction reveals the letter; visitors can open it with keyboard or touch and can read it without waiting for animation.
6. **The Memory Museum** — begin with the two intended portraits displayed together as a paired installation at the entrance, before Room 1; then move through multiple named rooms with a compact room index and natural scrolling.
7. **The quiz and relationship questions** — first ask exactly four fun/personality multiple-choice questions. Follow with Yes/No-only relationship questions, never open-ended text: “Would you give us another chance?”, “Do you love me?”, “Can you imagine us growing together?”, and “Would you like to build a future with me?” The fifth and final relationship prompt—“Would you like to be my partner?”—is delivered in the finale as part of the same Yes/No question flow.
8. **The finale** — begin with the final partner question and a single playful confirmation interaction. Keep Yes and No visible, never trap the visitor or repeat persuasion, and give both answers complete endings: a celebratory yes ending and a kind, complete no ending. Flowers and petals support the moment; “Explore again” remains optional.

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

Before Room 1, create an entrance installation with the two designated portraits side by side as a deliberate paired display. The landing page never uses either portrait. Load the pair when the visitor enters the museum; later-room images load as they approach. Use varied frame sizes and placements, preserve each photograph's original aspect ratio, and show uncropped images unless a specific crop is approved. Give each image descriptive alt text and optional owner-supplied captions.

On mobile, recompose the same rooms into a vertical, touch-first sequence of layered walls and frames. Do not force horizontal scrolling, hijack the wheel, or render one oversized 3D scene. Keep transforms composited, avoid continuous animation, and keep an accessible room list available if motion is disabled.

## 5. Data model, storage, and security

After plan approval, enable Lovable Cloud before adding persistent data or file storage. Use four small, purpose-specific tables:

- `visit_sessions`: opaque UUID and `created_at`; every other row references this visit. The UUID groups rows and is not an authentication credential.
- `birthday_entries`: visit-session ID, `submitted_date`, `confirmation_status`, `confirmed_at`, and creation time. Save only after explicit confirmation; corrections happen before save. No earliest/latest-date rule.
- `quiz_answers`: visit-session ID, stable `question_key`, stable `option_key`, and creation time; one answer per question.
- `relationship_answers`: visit-session ID, stable `question_key`, `answer_value` constrained to `yes` or `no`, and creation time; one answer per relationship question.

Add foreign keys, useful indexes, uniqueness for one answer per visit/question, and database checks for allowed question/option keys and Yes/No values. Avoid collecting names, email, IP address, or browser fingerprints unless separately requested. No free-text relationship response field is needed.

Enable row-level security on every table. The public-link experience needs anonymous inserts for its submissions, but must have no visitor-facing `SELECT`, `UPDATE`, or `DELETE` access. Validate submitted payloads in the server function and again with database constraints/policies. The app must never offer a public response-reading endpoint. The project owner can review or remove collected rows through project-level Cloud access; do not expose an owner inbox without a separately protected owner sign-in.

Because there is no visitor sign-in, anyone who receives the link can open the journey and submit answers; the site cannot verify that a visitor is the intended person. A visit UUID only groups rows and must not be treated as a secret. The on-screen notice must say that dates and answers are stored and that link access is not identity verification. Confirm the final retention period and deletion instructions before collecting real responses; the initial plan assumes no automatic deletion and owner-managed deletion.

For the reported 51 image files, use a manifest that treats each file as a candidate, not as a unique photograph. Include stable ID, source filename, curation status, duplicate/screenshot classification and optional `duplicate_of`, room assignment, order, original dimensions/aspect ratio, alt text, caption, and asset pointer. Mark the two designated entrance portraits explicitly and place them together before Room 1. Publish only individually curated entries. After the owner supplies the originals and explicitly approves the hosting audience, optimize delivery copies and store them as Lovable Asset pointers rather than repository binaries. Since this is an anyone-with-the-link experience, displayed photographs and their direct URLs must be treated as copyable by link visitors; they are not confidential. If the photographs must be restricted beyond the shared link, that would require changing the access decision and adding a real access mechanism.

## 6. Animation and interaction plan

- Prefer CSS for simple fades and static states. Add Framer Motion only if the museum's scroll-linked architectural shifts or a specific letter/finale sequence needs it; do not add it for routine transitions alone.
- Animate the wax seal and parchment as short, interruptible sequences. The letter's content remains available to screen readers and keyboard users before and after the animation.
- Use a small number of drifting petals, with no expensive particle canvas. Stop or simplify effects under reduced motion and when the page is hidden.
- Use scroll-linked transforms only for the museum's architectural planes and image emphasis; keep text stable and scrolling native.
- Make buttons and interactive frames work by keyboard, touch, and pointer, with visible focus and generous hit areas.

## 7. Asset organization

Create 51 candidate manifest entries only after the archive is available. The archive may contain duplicates and screenshots, so mark each item for review and include it in the gallery only after individual curation. Keep stable IDs, source filename, curation/duplicate status, `duplicate_of`, room assignment, order, original dimensions/aspect ratio, display size class, alt text, caption, and loading priority. Mark the two intended portraits as an entrance pair before Room 1. Preserve originals outside the source repository; use optimized delivery copies and asset pointers in the app after the owner approves the hosting audience. Never use her photographs on the landing page or use the mood board as a content image.

## 8. Milestones and verification

1. **Confirm content and privacy copy** — make the reported archive and two entrance portraits available; curate duplicates/screenshots; set room order and captions; approve four fun multiple-choice prompts/options; and confirm retention/deletion wording. The five relationship questions are already specified above. Keep any missing personal content clearly unfilled rather than making it up.
2. **Connect Lovable Cloud** — enable it in Build mode, then create the four tables, constraints, and RLS policies before writing real entries.
3. **Build the visual foundation and story shell** — replace the starter page, establish tokens and typography, implement the chapter controller, responsive navigation, and privacy notice.
4. **Build chapters 1–5 and 7–8** — keep the landing independent of her photos; implement the birthday form, letter, four multiple-choice questions, five structured Yes/No answers, single playful final confirmation, and complete respectful endings.
5. **Build and tune the museum** — add rooms and real assets, then check image loading, aspect ratios, mobile composition, scroll performance, and fallback behavior.
6. **Connect persistence and harden validation** — exercise insert flows, confirm data is saved, and verify visitors cannot read or alter stored responses.
7. **End-to-end review** — test desktop at 1280×1800 and representative mobile sizes; cover keyboard-only use, reduced motion, refresh/re-entry, date correction, no-response finale, loading failures, and readable contrast.

Add focused tests for the owner-facing rules: past and future birthdays are accepted, birthday never changes access, four quiz answers use stable option keys, relationship answers accept only Yes/No, the final No remains visible, and both finale outcomes are complete. Verify RLS behavior with anonymous visitors. Check the finished preview in a browser before calling the experience complete.

## Technical risks and custom work

- The architectural museum, scroll-linked perspective, wax-seal letter, and flower/petal finale require custom interaction and layout work; ordinary generated sections will not satisfy the reference.
- The 51-file archive may include duplicates and screenshots; manual curation is required before publication. Large selected originals can slow mobile loading; resize delivery files, preserve ratios, load the entrance pair on museum entry, and lazy-load later rooms.
- Public-link access is intentionally not authentication. Anyone with the link may submit; photographs displayed to visitors can be copied. Anonymous responses must remain unreadable from the public app.
- Scroll effects can cause jank or discomfort; use transforms sparingly, keep native scrolling, and provide reduced-motion and mobile compositions.
- Exact personal copy, image choices, room order, and retention/deletion wording are not present in the brief and must come from the owner before launch.
