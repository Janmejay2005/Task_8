# HireSmart — TalentBridge Technologies (Task 8 Prototype)

A fair, privacy-respecting hiring and HR assistant prototype built with **free tools only** and **dummy data only**.

> **Important Rules:**
> - **Dummy data only.** No real names, emails, phones, or documents.
> - **Zero invented facts.** Unconfirmed details appear as `[placeholder]`.
> - **Fairness first.** No photo, age, gender, marital status, or origin fields anywhere. Must-have skills only (0–5) as *advice only; a human decides*.
> - **Safe Ask HR.** Grounded strictly in `knowledge.md`, with mandatory human hand-over for sensitive topics, unknown queries, and score requests.

---

## Live Pages (Open Locally or Host on GitHub Pages)
- **Careers Page:** [`index.html`](./index.html) — Mobile-friendly roles, full JDs, benefits `[placeholders]`, 6 hiring steps, timeline, FAQ accordion, Apply button.
- **Ask HR Assistant:** [`ask-hr.html`](./ask-hr.html) — Knowledge-grounded chat, always-visible **Talk to a person** button, sensitive-topic hand-over scripts, privacy-safe topic counter.
- **Hiring Dashboard:** [`dashboard.html`](./dashboard.html) — 25 dummy candidates, 0–5 must-have match (*advice only*), hiring funnel, time-to-hire, hand-overs by topic, CSV export.
- **14-Slide Deck:** [`slides.html`](./slides.html) — Interactive presentation deck (arrow keys, speaker notes toggle, print-to-PDF ready).

---

## Repository Map (Built Step by Step)

| Step | Files | Description |
| :--- | :--- | :--- |
| **Step 1** | `planning/PRD.md`, `planning/wireframes.md`, `planning/tools.md`, `knowledge.md` | 1-page PRD, ASCII wireframes, free tool list, single-source-of-truth knowledge file (3 JDs, 6 steps, 40-Q FAQ, hand-over rules, AI guidelines) |
| **Step 2** | `index.html` | Mobile-friendly Careers Page |
| **Step 3** | `automation/google-form-questions.md`, `sheet-layout.md`, `Code.gs`, `setup-guide.md` | Bias-free Google Form spec, Sheet layout, Apps Script auto-ID + timestamp + acknowledgement email |
| **Step 4** | `ask-hr.html`, `tests/ask-hr-tests.md` | Ask HR chat page + 10 test questions (5 normal, 5 sensitive) + 4 edge cases |
| **Step 5** | `dashboard.html` | Hiring Dashboard with 25 dummy candidates |
| **Step 6** | `testing/test-log.md` | Cross-test report, 7 logged/resolved issues, updated PRD & knowledge file |
| **Step 7** | `docs/solution-document.md`, `slides.html`, `docs/slide-deck-outline.md`, `docs/backup-demo-video-script.md`, `docs/live-demo-script.md` | Final HR solution doc, 14-slide deck, backup video script, live demo script |

---

## Quick Start (Free Hosting on GitHub Pages)
1. Push this repository to GitHub (`https://github.com/Janmejay2005/Task_8`).
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch** → Branch: **`main`** → Folder: **`/ (root)`** → **Save**.
4. Wait ~1 minute. Your live URL will be `https://janmejay2005.github.io/Task_8/`.
5. To connect the **Apply Now** button to your real Google Form, follow [`automation/setup-guide.md`](./automation/setup-guide.md) and paste your Form link into `GOOGLE_FORM_URL` in `index.html`.
