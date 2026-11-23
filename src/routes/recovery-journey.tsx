import { createFileRoute } from "@tanstack/react-router";
import {
  PageIntro,
  JourneySection,
  WellnessSection,
  FAQSection,
  CallToAction,
} from "@/components/khwaish-sections";
import { pageHead } from "@/lib/khwaish";
export const Route = createFileRoute("/recovery-journey")({
  head: () =>
    pageHead(
      "Recovery Journey",
      "Discover our individual-focused recovery process, from your first enquiry to assessment, guidance and ongoing support.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        label={"Recovery Journey"}
        title={"A New Beginning, One Step at a Time."}
        text={
          "Discover our individual-focused recovery process, from your first enquiry to assessment, guidance and ongoing support."
        }
      />
      <JourneySection />
      <WellnessSection />
      <FAQSection />
      <CallToAction />
    </>
  );
}
