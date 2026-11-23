import { createFileRoute } from "@tanstack/react-router";
import {
  PageIntro,
  ContactSection,
  MapPlaceholder,
  FAQSection,
} from "@/components/khwaish-sections";
import { pageHead } from "@/lib/khwaish";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact & Admission Enquiries",
      "Contact Khwaish Foundation in Ahmedabad for male-only rehabilitation enquiries. Call 24/7 or securely request a callback.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        label={"Contact & Admission Enquiries"}
        title={"We’re Here When You Need Us."}
        text={
          "Contact Khwaish Foundation in Ahmedabad for male-only rehabilitation enquiries. Call 24/7 or securely request a callback."
        }
      />
      <ContactSection />
      <MapPlaceholder />
      <FAQSection />
    </>
  );
}
