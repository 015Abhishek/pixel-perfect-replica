import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "./khwaish";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    // Public intake: schema/honeypot validation above and atomic database rate limiting.
    // No visitor can read requests; privileged access is limited to this insert.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("callback_requests")
      .insert({
        full_name: data.fullName,
        phone: data.phone,
        language: data.language,
        support: data.support,
        message: data.message,
        consent: data.consent,
      })
      .select("id")
      .single();
    if (error) {
      return {
        ok: false,
        message: error.message.includes("five minutes")
          ? "Please wait five minutes before submitting another request."
          : "Your request could not be saved. Please try again or call our team.",
      };
    }
    return {
      ok: true,
      id: row.id,
      message:
        "Your callback request has been securely saved. You can also call our team at any time.",
    };
  });
