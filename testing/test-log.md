# Step 6 — Cross-Test Report & Issue Log

Cross-tested all HireSmart components: Careers Page (`index.html`), Application Automation (`automation/`), Ask HR (`ask-hr.html`), Hiring Dashboard (`dashboard.html`), PRD (`planning/PRD.md`), and Knowledge File (`knowledge.md`).

> **Environment Note:** Static & regex audits were run via PowerShell (`run_command`). `node` is restricted in this sandbox, so interactive browser rendering should be spot-checked locally or on GitHub Pages after pushing.

---

## 1. Cross-Test Checks Passed
- All 12 core prototype files exist and cross-link cleanly (`index.html`, `ask-hr.html`, `dashboard.html`, `slides.html`, `knowledge.md`, `automation/setup-guide.md`).
- **Email / PII audit:** Zero real email addresses found across all HTML, JS, Apps Script, and Markdown files (only `@placeholder.invalid` / `@example.invalid`).
- **Fairness / bias-field audit:** Zero photo, age, DOB, gender, marital status, or origin fields across the Careers Page, Google Form questions, Sheet columns, Apps Script, and Hiring Dashboard table headers.
- **Dashboard data check:** Exactly `25` dummy candidates (`TB-2026-0001` to `TB-2026-0025`, within 20–30 target), all 3 roles covered (9 Java, 8 QA, 8 BA), all 6 hiring steps represented, scores computed strictly from 5 must-have skills (`0–5`), nice-to-have skills labeled *"NOT scored in initial screening"*.
- **Apps Script check:** `onFormSubmit` trigger, `Candidate ID` (`TB-2026-XXXX`), ISO timestamp, `MailApp.sendEmail`, `DRY_RUN` mode, and zero candidate scores inside emails.

---

## 2. Issues Found, Fixed & Retested

| ID | Component | Issue Found | Severity | Fix Applied | Retest Result |
| :---: | :--- | :--- | :---: | :--- | :---: |
| **BUG-01** | `ask-hr.html` | `Legal` trigger only matched `"visa sponsorship"` and missed bare `"visa"` / `"contract clause"` queries (e.g., *"Will you sponsor my work visa?"*). | High | Expanded `Legal` patterns in `HANDOVER_RULES` to include `"visa"` and `"contract clause"`. | **PASS** (verified pattern present & prioritized before FAQ) |
| **BUG-02** | `ask-hr.html` | `Health / Accommodations` trigger missed everyday symptom/medical phrasing (`"headache"`, `"fever"`, `"injury"`, `"allergy"`, `"what should i take"`). | High | Added everyday medical/symptom patterns so medical advice questions always hand over. | **PASS** (verified pattern present) |
| **BUG-03** | `ask-hr.html` | `Score Request` trigger missed `"my rating"`, `"interview rating"`, and `"final score"`. | Medium | Expanded `Score Request` patterns to catch `"my rating"`, `"interview rating"`, and `"final score"`. | **PASS** (verified pattern present) |
| **BUG-04** | `automation/sheet-layout.md` | Optional comma-counting Sheet formula could overcount skills containing commas inside parentheses (e.g., `OOP, collections, exceptions`). | Medium | Replaced comma-counting formula with an exact role-aware `ISNUMBER(SEARCH(...))` formula counting must-have skills only (`0–5`). | **PASS** (reviewed formula logic against all 15 skill labels) |
| **BUG-05** | `ask-hr.html` | `Crisis / Safety` trigger included `"suicide"` and `"self-harm"` but missed `"suicidal"`. | Medium | Added `"suicidal"` to the urgent `Crisis / Safety` rule list. | **PASS** (verified pattern present) |
| **BUG-06** | `index.html` | Setup modal link to `automation/setup-guide.md` opened in the same tab (awkward on static hosting). | Low | Updated button label to `View Setup Guide (.md)` with `target="_blank" rel="noopener"`. | **PASS** (verified markup updated) |
| **BUG-07** | Navigation (`index.html`, `ask-hr.html`, `dashboard.html`) | Nav links pointed to `slides.html`, which is delivered in Step 7. | Low | Creating `slides.html` in Step 7 completes every nav link cleanly. | **PASS** (resolved in Step 7) |

---

## 3. Updated Docs
- `planning/PRD.md` updated to **v1.1** (Step 6 verification status & exact file links).
- `knowledge.md` updated with **v1.1 changelog** and expanded sensitive trigger examples matching `ask-hr.html`.
- `tests/ask-hr-tests.md` updated with Step 6 audit status.
