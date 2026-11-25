import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import {
  sendBrevoEmail,
  sendGoogleSheetEntry,
  dispatchNotifications,
} from "@/lib/notifications.server";

describe("Notification Services (Brevo API & Google Sheets)", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.resetModules();
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  const samplePayload = {
    id: "req_12345",
    fullName: "Rajesh Sharma",
    phone: "9825634567",
    email: "rajesh.sharma+care@example.com",
    support: "Alcohol De-Addiction",
    message: "Need urgent consultation for family member.",
  };

  it("safely skips Brevo email when BREVO_API_KEY is not set", async () => {
    delete process.env["BREVO_API_KEY"];
    const result = await sendBrevoEmail(samplePayload);
    expect(result.attempted).toBe(false);
    expect(result.success).toBe(false);
    expect(result.error).toContain("BREVO_API_KEY");
  });

  it("safely skips Brevo email when NOTIFICATION_EMAIL_TO is not set in .env", async () => {
    process.env["BREVO_API_KEY"] = "test-key";
    delete process.env["NOTIFICATION_EMAIL_TO"];
    const result = await sendBrevoEmail(samplePayload);
    expect(result.attempted).toBe(false);
    expect(result.success).toBe(false);
    expect(result.error).toContain("NOTIFICATION_EMAIL_TO");
  });

  it("safely skips Brevo email when BREVO_SENDER_EMAIL is not set in .env", async () => {
    process.env["BREVO_API_KEY"] = "test-key";
    process.env["NOTIFICATION_EMAIL_TO"] = "test@example.com";
    delete process.env["BREVO_SENDER_EMAIL"];
    const result = await sendBrevoEmail(samplePayload);
    expect(result.attempted).toBe(false);
    expect(result.success).toBe(false);
    expect(result.error).toContain("BREVO_SENDER_EMAIL");
  });

  it("safely skips Google Sheet webhook when GOOGLE_SCRIPT_WEBHOOK_URL is not set", async () => {
    delete process.env["GOOGLE_SCRIPT_WEBHOOK_URL"];
    const result = await sendGoogleSheetEntry(samplePayload);
    expect(result.attempted).toBe(false);
    expect(result.success).toBe(false);
    expect(result.error).toContain("GOOGLE_SCRIPT_WEBHOOK_URL");
  });

  it("dispatches both handlers and returns settled results without throwing", async () => {
    delete process.env["BREVO_API_KEY"];
    delete process.env["GOOGLE_SCRIPT_WEBHOOK_URL"];

    const result = await dispatchNotifications(samplePayload);
    expect(result.brevo.attempted).toBe(false);
    expect(result.googleSheet.attempted).toBe(false);
  });

  it("sends payload to Brevo API when key is configured", async () => {
    process.env["BREVO_API_KEY"] = "test-brevo-key";
    process.env["NOTIFICATION_EMAIL_TO"] = "test@example.com";
    process.env["BREVO_SENDER_EMAIL"] = "sender@example.com";

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ messageId: "<123@brevo>" }),
    });
    vi.stubGlobal("fetch", mockFetch);

    const result = await sendBrevoEmail(samplePayload);
    expect(result.attempted).toBe(true);
    expect(result.success).toBe(true);
    expect(mockFetch).toHaveBeenCalledTimes(1);

    const call = mockFetch.mock.calls[0] as [string, RequestInit & { headers: Record<string, string> }];
    expect(call[0]).toBe("https://api.brevo.com/v3/smtp/email");
    expect(call[1].headers["api-key"]).toBe("test-brevo-key");

    const body = JSON.parse(String(call[1].body));
    expect(body.to[0].email).toBe("test@example.com");
    expect(body.subject).toContain("Rajesh Sharma");
    expect(body.htmlContent).toContain("9825634567");
    expect(body.htmlContent).toContain("Alcohol De-Addiction");
  });

  it("sends payload to Google Apps Script webhook when URL is configured", async () => {
    process.env["GOOGLE_SCRIPT_WEBHOOK_URL"] = "https://script.google.com/macros/s/test/exec";

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      text: async () => JSON.stringify({ status: "success" }),
    });
    vi.stubGlobal("fetch", mockFetch);

    const result = await sendGoogleSheetEntry(samplePayload);
    expect(result.attempted).toBe(true);
    expect(result.success).toBe(true);
    expect(mockFetch).toHaveBeenCalledTimes(1);

    const call = mockFetch.mock.calls[0] as [string, RequestInit];
    expect(call[0]).toBe("https://script.google.com/macros/s/test/exec");

    const body = JSON.parse(String(call[1].body));
    expect(body.fullName).toBe("Rajesh Sharma");
    expect(body.phone).toBe("9825634567");
    expect(body.support).toBe("Alcohol De-Addiction");
  });
});
