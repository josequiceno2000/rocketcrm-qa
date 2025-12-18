# Workflow Automation: CRM -> Lead Sheet Sync

**Trigger:** New Contact Created in RocketCRM (Webhook)
**Action:** Append Row to Google Sheets
**Logic:** - Filter: Only sync if "Email" is present.
- Error Handling: If the sync fails, a retry logic is implemented via Zapier's built-in task history.

**QA Validation Strategy:**
- I monitor the workflow by verifying the Google Sheet output against the CRM database during smoke tests.