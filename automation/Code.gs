/**
 * HireSmart Application Automation — Google Apps Script (Step 3)
 * Employer: TalentBridge Technologies (fictional prototype)
 *
 * What this script does on every Google Form submit:
 *  1. Generates a unique Candidate ID (e.g., TB-2026-0001).
 *  2. Writes the Candidate ID, ISO timestamp, email status, and "1 - Applied" step to the Sheet.
 *  3. Sends an automatic plain-text acknowledgement email with Candidate ID and timestamp.
 *
 * Rules followed:
 *  - Dummy data only. Unconfirmed info uses [placeholder].
 *  - No photo, age, gender, marital status, or origin fields read or logged.
 *  - Never shares candidate scores in emails.
 *
 * Setup: See automation/setup-guide.md
 */

const CONFIG = {
  COMPANY_NAME: "TalentBridge Technologies",
  ID_PREFIX: "TB-2026-",
  SHEET_NAME: "Form Responses 1", // Default tab name created by Google Forms
  HR_CONTACT_NAME: "[HR Contact Name placeholder]",
  HR_CONTACT_EMAIL: "[hr-contact@placeholder.invalid]",
  TIMELINE_NOTE: "[days placeholder]",
  RETENTION_NOTE: "[data retention period placeholder]",
  ASK_HR_URL: "[Ask HR page URL placeholder]",
  DRY_RUN: false // Set true to test ID & timestamp writing without sending emails
};

/**
 * Trigger function — attach this to "From spreadsheet" -> "On form submit".
 * @param {GoogleAppsScript.Events.SheetsOnFormSubmit} e
 */
function onFormSubmit(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = (e && e.range) ? e.range.getSheet() : ss.getSheetByName(CONFIG.SHEET_NAME);
    if (!sheet) {
      throw new Error('Sheet "' + CONFIG.SHEET_NAME + '" not found. Update CONFIG.SHEET_NAME.');
    }

    const row = (e && e.range) ? e.range.getRow() : sheet.getLastRow();
    const cols = ensureTrackingColumns_(sheet);
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const rowValues = sheet.getRange(row, 1, 1, sheet.getLastColumn()).getValues()[0];

    // Prevent double-processing if Candidate ID already exists
    const existingId = String(sheet.getRange(row, cols.candidateId).getValue() || "").trim();
    if (existingId) {
      Logger.log("Row " + row + " already has Candidate ID: " + existingId);
      return;
    }

    // Read only allowed non-bias fields by partial header match
    const name = findValueByHeader_(headers, rowValues, ["full name", "name"]) || "Candidate";
    const email = findValueByHeader_(headers, rowValues, ["email"]).trim();
    const role = findValueByHeader_(headers, rowValues, ["role applying", "role"]) || "[role placeholder]";

    // Generate sequential unique Candidate ID and ISO timestamp
    const candidateId = nextCandidateId_();
    const isoTimestamp = new Date().toISOString();

    sheet.getRange(row, cols.candidateId).setValue(candidateId);
    sheet.getRange(row, cols.scriptTimestamp).setValue(isoTimestamp);
    sheet.getRange(row, cols.hiringStep).setValue("1 - Applied");

    // Send automatic acknowledgement email
    let emailStatus = "SKIPPED_NO_EMAIL";
    if (CONFIG.DRY_RUN) {
      emailStatus = "DRY_RUN";
    } else if (email && isValidEmail_(email)) {
      sendAcknowledgementEmail_(email, name, role, candidateId, isoTimestamp);
      emailStatus = "SENT";
    } else if (email) {
      emailStatus = "INVALID_EMAIL";
    }

    sheet.getRange(row, cols.emailStatus).setValue(emailStatus);
  } catch (err) {
    Logger.log("HireSmart onFormSubmit error: " + err.message);
    try {
      const sheet = (e && e.range) ? e.range.getSheet() : SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEET_NAME);
      if (sheet && e && e.range) {
        const cols = ensureTrackingColumns_(sheet);
        sheet.getRange(e.range.getRow(), cols.emailStatus).setValue("ERROR: " + err.message);
      }
    } catch (_) {
      // Ignore secondary logging error
    }
  } finally {
    lock.releaseLock();
  }
}

/**
 * Ensures the 4 tracking columns exist at the right end of row 1.
 */
function ensureTrackingColumns_(sheet) {
  const wanted = {
    candidateId: "Candidate ID",
    scriptTimestamp: "Script Timestamp (ISO)",
    emailStatus: "Ack Email Status",
    hiringStep: "Hiring Step"
  };

  let lastCol = sheet.getLastColumn();
  if (lastCol === 0) lastCol = 1;
  const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(h => String(h).trim());

  const result = {};
  Object.keys(wanted).forEach(key => {
    const label = wanted[key];
    let idx = headers.indexOf(label);
    if (idx === -1) {
      lastCol += 1;
      sheet.getRange(1, lastCol).setValue(label).setFontWeight("bold");
      headers.push(label);
      idx = headers.length - 1;
    }
    result[key] = idx + 1; // 1-indexed column
  });

  return result;
}

/**
 * Generates sequential IDs like TB-2026-0001 using ScriptProperties.
 */
function nextCandidateId_() {
  const props = PropertiesService.getScriptProperties();
  const current = parseInt(props.getProperty("NEXT_CANDIDATE_NUM") || "1", 10);
  props.setProperty("NEXT_CANDIDATE_NUM", String(current + 1));
  return CONFIG.ID_PREFIX + String(current).padStart(4, "0");
}

/**
 * Sends plain-language acknowledgement email (zero scores, clear placeholders).
 */
function sendAcknowledgementEmail_(toEmail, name, role, candidateId, isoTimestamp) {
  const subject = "Application Received — " + CONFIG.COMPANY_NAME + " [" + candidateId + "]";
  const body = [
    "Hello " + name + ",",
    "",
    "Thank you for applying to " + CONFIG.COMPANY_NAME + " for the " + role + " role.",
    "",
    "Here is your confirmation:",
    "- Candidate ID: " + candidateId,
    "- Received at (UTC): " + isoTimestamp,
    "- Current step: 1 - Apply (Complete)",
    "",
    "What happens next:",
    "Our team will move your application to Step 2: Structured resume screening (target: " + CONFIG.TIMELINE_NOTE + ").",
    "We review must-have skills only, and humans make every hiring decision.",
    "",
    "Our 6-step process:",
    "1 Apply -> 2 Structured resume screening -> 3 Skills assessment -> 4 Structured interview (2 interviewers, scoring guide) -> 5 Decision meeting -> 6 Offer and feedback.",
    "",
    "Questions?",
    "- Ask HR Assistant: " + CONFIG.ASK_HR_URL,
    "- Human HR Contact: " + CONFIG.HR_CONTACT_NAME + " (" + CONFIG.HR_CONTACT_EMAIL + ")",
    "",
    "Privacy note: This is a prototype using dummy data only. Retention period: " + CONFIG.RETENTION_NOTE + ".",
    "",
    "Kind regards,",
    CONFIG.COMPANY_NAME + " Hiring Team (HireSmart Prototype)"
  ].join("\n");

  MailApp.sendEmail({
    to: toEmail,
    subject: subject,
    body: body,
    name: CONFIG.COMPANY_NAME + " Hiring (Prototype)"
  });
}

function findValueByHeader_(headers, rowValues, keywords) {
  for (let i = 0; i < headers.length; i++) {
    const h = String(headers[i] || "").toLowerCase();
    for (let k = 0; k < keywords.length; k++) {
      if (h.indexOf(keywords[k]) !== -1) {
        return String(rowValues[i] || "");
      }
    }
  }
  return "";
}

function isValidEmail_(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Safe manual test function (run inside Apps Script editor to verify setup).
 * Temporarily creates NO fake row — just previews the next ID & logs config.
 */
function testPreviewConfig() {
  const props = PropertiesService.getScriptProperties();
  const nextNum = parseInt(props.getProperty("NEXT_CANDIDATE_NUM") || "1", 10);
  Logger.log("Next Candidate ID would be: " + CONFIG.ID_PREFIX + String(nextNum).padStart(4, "0"));
  Logger.log("Dry run mode: " + CONFIG.DRY_RUN);
  Logger.log("Sheet tab target: " + CONFIG.SHEET_NAME);
}

/**
 * Optional helper: Reset counter to 1 (useful after dummy practice runs).
 */
function resetCandidateCounter() {
  PropertiesService.getScriptProperties().setProperty("NEXT_CANDIDATE_NUM", "1");
  Logger.log("Candidate ID counter reset to 1.");
}
