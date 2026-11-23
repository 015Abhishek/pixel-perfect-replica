import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/khwaish";
export const Route = createFileRoute("/medical-disclaimer")({
  head: () =>
    pageHead(
      "Medical Disclaimer",
      "Information about medical disclaimer at Khwaish Foundation Ahmedabad.",
    ),
  component: Page,
});
function Page() {
  return (
    <section className="section">
      <div className="site-container legal-copy">
        <div className="eyebrow">Khwaish Foundation</div>
        <h1 className="font-display text-4xl font-semibold">Medical Disclaimer</h1>
        <h2>Professional medical advice</h2>
        <p>
          Information on this website is provided for general informational purposes and is not a
          substitute for professional medical advice, diagnosis or treatment. Individual treatment
          decisions should be made in consultation with qualified healthcare professionals.
        </p>
        <h2>Individual recovery</h2>
        <p>
          Recovery experiences and outcomes vary. Counselling, group sessions, yoga and wellness
          activities are supportive approaches, subject to current availability, and do not replace
          qualified medical care.
        </p>
        <h2>Urgent medical needs</h2>
        <p>
          If someone is experiencing an immediate medical emergency, contact local emergency
          services or go to the nearest emergency department. Do not rely on a website enquiry for
          emergency help.
        </p>
      </div>
    </section>
  );
}
