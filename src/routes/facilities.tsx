import { createFileRoute } from "@tanstack/react-router";
import {
  PageIntro,
  FacilitiesSection,
  WellnessSection,
  CallToAction,
} from "@/components/khwaish-sections";
import { pageHead } from "@/lib/khwaish";
export const Route = createFileRoute("/facilities")({
  head: () =>
    pageHead(
      "Facilities",
      "Learn about our approach to a supportive rehabilitation environment. Genuine centre photographs will be shared when available.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        label={"Facilities"}
        title={"A Space for Your Next Chapter."}
        text={
          "Learn about our approach to a supportive rehabilitation environment. Genuine centre photographs will be shared when available."
        }
      />
      <FacilitiesSection />
      <WellnessSection />
      <CallToAction />
    </>
  );
}
