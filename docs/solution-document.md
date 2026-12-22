# HireSmart — HR Solution Document

**Employer:** TalentBridge Technologies (fictional prototype)  
**Product:** HireSmart (Task 8)  
**Version:** v1.1 (Final Prototype Delivery)  
**Date:** `2026-12-22` *(live rollout date: `[placeholder]`)*

---

## 1. Executive Summary
HireSmart is a free, privacy-respecting hiring and HR assistant prototype designed for three entry-level hybrid roles at TalentBridge Technologies:
- **Java Developer (fresher)**
- **QA Engineer (entry level)**
- **Business Analyst (fresher)**

It unifies candidate clarity (mobile-friendly Careers Page), low-effort intake automation (Google Form + Sheet + Apps Script), grounded FAQ support with mandatory human hand-over (Ask HR), and transparent pipeline tracking (Hiring Dashboard with 25 dummy candidates).

---

## 2. Solution Architecture (Free Tools Only)

```text
[knowledge.md — Single Source of Truth]
        |
        +---> index.html (Careers Page, GitHub Pages)
        |        |
        |        v ("Apply Now")
        |     Google Form (bias-free, skills-based)
        |        |
        |        v (onFormSubmit trigger)
        |     Google Sheet + Code.gs (Candidate ID, ISO timestamp, Auto-Ack Email)
        |
        +---> ask-hr.html (Rule/keyword chat, "Talk to a person", hand-over scripts)
        |        |
        |        v (topic counts only via localStorage — NO message text saved)
        +---> dashboard.html (25 dummy candidates, 0-5 advice score, funnel, TTH, hand-overs)
```

- **Hosting:** GitHub Pages (`$0`, static HTTPS).
- **No backend servers, no paid APIs, no exposed API keys.**

---

## 3. The 6-Step Fair Hiring Process
1. **Apply:** Skills-based Google Form. Auto-acknowledgement email returns a unique Candidate ID (`TB-2026-XXXX`) and ISO timestamp.
2. **Structured resume screening:** Human reviewer checks **must-have skills only** (`0–5` rubric). Automated score is *advice only*.
3. **Skills assessment:** Practical role-specific task. Accommodations handled privately by `[Health & Accommodations Contact placeholder]`.
4. **Structured interview:** **2 interviewers** use role-aligned questions and a shared scoring guide.
5. **Decision meeting:** Human hiring panel reviews structured feedback together and makes the final decision.
6. **Offer and feedback:** Written offer terms and candidate feedback per `[feedback policy placeholder]`.

---

## 4. Fairness, Privacy & AI Governance
- **Zero bias fields:** No photo, age, date of birth, gender, marital status, or origin fields across the Form, Sheet, Careers Page, or Dashboard.
- **Must-have only screening:** Nice-to-have skills are documented on JDs and in candidate detail views as *"not scored in initial screening."*
- **Human-in-the-loop:** Humans decide every advance, hold, decline, and offer.
- **Strict grounding:** Ask HR answers **only** from `knowledge.md`. Unconfirmed facts stay `[placeholder]`.
- **Mandatory hand-over:** Complaints, harassment, health/accommodations, pay disputes, legal/visas, data rights, discipline, crisis/safety, score requests, and unknown questions immediately trigger the standard or urgent hand-over script and name a human contact.
- **No prohibited advice:** Zero medical, legal, or financial advice. Zero score disclosure.
- **Privacy by design:** Prototype uses dummy data only. Hand-over analytics store **topic counts only**, never message text. Retention period: `[data retention period placeholder]`.

---

## 5. Testing Summary (Step 6)
Full results in [`testing/test-log.md`](../testing/test-log.md):
- `0` real emails or PII detected across all files.
- `0` bias fields in Form, Sheet, or Dashboard.
- `25` dummy candidates verified with exact `0–5` must-have scoring.
- `7` real issues logged, fixed, and retested (expanded `Legal`, `Health`, `Score Request`, and `Crisis` triggers; replaced naive comma-counting Sheet formula with exact role-aware skill matching; fixed setup modal tab behavior).

---

## 6. Unconfirmed Placeholders to Complete Before Real Launch
Before moving from prototype to production, TalentBridge HR must replace every `[placeholder]`:
- `[office location]`, `[days in office per week]`, `[remote days per week]`, `[core working hours placeholder]`
- `[salary range placeholder]`, `[benefits package placeholder]`, `[start date placeholder]`, `[application deadline placeholder]`
- `[total days placeholder]`, `[step timeline placeholder]`, `[feedback policy placeholder]`, `[multi-role application policy placeholder]`
- `[data retention period placeholder]`
- All named contacts in `knowledge.md` Section 2 (General HR, TA Lead, People Relations, Health/Accommodations, Payroll, Legal/DPO, Crisis/Emergency)
- `[Google Form URL placeholder]` in `index.html` and `ASK_HR_URL` in `automation/Code.gs`
- Replace draft JDs / 40-question FAQ wording with final HR-approved versions.

---

## 7. Rollout Roadmap (Post-Prototype)
1. **Phase 1 — Replace Placeholders & Review:** HR & Legal/DPO confirm policies, contacts, retention period, and final JDs.
2. **Phase 2 — Pilot Test (Internal):** Run dummy submissions with 5–10 internal testers; validate Apps Script emails and 2-interviewer scoring guide.
3. **Phase 3 — Controlled Launch:** Enable live Form on GitHub Pages (or company domain), keep **Talk to a person** always visible, and audit hand-over counts weekly.
4. **Phase 4 — Review & Improve:** Track time-to-hire, fairness metrics, and FAQ gaps each quarter.
