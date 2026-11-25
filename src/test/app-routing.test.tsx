import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  it("matches a page for / instead of falling back to not found", () => {
    const matches = router.matchRoutes("/");
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the /services index route", () => {
    const matches = router.matchRoutes("/services");
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches individual service slug routes", () => {
    const slugs = [
      "de-addiction-assessment",
      "general-psychiatry",
      "drug-abuse-counselling",
      "behavioral-counselling",
      "blood-pressure-checkup",
    ];

    slugs.forEach((slug) => {
      const matches = router.matchRoutes(`/services/${slug}`);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    });
  });

  it("matches /facilities, /treatments and /blogs routes", () => {
    expect(router.matchRoutes("/facilities").at(-1)?.routeId).not.toBe(rootRouteId);
    expect(router.matchRoutes("/treatments").at(-1)?.routeId).not.toBe(rootRouteId);
    expect(router.matchRoutes("/blogs").at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

