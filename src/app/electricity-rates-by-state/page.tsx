import type { Metadata } from "next";
import Link from "next/link";
import { DATA_METADATA, US_NATIONAL_AVERAGE, US_STATES_ENERGY } from "@/data/usStatesEnergy";

export const metadata: Metadata = {
  title: "Electricity Rates by State, Updated December 2026",
  description: "Average residential electricity price in every US state (cents per kWh), ranked highest to lowest, from EIA September 2026 data. Updated December 16, 2026.",
  alternates: { canonical: "/electricity-rates-by-state" },
};

export default function ElectricityRatesByStatePage() {
  const ranked = [...US_STATES_ENERGY].sort((a, b) => b.electricityCentsPerKwh - a.electricityCentsPerKwh);
  const avg = US_NATIONAL_AVERAGE.electricityCentsPerKwh;
  const highest = ranked[0];
  const lowest = ranked[ranked.length - 1];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Average Residential Electricity Rates by US State",
    description: "State average residential electricity prices in cents per kWh from EIA Electric Power Monthly Table 5.6.A, September 2026 (preliminary).",
    creator: { "@type": "Person", name: "Michel Ferraz" },
    dateModified: "2026-12-16",
    license: "https://homeenergycalcs.com/methodology",
  };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="text-3xl font-extrabold text-slate-900">Electricity Rates by State, Updated December 2026</h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600">
        The average US residential electricity price is <strong>{avg.toFixed(2)}¢ per kWh</strong>. Hawaii pays the
        most at {highest.electricityCentsPerKwh.toFixed(2)}¢/kWh — {(highest.electricityCentsPerKwh / lowest.electricityCentsPerKwh).toFixed(1)}×
        the lowest rate, {lowest.electricityCentsPerKwh.toFixed(2)}¢/kWh in {lowest.name}. Below is every state
        (plus DC), ranked highest to lowest.
      </p>
      <p className="mt-2 text-sm text-slate-500">
        Source: {DATA_METADATA.sourceLabel}. Compiled December 16, 2026 by Michel Ferraz, HomeEnergyCalcs.
        Free to cite with a link to this page. See <Link href="/methodology" className="font-semibold text-emerald-700 underline">methodology</Link>.
      </p>
      <h2 className="mt-8 text-xl font-bold text-slate-900">Key findings</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-600">
        <li>Only Hawaii ({highest.electricityCentsPerKwh.toFixed(2)}¢) sits far above the pack; the next tier — Maine, Massachusetts, California, Rhode Island — clusters around 30–31¢/kWh.</li>
        <li>The cheapest power is in the interior West and South: Nevada, Tennessee, Louisiana, Utah and Kentucky all sit under 13.6¢/kWh.</li>
        <li>At 1,000 kWh/month, the gap between Hawaii and Nevada is roughly ${(highest.electricityCentsPerKwh * 10 - lowest.electricityCentsPerKwh * 10).toFixed(0)} a month before taxes and fees.</li>
        <li>Rates are state averages across all residential customers; your utility, plan (TOU/flat) and season can move your actual price materially.</li>
      </ul>
      <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b border-slate-200 bg-slate-50">
            <th className="px-4 py-3">Rank</th><th className="px-4 py-3">State</th>
            <th className="px-4 py-3">¢/kWh</th><th className="px-4 py-3">vs US avg</th><th className="px-4 py-3">Calculators</th>
          </tr></thead>
          <tbody>
            {ranked.map((st, i) => (
              <tr key={st.slug} className="border-b border-slate-100">
                <td className="px-4 py-2">{i + 1}</td>
                <td className="px-4 py-2 font-medium">{st.name} ({st.abbr})</td>
                <td className="px-4 py-2">{st.electricityCentsPerKwh.toFixed(2)}</td>
                <td className="px-4 py-2">{st.electricityCentsPerKwh >= avg ? "+" : ""}{(((st.electricityCentsPerKwh - avg) / avg) * 100).toFixed(0)}%</td>
                <td className="px-4 py-2"><Link href={`/ev-charging-cost/${st.slug}`} className="text-emerald-700 underline">EV</Link>{" · "}<Link href={`/solar-payback/${st.slug}`} className="text-emerald-700 underline">Solar</Link>{" · "}<Link href={`/heat-pump-vs-gas/${st.slug}`} className="text-emerald-700 underline">Heat pump</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 className="mt-8 text-xl font-bold text-slate-900">How to cite this data</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        “Average residential electricity rates by state, EIA September 2026 (preliminary), compiled by
        HomeEnergyCalcs, updated December 16, 2026: https://homeenergycalcs.com/electricity-rates-by-state”
      </p>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Want the cost impact? Try the <Link href="/ev-charging-cost" className="font-semibold text-emerald-700 underline">EV charging cost</Link>,{" "}
        <Link href="/solar-payback" className="font-semibold text-emerald-700 underline">solar payback</Link> and{" "}
        <Link href="/heat-pump-vs-gas" className="font-semibold text-emerald-700 underline">heat pump vs gas</Link> calculators.
      </p>
    </div>
  );
}
