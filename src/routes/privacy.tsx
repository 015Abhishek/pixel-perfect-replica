import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/khwaish";
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead("Privacy Policy", "Information about privacy policy at Khwaish Foundation Ahmedabad."),
  component: Page,
});
function Page() {
  return (
    <section className="section">
      <div className="site-container legal-copy">
        <div className="eyebrow">Khwaish Foundation</div>
        <h1 className="font-display text-4xl font-semibold">Privacy Policy</h1>
        <h2>Your enquiry information</h2>
        <p>
          When you submit a callback request, we securely store your name, phone number, preferred
          language, support category, message and consent. These details are used to respond to your
          enquiry about Khwaish Foundation services.
        </p>
        <h2>Sensitive information</h2>
        <p>
          Please do not include detailed medical history or other sensitive health information in
          this general enquiry form. Discuss individual health needs directly with qualified care
          professionals.
        </p>
        <h2>Access and your questions</h2>
        <p>
          Enquiry records are not publicly accessible. For questions about your information or to
          request correction or deletion, contact khwaishfoundation09@gmail.com or call +91 98256
          34567.
        </p>
        <h2>Contact services</h2>
        <p>
          If you choose WhatsApp, Instagram, YouTube or email, the chosen service handles
          information according to its own privacy terms.
        </p>
      </div>
    </section>
  );
}
