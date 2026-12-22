# HireSmart — 1-Page PRD

**Employer:** TalentBridge Technologies (fictional)  
**Product:** HireSmart — Fair, Privacy-Respecting Hiring & HR Assistant Prototype  
**Status:** v1.1 (Cross-tested in Step 6)  
**Last Updated:** `2026-12-22` *(prototype build date; live launch date: `[placeholder]`)*  
**Owner:** `[owner name]`

> **Data Notice:** This prototype uses **dummy data only**. All unconfirmed details appear as `[placeholder]`. Replace draft content with TalentBridge's earlier source files (JDs, 40-question FAQ, hand-over rules, and HR AI usage guidelines) where needed.

---

## 1. Problem
Entry-level hiring at TalentBridge Technologies faces three common gaps:
1. **Unclear candidate experience:** Freshers struggle to find clear must-have skills, hiring steps, timelines, and answers to basic HR questions.
2. **Inconsistent screening:** Unstructured resumes and personal fields (photos, age, gender, marital status, origin) invite bias and slow down reviews.
3. **Overloaded HR inbox:** Recruiters answer repetitive questions manually while sensitive topics still need fast, careful human hand-over.

## 2. Users
| User Group | Main Need |
| :--- | :--- |
| **Candidates (freshers / entry level)** | Clear role requirements, fair skills-only apply form, quick acknowledgement, honest answers to HR questions, and an easy way to reach a person. |
| **Hiring Managers & Interviewers** | Consistent must-have skill signals, structured 6-step process (including 2-interviewer scoring guide), and clear funnel visibility. |
| **HR / Recruiting Team** | Automated candidate ID + acknowledgement email, fewer repeat questions, reliable hand-over tracking by topic, and full human control over decisions. |

## 3. Scope
**Roles covered:** Java Developer (fresher), QA Engineer (entry level), Business Analyst (fresher).  
**Work model:** Hybrid (`[office location]`, `[hybrid days per week]`).  
**Hiring steps:** 1 Apply → 2 Structured resume screening → 3 Skills assessment → 4 Structured interview (2 interviewers, scoring guide) → 5 Decision meeting → 6 Offer and feedback.

| In Scope (Prototype) | Out of Scope |
| :--- | :--- |
| Mobile-friendly Careers Page (HTML/CSS/JS) with roles, JDs, benefits `[placeholders]`, hiring steps, timeline, FAQ accordion, and Apply link | Real candidate data, real emails/phones, or live ATS integration |
| Google Form (skills-based, bias-free) + Google Sheet + Apps Script auto-acknowledgement, Candidate ID, and timestamp | Paid tools, custom backend server, or paid LLM APIs |
| Ask HR chat page grounded **only** in `knowledge.md`, with sensitive-topic hand-over + visible "Talk to a person" button + 10 test Qs | Automated hiring or rejection decisions |
| Hiring Dashboard with 20–30 dummy candidates, must-have match score (0–5, **advice only**), funnel, time-to-hire, hand-over counts | Medical, legal, or financial advice; sharing candidate scores via Ask HR |
| Cross-testing log, final solution doc, 12–15 slide deck, backup + live demo scripts | Formal legal compliance sign-off |

## 4. Success Metrics
Targets are marked `[placeholder]` until confirmed by TalentBridge HR.
- **Fairness compliance:** `0` personal-bias fields (photo, age, gender, marital status, origin) across Form, Sheet, and Dashboard.
- **Acknowledgement speed:** `100%` of dummy submissions receive a Candidate ID, timestamp, and auto-acknowledgement email within `[X minutes]`.
- **Ask HR grounding:** `10/10` test questions (5 normal, 5 sensitive) answered strictly from `knowledge.md` or handed over correctly with a named human contact.
- **Zero score leaks:** `0` candidate scores disclosed in Ask HR chat.
- **Process visibility:** Dashboard displays funnel, time-to-hire, must-have match (0–5), and hand-over counts for `20–30` dummy candidates.
- **Candidate clarity (target):** `[X%]` reduction in repetitive HR emails; `[X days]` target time-to-hire.

## 5. Risks & Mitigations
| Risk | Severity | Mitigation |
| :--- | :--- | :--- |
| **Unfair bias in screening** | High | Remove photo, age, gender, marital status, and origin fields. Score **must-have skills only** (0–5). Label every score as *advice only; a human decides*. |
| **Ask HR invents facts or gives unsafe advice** | High | Answer **only** from `knowledge.md`. Use rule/keyword matching first. No medical, legal, or financial advice. Add `[placeholder]` for unconfirmed items. |
| **Missed sensitive HR or crisis messages** | Critical | Detect sensitive topics (complaints, harassment, health, pay disputes, legal, data rights, discipline, crisis). Trigger hand-over script + human contact. Keep "Talk to a person" always visible. |
| **Privacy / data exposure** | High | Prototype uses dummy data only. No personal data sent to third-party servers. Retention period documented as `[placeholder]`. |
| **Candidate score leakage** | High | Ask HR has no access to dashboard scores and refuses all score requests using the hand-over script. |
| **Free-tier tool limits** | Low | Apps Script email quotas apply (`~100/day` personal Gmail); fine for prototype/demo. Provide clear manual test instructions. |

## 6. Guardrails (from Rules & AI Guidelines)
- Dummy data only. No real names, phones, emails, or documents.
- Never invent facts. Unconfirmed info = `[placeholder]`.
- Human-in-the-loop: AI/scoring supports humans; humans make every hiring decision.
- Free tools only.

## 7. Prototype Files & Verification (v1.1)
| Step | Artifact | Status |
| :--- | :--- | :--- |
| Step 1 | `planning/PRD.md`, `planning/wireframes.md`, `planning/tools.md`, `knowledge.md` | Done |
| Step 2 | `index.html` (mobile-friendly Careers Page) | Done |
| Step 3 | `automation/google-form-questions.md`, `sheet-layout.md`, `Code.gs`, `setup-guide.md` | Done |
| Step 4 | `ask-hr.html` + `tests/ask-hr-tests.md` (10+ tests) | Done (BUG-01..03, 05 fixed) |
| Step 5 | `dashboard.html` (25 dummy candidates, funnel, TTH, hand-overs) | Done |
| Step 6 | `testing/test-log.md` (7 issues logged & resolved) | Done |
| Step 7 | `README.md`, `docs/solution-document.md`, `slides.html`, `docs/*-demo-script.md` | Done |
