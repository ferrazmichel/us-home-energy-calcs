import type { MetadataRoute } from "next";
import { US_STATES_ENERGY } from "@/data/usStatesEnergy";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const dynamic = "force-static";

// Fixed lastModified dates: update a date only when that page/group really
// changes. Do not stamp the whole sitemap with the build/deploy date.
// State calculator pages reflect the EIA 2026-09 data, updated 2026-12-16.
const STATE_PAGES_LAST_MODIFIED = new Date("2026-12-16T00:00:00Z");
const HUB_PAGES_LAST_MODIFIED = new Date("2026-12-16T00:00:00Z");
const HOME_LAST_MODIFIED = new Date("2026-12-16T00:00:00Z");
const ABOUT_LAST_MODIFIED = new Date("2026-12-16T00:00:00Z");
const METHODOLOGY_LAST_MODIFIED = new Date("2026-12-16T00:00:00Z");
const LEGAL_PAGES_LAST_MODIFIED = new Date("2026-11-23T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_CONFIG.url}/`,
      lastModified: HOME_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_CONFIG.url}/ev-charging-cost`,
      lastModified: HUB_PAGES_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_CONFIG.url}/heat-pump-vs-gas`,
      lastModified: HUB_PAGES_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_CONFIG.url}/solar-payback`,
      lastModified: HUB_PAGES_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_CONFIG.url}/electricity-rates-by-state`,
      lastModified: new Date("2026-12-16T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/methodology`,
      lastModified: METHODOLOGY_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_CONFIG.url}/about`,
      lastModified: ABOUT_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_CONFIG.url}/privacy-policy`,
      lastModified: LEGAL_PAGES_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_CONFIG.url}/disclaimer`,
      lastModified: LEGAL_PAGES_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const stateRoutes: MetadataRoute.Sitemap = US_STATES_ENERGY.map((st) => ({
    url: `${SITE_CONFIG.url}/ev-charging-cost/${st.slug}`,
    lastModified: STATE_PAGES_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const heatPumpStateRoutes: MetadataRoute.Sitemap = US_STATES_ENERGY.map((st) => ({
    url: `${SITE_CONFIG.url}/heat-pump-vs-gas/${st.slug}`,
    lastModified: STATE_PAGES_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const solarStateRoutes: MetadataRoute.Sitemap = US_STATES_ENERGY.map((st) => ({
    url: `${SITE_CONFIG.url}/solar-payback/${st.slug}`,
    lastModified: STATE_PAGES_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...stateRoutes, ...heatPumpStateRoutes, ...solarStateRoutes];
}
