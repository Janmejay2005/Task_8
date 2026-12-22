# HireSmart — Wireframes (Step 1)

Simple text/ASCII wireframes for all 4 prototype views. Designed **mobile-first** for candidates and **desktop-friendly** for HR/hiring managers.

---

## 1. Careers Page (Mobile-First + Desktop Notes)

### Mobile Layout (~375px wide)
```text
+----------------------------------+
| TalentBridge Technologies        |
| [Roles] [Process] [FAQ] [Ask HR] |
+----------------------------------+
| HIRE SMART CAREERS               |
| Fair, skills-first hiring        |
| Work model: Hybrid [location]    |
| [ View Open Roles ] [ Ask HR ]   |
+----------------------------------+
| OPEN ROLES (3)                   |
| +------------------------------+ |
| | Java Developer (Fresher)     | |
| | Hybrid | [salary/location]   | |
| | Must-have: Java, SQL, Git... | |
| | [ View JD ]  [ Apply Now ]   | |
| +------------------------------+ |
| +------------------------------+ |
| | QA Engineer (Entry Level)    | |
| | Hybrid | [salary/location]   | |
| | Must-have: Testing, Bugs...  | |
| | [ View JD ]  [ Apply Now ]   | |
| +------------------------------+ |
| +------------------------------+ |
| | Business Analyst (Fresher)   | |
| | Hybrid | [salary/location]   | |
| | Must-have: Req, SQL/Excel... | |
| | [ View JD ]  [ Apply Now ]   | |
| +------------------------------+ |
+----------------------------------+
| EXPANDED JD (Modal / Drawer)     |
| - Responsibilities               |
| - Must-have skills (scored)      |
| - Nice-to-have (not scored)      |
| - Work model & [salary]          |
| - [ Apply via Google Form -> ]   |
+----------------------------------+
| BENEFITS (Unconfirmed)           |
| [ Health plan placeholder ]      |
| [ Learning budget placeholder ]  |
| [ Hybrid stipend placeholder ]   |
+----------------------------------+
| 6-STEP HIRING PROCESS & TIMELINE |
| 1. Apply               [days]    |
| 2. Resume screening    [days]    |
| 3. Skills assessment   [days]    |
| 4. Structured interview          |
|    (2 interviewers, guide) [days]|
| 5. Decision meeting    [days]    |
| 6. Offer & feedback    [days]    |
+----------------------------------+
| FAIRNESS & PRIVACY PROMISE       |
| No photo, age, gender, marital   |
| status, or origin requested.     |
+----------------------------------+
| FAQ ACCORDION                    |
| [v] How does hybrid work?        |
| [>] Do I need a photo?           |
| [>] How are applications scored? |
| ... (links to Ask HR for more)   |
+----------------------------------+
| Footer: [privacy contact]        |
| [ Ask HR ]   [ Apply Now ]       |
+----------------------------------+
```
*Desktop (>768px): Role cards sit in a 3-column grid; hiring steps display horizontally across 6 columns.*

---

## 2. Apply Flow (Careers → Form → Sheet → Email)

```text
[1. Careers Page]
   User clicks "Apply Now"
          |
          v
[2. Google Form — Skills-Based, Bias-Free]
   +------------------------------------------+
   | Section A: Basic Contact (Dummy Only)    |
   |  - Full Name (dummy allowed)             |
   |  - Email Address (for acknowledgement)   |
   |  - Role Applying For (dropdown: 3 roles) |
   |  - Preferred Work Model confirmation     |
   |    (Hybrid)                              |
   |  (NO photo, age, gender, marital status, |
   |   nationality/origin, or DOB fields!)    |
   |                                          |
   | Section B: Must-Have Skills (by Role)    |
   |  - Checkbox / rating of role skills      |
   |  - Short project/skills summary (text)   |
   |  - Portfolio / GitHub link (optional)    |
   |                                          |
   | Section C: Consent & Privacy Notice      |
   |  - Dummy data / privacy ack checkbox     |
   |  - Retention period: [placeholder]       |
   |  - [ Submit Application ]                |
   +------------------------------------------+
          |
          v (onFormSubmit trigger)
[3. Google Sheet + Apps Script]
   - Generates Candidate ID: e.g. TB-2026-0001
   - Writes Timestamp (ISO / local)
   - Writes Status: "1 - Applied"
   - Keeps raw answers in Sheet columns
          |
          v
[4. Automatic Acknowledgement Email]
   +------------------------------------------+
   | Subject: Application Received -          |
   |          TalentBridge [TB-2026-0001]     |
   |                                          |
   | Hello [Name],                            |
   | Thank you for applying for [Role].       |
   | Your Candidate ID: TB-2026-0001          |
   | Received at: [Timestamp]                 |
   | Next step: Step 2 Structured resume      |
   | screening ([timeline placeholder]).      |
   | Questions? Use Ask HR or contact         |
   | [HR Contact placeholder].                |
   +------------------------------------------+
```

---

## 3. Ask HR Chat Page

```text
+--------------------------------------------------+
| TalentBridge Ask HR        [ Talk to a Person ]  |  <- always visible
+--------------------------------------------------+
| Banner: Answers come ONLY from our knowledge     |
| file. No medical, legal, or financial advice.    |
| Scores are never shared. Dummy data only.        |
+--------------------------------------------------+
| Quick topics:                                    |
| [Hiring steps] [Hybrid work] [Must-have skills]  |
| [Benefits] [Privacy] [Talk to a person]          |
+--------------------------------------------------+
|                                                  |
|  (Bot) Hi! I can answer general HR & hiring      |
|        questions from our knowledge file.        |
|        Need a human? Click "Talk to a Person".   |
|                                                  |
|                         What are the steps? (You)|
|                                                  |
|  (Bot) We use 6 steps: 1 Apply, 2 Structured     |
|        resume screening, 3 Skills assessment,    |
|        4 Structured interview (2 interviewers),  |
|        5 Decision meeting, 6 Offer & feedback.   |
|        [Source: knowledge.md > Hiring Steps]     |
|                                                  |
|           I want to report harassment (You)      |
|                                                  |
|  (Bot) ! HAND-OVER TO HUMAN CONTACT !            |
|        I cannot handle sensitive topics like     |
|        harassment. Please contact:               |
|        [People Relations Contact placeholder]    |
|        Email: [placeholder] | Phone: [placeholder]|
|        Expected reply: [placeholder]             |
|        [ Open Human Contact Card ]               |
|                                                  |
+--------------------------------------------------+
| [ Type your question...               ] [ Send ] |
+--------------------------------------------------+
| Note: Sensitive topics are flagged & routed to   |
| a human. Do not enter real personal details.     |
+--------------------------------------------------+
```

---

## 4. Hiring Dashboard (HR / Hiring Manager View)

```text
+-------------------------------------------------------------------+
| HireSmart Dashboard (Dummy Data Only)    Role: [All v]  Step: [v] |
+-------------------------------------------------------------------+
| ! NOTICE: Resume scores (0-5) measure must-have skills ONLY and   |
|   are ADVICE for human reviewers. A human makes every decision.   |
+-------------------------------------------------------------------+
| KPI CARDS                                                         |
| +---------------+ +---------------+ +---------------+ +----------+|
| | Total Applied | | Avg Time-to-  | | Offers Made   | | Ask HR   ||
| |      25       | | Hire: [X] d   | |       3       | | Handover ||
| | (Dummy count) | | (Dummy avg)   | | (Dummy count) | |    14    ||
| +---------------+ +---------------+ +---------------+ +----------+|
+-------------------------------------------------------------------+
| CHARTS ROW                                                        |
| +-------------------------------+ +------------------------------+|
| | Hiring Funnel (Applied->Offer)| | Hand-overs by Topic          ||
| | 1 Applied        |||||||| 25  | | Harassment      ||||  4      ||
| | 2 Screening      ||||||   18  | | Pay dispute     |||   3      ||
| | 3 Assessment     |||||    12  | | Health          |||   3      ||
| | 4 Interview      |||       7  | | Data rights     ||    2      ||
| | 5 Decision       ||        4  | | Legal/Complaint ||    2      ||
| | 6 Offer          |         3  | | (Dummy counts)               ||
| +-------------------------------+ +------------------------------+|
+-------------------------------------------------------------------+
| TIME-TO-HIRE BY ROLE (Average days - Dummy data)                  |
| Java Dev (Fresher):   [bar] X days                                |
| QA Engineer (Entry):  [bar] Y days                                |
| Business Analyst:     [bar] Z days                                |
+-------------------------------------------------------------------+
| CANDIDATE TABLE (20-30 Dummy Records, NO bias fields)             |
| +------------+----------+--------+----------+------------+-------+|
| | ID         | Name*    | Role   | Step     | Must-Have  | Human ||
| |            | (Dummy)  |        |          | Advice 0-5 | Status||
| +------------+----------+--------+----------+------------+-------+|
| | TB-2026-01 | Demo A   | Java   | 4 Interv | 4/5        |Review ||
| | TB-2026-02 | Demo B   | QA     | 2 Screen | 3/5        |Review ||
| | TB-2026-03 | Demo C   | BA     | 6 Offer  | 5/5        |Human OK|
| +------------+----------+--------+----------+------------+-------+|
| *Click a row to see matched vs missing must-have skills only.     |
|  (No photo, age, gender, marital status, or origin columns.)      |
+-------------------------------------------------------------------+
```
