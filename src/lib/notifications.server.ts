export type CallbackNotificationPayload = {
  id?: string;
  fullName: string;
  phone: string;
  email: string;
  support: string;
  message?: string;
  createdAt?: string;
};

export type NotificationResult = {
  brevo: { attempted: boolean; success: boolean; error?: string };
  googleSheet: { attempted: boolean; success: boolean; error?: string };
};

/**
 * Send an email notification via Brevo (Sendinblue) REST API v3.
 * Docs: https://developers.brevo.com/reference/sendtransacemail
 */
export async function sendBrevoEmail(payload: CallbackNotificationPayload) {
  const apiKey = process.env["BREVO_API_KEY"];
  if (!apiKey) {
    return { attempted: false, success: false, error: "BREVO_API_KEY not configured in .env" };
  }

  const recipientEmail = process.env["NOTIFICATION_EMAIL_TO"];
  if (!recipientEmail) {
    return { attempted: false, success: false, error: "NOTIFICATION_EMAIL_TO not configured in .env" };
  }

  const senderEmail = process.env["BREVO_SENDER_EMAIL"];
  if (!senderEmail) {
    return { attempted: false, success: false, error: "BREVO_SENDER_EMAIL not configured in .env" };
  }

  const recipientName = process.env["NOTIFICATION_EMAIL_NAME"] || "Intake Team";
  const senderName = process.env["BREVO_SENDER_NAME"] || "Website Intake";

  const submissionDate = payload.createdAt || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1e293b; margin: 0; padding: 24px; background-color: #f8fafc; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05); }
    .header { background: #1e3a8a; padding: 24px; color: #ffffff; }
    .header h2 { margin: 0 0 6px 0; font-size: 20px; font-weight: 700; }
    .header p { margin: 0; font-size: 13px; opacity: 0.9; }
    .content { padding: 28px 24px; }
    .badge { display: inline-block; background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; margin-bottom: 16px; }
    .field-group { margin-bottom: 16px; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px; }
    .field-group:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
    .field-label { font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; color: #64748b; font-weight: 600; margin-bottom: 4px; }
    .field-value { font-size: 16px; color: #0f172a; font-weight: 500; }
    .field-value.phone { font-size: 18px; font-weight: 700; color: #1d4ed8; }
    .message-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px; font-size: 14px; color: #334155; margin-top: 6px; white-space: pre-wrap; }
    .footer { background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 16px 24px; font-size: 12px; color: #94a3b8; text-align: center; }
    .call-btn { display: inline-block; background: #1d4ed8; color: #ffffff !important; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px; margin-top: 18px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>Khwaish Foundation - Callback Intake</h2>
      <p>New residential care enquiry received through website intake</p>
    </div>
    <div class="content">
      <span class="badge">Urgent Callback Required</span>

      <div class="field-group">
        <div class="field-label">Patient / Contact Person Name</div>
        <div class="field-value">${escapeHtml(payload.fullName)}</div>
      </div>

      <div class="field-group">
        <div class="field-label">Contact Number</div>
        <div class="field-value phone">
          <a href="tel:${escapeHtml(payload.phone)}" style="color: #1d4ed8; text-decoration: none;">+91 ${escapeHtml(payload.phone)}</a>
        </div>
      </div>

      <div class="field-group">
        <div class="field-label">Support Category Requested</div>
        <div class="field-value">${escapeHtml(payload.support)}</div>
      </div>

      <div class="field-group">
        <div class="field-label">Email Address</div>
        <div class="field-value">
          <a href="mailto:${escapeHtml(payload.email)}" style="color: #1d4ed8; text-decoration: none;">${escapeHtml(payload.email)}</a>
        </div>
      </div>

      ${
        payload.message
          ? `
      <div class="field-group">
        <div class="field-label">Additional Message / Context</div>
        <div class="message-box">${escapeHtml(payload.message)}</div>
      </div>
      `
          : ""
      }

      <div class="field-group">
        <div class="field-label">Submission Timestamp</div>
        <div class="field-value" style="font-size: 13px; color: #64748b;">${escapeHtml(submissionDate)}</div>
      </div>

      <div style="text-align: center; margin-top: 10px;">
        <a href="tel:${escapeHtml(payload.phone)}" class="call-btn">📞 Call Patient Now</a>
      </div>
    </div>
    <div class="footer">
      This notification was automatically sent by the Khwaish Foundation Callback Intake System.
    </div>
  </div>
</body>
</html>
  `;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        accept: "application/json",
        "api-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: senderName,
          email: senderEmail,
        },
        to: [
          {
            email: recipientEmail,
            name: recipientName,
          },
        ],
        replyTo: {
          email: payload.email,
          name: payload.fullName,
        },
        subject: `New Callback Request: ${payload.fullName} (${payload.support})`,
        htmlContent,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      const errorText = await res.text();
      console.error("[Brevo Email] Error dispatching email:", res.status, errorText);
      return { attempted: true, success: false, error: `Brevo HTTP ${res.status}: ${errorText}` };
    }

    const data = await res.json().catch(() => ({}));
    return { attempted: true, success: true, data };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[Brevo Email] Exception dispatching email:", message);
    return { attempted: true, success: false, error: message };
  }
}

/**
 * Send an entry to Google Sheets via Google Apps Script Web App.
 */
export async function sendGoogleSheetEntry(payload: CallbackNotificationPayload) {
  const scriptUrl = process.env["GOOGLE_SCRIPT_WEBHOOK_URL"];
  if (!scriptUrl) {
    return { attempted: false, success: false, error: "GOOGLE_SCRIPT_WEBHOOK_URL not configured" };
  }

  const submissionDate = payload.createdAt || new Date().toISOString();

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    // Google Apps Script expects standard POST and redirects with 302
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "content-type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        id: payload.id || "",
        timestamp: submissionDate,
        fullName: payload.fullName,
        phone: payload.phone,
        email: payload.email,
        support: payload.support,
        message: payload.message || "",
      }),
      redirect: "follow",
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok && res.status !== 302) {
      const errorText = await res.text();
      console.error("[Google Sheet] Error posting to Apps Script:", res.status, errorText);
      return { attempted: true, success: false, error: `Apps Script HTTP ${res.status}: ${errorText}` };
    }

    return { attempted: true, success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[Google Sheet] Exception posting to Apps Script:", message);
    return { attempted: true, success: false, error: message };
  }
}

/**
 * Non-blocking dispatcher for all integrations.
 * Per AGENTS.md:
 * "Submit success means a confirmed stored request, not email delivery"
 * Notification errors are recorded and never cause request submission failure.
 */
export async function dispatchNotifications(payload: CallbackNotificationPayload): Promise<NotificationResult> {
  const [brevoResult, sheetResult] = await Promise.allSettled([
    sendBrevoEmail(payload),
    sendGoogleSheetEntry(payload),
  ]);

  return {
    brevo:
      brevoResult.status === "fulfilled"
        ? brevoResult.value
        : { attempted: true, success: false, error: String(brevoResult.reason) },
    googleSheet:
      sheetResult.status === "fulfilled"
        ? sheetResult.value
        : { attempted: true, success: false, error: String(sheetResult.reason) },
  };
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
