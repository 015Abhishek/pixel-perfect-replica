import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "./khwaish";

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    // Generate an ID for tracking this submission
    const enquiryId = `enq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    // Asynchronously dispatch Brevo email and Google Sheet logging in background.
    const { dispatchNotifications } = await import("./notifications.server");
    dispatchNotifications({
      id: enquiryId,
      fullName: data.fullName,
      phone: data.phone,
      email: data.email,
      support: data.support,
      message: data.message,
    }).catch((err) => {
      console.error("[Notifications] Dispatch error:", err);
    });

    return {
      ok: true,
      id: enquiryId,
      message:
        "Thank you for reaching out to Khwaish Foundation. Your callback request has been received, and our clinical team will contact you shortly.",
    };
  });
