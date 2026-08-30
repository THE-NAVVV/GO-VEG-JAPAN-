# Go Veg Japan — Website

Live site: https://govegjapan.com/

> **Note:** This project is not hosted on GitHub (client request). This README is provided as a
> standalone reference file alongside the raw project files, and should be kept with them
> wherever they're stored/shared.

---

## 1. What this is

A marketing + community website for **Go Veg Japan**, a wellness brand run by Marie, focused on
Japanese food traditions, holistic self-care, and community. The site is built as static
HTML/CSS/JS (no build step, no framework) and pulls some content live from Google Sheets via
Google Apps Script endpoints.

## 2. File structure

```
index.html            Home page — hero, About, Weekly Meal Plan, Pantry, Experiences,
                       Community, Instagram feed, Membership section (currently disabled), Footer
blog.html              Blog / Journal listing page (posts loaded live from a Google Sheet)
partnerships.html      Partnerships page with an inquiry form
privacy-policy.html    Legal — Privacy Policy
terms.html             Legal — Terms & Conditions
style.css              All styling for every page (shared)
script.js              All shared JS logic for every page (shared)
admin.html             PIN-protected control panel — manages members, partnerships, blog,
                       pantry, Instagram glimpses & philosophy text (see §6). NOT linked from
                       the public site — accessed directly by URL.
assets/                Logo files etc. (not included in this bundle — referenced by relative path)
```

All 5 HTML pages load the same `style.css` and `script.js`, so any shared JS/CSS change affects
every page at once.

## 3. Page-by-page notes

### index.html
- Hero section with animated petals.
- **About** — brand story.
- **A Gentle Week** (`#rituals`) — sample weekly meal plan cards. Marked as a "members exclusive"
  locked section (see §5).
- **The Pantry** (`#pantry`) — live-loaded ingredient cards, pulled from a Google Sheet
  (`PANTRY_URL`, see §6).
- **Experiences** (`#experiences`) — locked section (see §5).
- **Community** (`#community`) — locked section (see §5).
- **Instagram Glimpses** — live-loaded recent posts, pulled from a Google Sheet (`INSTA_URL`).
- **Free Membership / Wellness Card** (`#membership`) — currently **disabled**, see §5.
- Footer with nav links to all pages + legal.

### blog.html
- Journal / blog post grid, live-loaded from a Google Sheet (`BLOG_URL`).
- Was a locked section (unlocked after Wellness Card submission) — currently shown open
  (see §5).

### partnerships.html
- "Who We Collaborate With" pill list + "Why Partner With Us" card grid (static content).
- Partnership inquiry form — submits to a Google Sheet via `PARTNERSHIP_SHEET_URL`.

### privacy-policy.html / terms.html
- Static legal text. References the Wellness Card / membership data practices — worth revisiting
  once the membership flow is re-enabled or permanently changed, so the legal text matches what
  the site actually does.

## 4. Shared JS/CSS behavior (script.js / style.css)

- Smooth scrolling (Lenis) + scroll-triggered reveal animations (GSAP).
- Sticky nav with hamburger menu on mobile.
- "Magnetic" hover effect on buttons/links (`data-magnetic`).
- Contact modal (footer "Contact" button).
- Confetti/toast helper functions (originally built for the membership "welcome" celebration).
- Three Google Sheet–backed content feeds: Pantry, Instagram Glimpses, and a "Philosophy"
  section, each independently fetched via `fetch(...+'?action=data')` and rendered client-side.

## 5. ⚠️ Membership / Wellness Card — currently disabled

As of this version, the **Free Membership → Wellness Card → unlock content** flow has been
**temporarily switched off** and replaced with a simple "Coming Soon" state:

- The `#membership` section in `index.html` (the whole Wellness Card form) is wrapped in an
  HTML comment.
- The `initWellnessCard()` / `restoreMembershipState()` / unlock-and-celebrate JS block in
  `script.js` is wrapped in a `/* ... */` comment and its calls in `init()` are commented out.
- Every "Free Membership" button/link (nav bar on all 5 pages, footer "Membership" link) now
  triggers a small **"Free Membership — Opening Soon!"** toast instead of scrolling to / opening
  the form.
- The lock-overlay badges that used to say "Join our Community to unlock" now say
  **"Coming Soon"**, and no longer link to the membership section.
- **All previously-locked content is currently unlocked for everyone** — a new
  `unlockEverythingForNow()` function runs on every page load and force-adds the `is-unlocked`
  class to every `.locked-section`, so the Gentle Week cards, Experiences, Community, and Blog
  posts are all publicly visible right now, with no form required.

### How to re-enable the original flow later
Every line that was added for the "Coming Soon" state is marked with an inline comment:
```
// for enable that delete this line
```
Every line/block that was disabled from the original flow is marked with:
```
for enable that uncomment it
```
To restore the original Wellness Card unlock flow:
1. In `script.js`: delete every line marked `for enable that delete this line`
   (this removes the toast + force-unlock logic), then remove the `/* for enable that uncomment
   it ... */` wrapper around the original membership block so it runs again, and uncomment
   `restoreMembershipState();` and `initWellnessCard();` inside `init()`.
2. In `index.html`: delete the "Coming Soon" button/overlay markup lines marked
   `for enable that delete this line`, then remove the `<!-- for enable that uncomment it ...
   -->` wrapper around the `#membership` section, and uncomment the original nav/footer
   membership buttons.
3. In `blog.html`, `partnerships.html`, `privacy-policy.html`, `terms.html`: same pattern —
   delete the "Coming Soon" nav button lines, uncomment the original `<a href="index.html#membership">`
   links (and in `blog.html`, the original lock-overlay block too).

## 6. Admin Panel — `admin.html`

There is a **separate admin/control panel page** (`admin.html`, titled "Membership Register —
Go Veg Japan") that is NOT linked from anywhere on the public site. It's meant to be opened
directly by URL (e.g. `https://govegjapan.com/admin.html`) and gives Marie/the client full
control over almost everything the live site shows, without touching code.

### Access
- The page is protected by a simple PIN gate (not real authentication — just a client-side
  check, good enough to keep casual visitors out, not a determined attacker).
- The PIN is hardcoded in a `<script>` near the bottom of `admin.html` as `CORRECT_PIN` — check
  the file directly rather than storing it in this README. Change that string in the file
  directly if it ever needs to be rotated.
- Once unlocked, it stays unlocked for that browser tab/session (`sessionStorage`), so it won't
  ask again until the browser tab is closed.
- **This file should be uploaded to the same hosting as the rest of the site, but its URL should
  not be linked anywhere public** — treat the PIN + the fact that this page exists as
  confidential, same as the rest of this project.

### What it controls
The panel has 5 sections, switched via buttons at the top:

1. **Membership / Partnerships dashboard** (default view)
   - Toggle between **Membership** (Wellness Card sign-ups) and **Partnerships** (inquiry form
     submissions) — each pulls live rows from its Google Sheet.
   - Stat cards: total count, joined today, joined this week, and (for membership) % who gave
     health-data consent / (for partnerships) most common organization type.
   - Full searchable, sortable table of every submission (search by email/region or
     org/email, sort newest/oldest first).
   - Each row has a **Delete** button (with a confirm step) — removes that row from the Google
     Sheet.
   - "Refresh" button re-fetches the latest data.

2. **Blog Manager** — add/edit/delete blog posts shown on `blog.html`. Fields: title, tag, date,
   image URL, short description. Has "Preview" (single card) and "Preview in Blog Feed" (see it
   alongside all existing posts, exactly as it'll look live) before publishing.

3. **Pantry Manager** — add/edit/delete the "Featured Ingredients" cards shown on `index.html`
   under The Pantry. Fields: item name, image URL, short description. Same preview options.

4. **Instagram Manager** — add/edit/delete the "Glimpses from Instagram" cards shown on
   `index.html`. Fields: image URL, Instagram post URL, date, caption. Same preview options.

5. **Philosophy Manager** — edits the content of the "Our Philosophy"/About section on
   `index.html` directly (image, eyebrow text, heading, and body copy) — this is a single editable
   record, not a list.

In every one of these sections, publishing/editing/deleting writes straight to the relevant
Google Sheet via its Apps Script Web App — the live site then picks up the change automatically
next time someone loads that page, since the public pages fetch this data live (see §7 below).
No code deploy or file re-upload is needed for these day-to-day content changes — only actual
HTML/CSS/JS/logic changes (like the ones in this handoff) need a developer.

### Bottom line for the client
Once logged into `admin.html` with the PIN, Marie can, entirely on her own:
- See and export/search all Wellness Card members and Partnership inquiries, and delete any row.
- Add, edit, or remove Blog posts, Pantry items, and Instagram glimpses — with a live preview
  before publishing.
- Edit the homepage "Our Philosophy" text and image.

She does **not** need a developer for any of that. A developer is only needed for structural/
design/behavior changes to the site itself (like the membership flow toggle done in this
handoff).

## 7. External integrations (Google Apps Script + Sheets)

The site has **no backend of its own** — all dynamic content and form submissions go through
Google Apps Script Web Apps, each backed by a Google Sheet that Marie/the client manages
directly.

| Purpose                          | Used in              | Variable name           |
|-----------------------------------|-----------------------|--------------------------|
| Pantry items (Featured Ingredients) | `index.html`         | `PANTRY_URL`             |
| Instagram Glimpses feed           | `script.js`           | `INSTA_URL`              |
| Philosophy / about content        | `script.js`           | `PHILOSOPHY_URL`         |
| Blog / Journal posts              | `blog.html`           | `BLOG_URL`               |
| Partnership inquiry form submit   | `partnerships.html`   | `PARTNERSHIP_SHEET_URL`  |
| Wellness Card submit (currently disabled) | `script.js`    | `WELLNESS_SHEET_URL`     |

All content-fetching calls hit the endpoint with `?action=data` and expect JSON back
(`{ result: 'success', rows: [...] }`). Form submissions POST as `no-cors` fire-and-forget
requests (so the browser won't see a response — success is assumed on submit).

If any of these stop working, the fix is almost always on the Google Apps Script / Sheet side
(re-deploying the script, sheet permissions, or a renamed column header), not in this front-end
code.

## 8. Deployment

- The site is live at **https://govegjapan.com/**.
- Since it's plain static HTML/CSS/JS, deploying an update just means uploading the changed
  file(s) to wherever the live site is hosted (whatever the client's current hosting/FTP/CMS
  setup is) — there's no build/compile step.
- **This project is intentionally not on GitHub** per the client's request — treat this folder
  of files (and this README) as the single source of truth, and keep backups accordingly.

## 9. Known things worth double-checking later

- `profileData.place` is referenced in the Wellness Card submit payload (`script.js`) but no
  form field actually sets a `place` value — likely a leftover from an earlier version of the
  form. Not an issue right now since the whole flow is disabled, but worth cleaning up if the
  Wellness Card is re-enabled.
- Legal pages (`privacy-policy.html`, `terms.html`) still describe the Wellness Card / membership
  data flow in detail — if the membership feature ends up staying off long-term (rather than
  just "coming soon"), these pages should be revisited so they match reality.
