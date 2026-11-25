import { createFileRoute } from "@tanstack/react-router";
import {
  PageIntro,
  TreatmentsSection,
  TreatmentProgramsGridSection,
  TreatmentProcessSection,
  TherapyModalitiesSection,
  MaleOnlyAdvantageSection,
  TreatmentFAQSection,
  CallToAction,
} from "@/components/khwaish-sections";
import { pageHead } from "@/lib/khwaish";

export const Route = createFileRoute("/treatments")({
  head: () =>
    pageHead(
      "Treatments & Clinical Care",
      "Explore comprehensive de-addiction and rehabilitation treatments at Khwaish Foundation Ahmedabad. Medically supervised detox, addiction psychiatry, alcohol and drug recovery.",
    ),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro
        label={"Treatments & Clinical Programs"}
        title={"Support That Starts With Understanding."}
        text={
          "A compassionate, medically guided rehabilitation approach recognizing the individual behind every journey. Safe, structured care designed exclusively for male patients in Ahmedabad."
        }
      />
      <TreatmentsSection />
      <TreatmentProgramsGridSection />
      <TreatmentProcessSection />
      <TherapyModalitiesSection />
      <MaleOnlyAdvantageSection />
      <TreatmentFAQSection />
      <CallToAction />
    </>
  );
}
