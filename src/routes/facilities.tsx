import { createFileRoute } from "@tanstack/react-router";
import {
  PageIntro,
  FacilitiesSection,
  FacilityAmenitiesSection,
  CareStandardsSection,
  WellnessSection,
  CallToAction,
} from "@/components/khwaish-sections";
import { pageHead } from "@/lib/khwaish";

export const Route = createFileRoute("/facilities")({
  head: () =>
    pageHead(
      "Facilities & Amenities",
      "Khwaish Foundation - Nasha Mukti Kendra offers wheelchair accessibility, free parking, nursing room, onsite services, and a peaceful recovery environment in Gujarat.",
    ),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro
        label={"Facilities & Amenities"}
        title={"A Peaceful Environment Designed for Transformation."}
        text={
          "A renowned rehabilitation and de-addiction center in Gujarat, India. Offering a peaceful natural atmosphere, comprehensive mental and physical care, and barrier-free accessible facilities."
        }
      />
      <FacilitiesSection />
      <FacilityAmenitiesSection />
      <CareStandardsSection />
      <WellnessSection />
      <CallToAction />
    </>
  );
}
