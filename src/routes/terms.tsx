import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/khwaish";
export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead(
      "Terms & Conditions",
      "Information about terms & conditions at Khwaish Foundation Ahmedabad.",
    ),
  component: Page,
});
function Page() {
  return (
    <section className="section">
      <div className="site-container legal-copy">
        <div className="eyebrow">Khwaish Foundation</div>
        <h1 className="font-display text-4xl font-semibold">Terms & Conditions</h1>
        <h2>General information</h2>
        <p>
          This website provides general information about Khwaish Foundation – Nasha Mukti Kendra.
          It is not an online medical consultation or emergency service.
        </p>
        <h2>Eligibility and availability</h2>
        <p>
          Rehabilitation services are exclusively for male patients. Admission requirements, current
          program availability and visiting arrangements must be confirmed directly with the centre.
          Being open 24/7 does not mean every individual service is available at every time.
        </p>
        <h2>Treatment decisions</h2>
        <p>
          Programs are discussed according to individual needs and professional assessment. This
          website does not guarantee recovery outcomes or specify pricing. Please contact the centre
          for current details.
        </p>
        <h2>Enquiries</h2>
        <p>
          Submitting a callback request is an enquiry, not a confirmed admission or appointment. Do
          not submit false information or sensitive medical histories.
        </p>
      </div>
    </section>
  );
}
