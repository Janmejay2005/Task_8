# Step 3 Setup Guide — Application Automation (You Do This Once)

Total time: **~10 minutes**. Cost: **$0 (free Google account)**.

## Step A — Create the Google Form
1. Go to `https://forms.google.com` and click **Blank form**.
2. Copy the title, description, and Questions 1–11 from [google-form-questions.md](./google-form-questions.md).
3. Double-check: **zero** questions for photo, age, DOB, gender, marital status, or origin.
4. Click **Send** → link icon → copy the Form URL.

## Step B — Link the Form to a Google Sheet
1. Inside your Google Form, click the **Responses** tab.
2. Click **Link to Sheets** → **Create a new spreadsheet** → **Create**.
3. Name it `HireSmart Applications (Dummy Data)`.
4. Verify the bottom tab is named `Form Responses 1` (matches `CONFIG.SHEET_NAME` in `Code.gs`).

## Step C — Paste the Apps Script
1. In the Google Sheet, click **Extensions → Apps Script**.
2. Delete any starter text in `Code.gs`.
3. Paste the entire contents of [Code.gs](./Code.gs).
4. Update placeholders inside `CONFIG` (`HR_CONTACT_NAME`, `HR_CONTACT_EMAIL`, `ASK_HR_URL`, etc.) if you have confirmed values — otherwise keep `[placeholder]`.
5. Click the **Save** icon (floppy disk).

## Step D — Add the Automatic Trigger
1. On the left sidebar in Apps Script, click the **Triggers** clock icon.
2. Click **+ Add Trigger** (bottom right).
3. Set:
   - Choose which function to run: **`onFormSubmit`**
   - Choose which deployment should run: **`Head`**
   - Select event source: **`From spreadsheet`**
   - Select event type: **`On form submit`**
4. Click **Save** and approve Google's permission prompt (if shown "Google hasn't verified this app", click **Advanced → Go to Untitled project (unsafe)** — it is your own script).

## Step E — Test With Dummy Data
1. Open your Google Form link.
2. Submit a **dummy** entry (e.g., `Demo Candidate 01` and your own test email).
3. Check the Google Sheet: columns `Candidate ID` (`TB-2026-0001`), `Script Timestamp (ISO)`, `Ack Email Status` (`SENT`), and `Hiring Step` (`1 - Applied`) appear automatically.
4. Check your email inbox (and Spam) for the automatic acknowledgement email.

## Step F — Connect the Careers Page (`index.html`)
1. Open `index.html` in any text editor.
2. Find line:
   ```js
   const GOOGLE_FORM_URL = "[Google Form URL placeholder]";
   ```
3. Replace `[Google Form URL placeholder]` with your real `https://docs.google.com/forms/...` link.
4. Save and re-push to GitHub Pages.

> **Free-tier quota reminder:** Personal Gmail accounts can send ~100 Apps Script emails per day — plenty for prototype demos.
