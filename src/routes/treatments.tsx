import { createFileRoute } from "@tanstack/react-router";
import {
  PageIntro,
  TreatmentsSection,
  JourneySection,
  CallToAction,
} from "@/components/khwaish-sections";
import { pageHead } from "@/lib/khwaish";
export const Route = createFileRoute("/treatments")({
  head: () =>
    pageHead(
      "Treatments",
      "Explore tobacco and alcohol de-addiction support and addiction psychiatry for male patients at Khwaish Foundation.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        label={"Treatments"}
        title={"Support That Starts With Understanding."}
        text={
          "Explore tobacco and alcohol de-addiction support and addiction psychiatry for male patients at Khwaish Foundation."
        }
      />
      <TreatmentsSection />
      <JourneySection />
      <CallToAction />
    </>
  );
}
