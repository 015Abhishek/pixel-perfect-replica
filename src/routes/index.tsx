import { createFileRoute } from "@tanstack/react-router";
import {
  Hero,
  TrustStrip,
  AboutSection,
  ServicesSection,
  TreatmentsSection,
  WhySection,
  JourneySection,
  FacilitiesSection,
  WellnessSection,
  ReviewsSection,
  FAQSection,
  CallToAction,
} from "@/components/khwaish-sections";
import { pageHead, business } from "@/lib/khwaish";
export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "Nasha Mukti Kendra & Rehabilitation Centre",
      "Khwaish Foundation offers compassionate male-only de-addiction assessment, counselling and rehabilitation support in Ahmedabad. Open 24/7.",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: business.name,
          telephone: business.phone,
          email: business.email,
          foundingDate: "2022",
          address: {
            "@type": "PostalAddress",
            streetAddress: business.address,
            addressLocality: "Ahmedabad",
            addressRegion: "Gujarat",
            postalCode: "382330",
            addressCountry: "IN",
          },
          openingHours: "Mo-Su 00:00-23:59",
          sameAs: [
            "https://www.instagram.com/khwaish_foundation_ahmedabad",
            "https://www.youtube.com/@khwaishfoundation",
          ],
        }),
      },
    ],
  }),
  component: Index,
});
function Index() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <AboutSection />
      <ServicesSection />
      <TreatmentsSection />
      <WhySection />
      <JourneySection />
      <FacilitiesSection />
      <WellnessSection />
      <ReviewsSection />
      <FAQSection />
      <CallToAction />
    </>
  );
}
