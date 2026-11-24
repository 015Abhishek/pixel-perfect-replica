import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        const paths = [
          "",
          "/about",
          "/services",
          "/services/de-addiction-assessment",
          "/services/general-psychiatry",
          "/services/drug-abuse-counselling",
          "/services/behavioral-counselling",
          "/services/blood-pressure-checkup",
          "/treatments",
          "/facilities",
          "/recovery-journey",
          "/contact",
          "/privacy",
          "/terms",
          "/medical-disclaimer",
        ];
        const escape = (v: string) =>
          v
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${escape(origin + path)}</loc></url>`).join("")}</urlset>`,
          { headers: { "Content-Type": "application/xml; charset=utf-8" } },
        );
      },
    },
  },
});
