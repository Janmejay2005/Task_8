# Google Sheet Column Layout — HireSmart Applications

When you link your Google Form to a Google Sheet (**Responses → Link to Sheets**), Google automatically creates the form columns starting in Column A (`Form Responses 1`).

The Apps Script (`automation/Code.gs`) automatically ensures the tracking columns exist on the right and fills them in on every submission.

---

## Recommended Column Layout (`Form Responses 1`)

| Col | Column Header | Source | Example Dummy Value | Notes |
| :---: | :--- | :--- | :--- | :--- |
| **A** | `Timestamp` | Google Form | `2026-12-22 10:15:30` | Default form submit timestamp |
| **B** | `Full Name (dummy allowed)` | Form Q1 | `Demo Candidate 01` | Dummy data only |
| **C** | `Email Address (for auto-acknowledgement)` | Form Q2 | `demo.01@example.invalid` | Used only by Apps Script email |
| **D** | `Role Applying For` | Form Q3 | `Java Developer (Fresher)` | Matches exact role titles |
| **E** | `Hybrid work model` | Form Q4 | `Yes — Hybrid` | Work model check |
| **F** | `Java Must-Have Skills` | Form Q5 | `Core Java..., Basic SQL..., Basic Git...` | Comma-separated checkboxes |
| **G** | `QA Must-Have Skills` | Form Q6 | *(blank if Java role)* | Comma-separated checkboxes |
| **H** | `BA Must-Have Skills` | Form Q7 | *(blank if Java role)* | Comma-separated checkboxes |
| **I** | `Project / Skills Summary` | Form Q8 | `Built a small Java library CLI with SQL...` | Text summary |
| **J** | `Portfolio / GitHub Link` | Form Q9 | `https://example.invalid/demo-java` | Optional |
| **K** | `Consent & Dummy Data Ack` | Form Q10 | `I understand...` | Required privacy consent |
| **L** | `Adjustment Request` | Form Q11 | `No` | Never asks medical details |
| **M** | `Candidate ID` | **Apps Script** | `TB-2026-0001` | Auto-generated unique ID |
| **N** | `Script Timestamp (ISO)` | **Apps Script** | `2026-12-22T04:45:30Z` | Exact UTC ISO timestamp |
| **O** | `Ack Email Status` | **Apps Script** | `SENT` / `DRY_RUN` / `ERROR` | Tracks confirmation email |
| **P** | `Hiring Step` | **Apps Script** | `1 - Applied` | Human updates steps 2–6 |
| **Q** | `Must-Have Advice Score (0-5)` | Formula / Human | `3` | **Advice only; human decides** |
| **R** | `Human Reviewer Decision` | Human only | `Reviewing` | e.g., `Reviewing`, `Advance`, `Hold`, `Offer`, `No` |

---

## Optional Google Sheet Formula for Advice Score (Col Q)
Because skill names can contain commas inside parentheses (e.g., `OOP, collections, exceptions`), do **not** count commas directly. Paste this safe keyword formula into cell `Q2` (and copy down) to count matched **must-have skills only** (`0–5`, **advice only; a human decides**):

```excel
=IF(D2="", "", MIN(5,
  IF(ISNUMBER(SEARCH("Java", D2)),
    --ISNUMBER(SEARCH("Core Java", F2)) +
    --ISNUMBER(SEARCH("Basic SQL", F2)) +
    --ISNUMBER(SEARCH("Basic Git", F2)) +
    --ISNUMBER(SEARCH("Problem solving", F2)) +
    --ISNUMBER(SEARCH("Clear written", F2)),
  IF(ISNUMBER(SEARCH("QA", D2)),
    --ISNUMBER(SEARCH("Software testing", G2)) +
    --ISNUMBER(SEARCH("Clear bug reporting", G2)) +
    --ISNUMBER(SEARCH("SDLC", G2)) +
    --ISNUMBER(SEARCH("Attention to detail", G2)) +
    --ISNUMBER(SEARCH("Clear written", G2)),
    --ISNUMBER(SEARCH("Requirements gathering", H2)) +
    --ISNUMBER(SEARCH("Spreadsheet basics", H2)) +
    --ISNUMBER(SEARCH("Process mapping", H2)) +
    --ISNUMBER(SEARCH("Analytical problem", H2)) +
    --ISNUMBER(SEARCH("Clear stakeholder", H2))
  ))
))
```
*(Remember: this score is advice only for human review in Step 2. Humans verify actual skill evidence before advancing or declining any candidate.)*

> **Fairness Check:** Notice there are **zero** columns for photo, age, DOB, gender, marital status, or origin anywhere in this sheet.
