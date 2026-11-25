import { createFileRoute } from "@tanstack/react-router";
import {
  PageIntro,
  AboutSection,
  DoctorSection,
  CareStandardsSection,
  WhySection,
  WellnessSection,
  CallToAction,
} from "@/components/khwaish-sections";
import { pageHead } from "@/lib/khwaish";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Us",
      "Get to know Khwaish Foundation, a male-only rehabilitation centre in Ahmedabad, established in 2022.",
    ),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro
        label={"About Us"}
        title={"More Than Treatment. A New Direction Towards Life."}
        text={
          "Get to know Khwaish Foundation, a male-only rehabilitation centre in Ahmedabad, established in 2022."
        }
      />
      <AboutSection full />
      <DoctorSection />
      <CareStandardsSection />
      <WhySection />
      <WellnessSection />
      <CallToAction />
    </>
  );
}
