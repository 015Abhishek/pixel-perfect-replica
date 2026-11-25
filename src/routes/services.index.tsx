import { createFileRoute } from "@tanstack/react-router";
import {
  PageIntro,
  ServicesSection,
  FAQSection,
  CallToAction,
} from "@/components/khwaish-sections";
import { pageHead } from "@/lib/khwaish";
export const Route = createFileRoute("/services/")({
  head: () =>
    pageHead(
      "Our Services",
      "De-addiction assessment, psychiatric support, counselling and general health assessment in Ahmedabad.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <PageIntro
        label={"Our Services"}
        title={"Comprehensive Care for a Healthier Tomorrow."}
        text={
          "De-addiction assessment, psychiatric support, counselling and general health assessment in Ahmedabad."
        }
      />
      <ServicesSection showHeader={false} />
      <FAQSection />
      <CallToAction />
    </>
  );
}
