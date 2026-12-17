import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datadog vs. New Relic (2026 Observability TCO: Host vs. GB Ingest)",
  description:
    "Audit-ready 2026 TCO comparison modeling Datadog per-host and per-metric pricing against New Relic per-GB data ingest and user seat tiers.",
};

const pricingRows = [
  {
    tier: "Datadog Infrastructure (Pro / Enterprise)",
    rate: "$15 – $23/host/mo (annual)",
    note: "Base host fee only",
    cadence: "Annual commitment (higher on-demand)",
    meter: "Includes basic metrics; excludes APM, Logs, RUM, and custom metrics overages",
  },
  {
    tier: "Datadog APM + Distributed Tracing",
    rate: "$31 – $40/host/mo (annual)",
    note: "Stacked add-on per host",
    cadence: "Annual commitment",
    meter: "150GB indexed spans included per host; extra ingested/indexed spans billed separately",
  },
  {
    tier: "Datadog Log Management",
    rate: "$0.10/GB ingested + $1.70/M events (15-day)",
    note: "Usage-based billing",
    cadence: "Monthly metered",
    meter: "Ingestion and indexing billed separately; 30-day retention raises indexing rate",
  },
  {
    tier: "New Relic Data Ingest",
    rate: "100 GB/mo free, then $0.30/GB",
    note: "Published list rate",
    cadence: "Monthly usage-based",
    meter: "Unified ingest for logs, metrics, events, and traces (Data Plus raises rate to $0.50/GB)",
  },
  {
    tier: "New Relic Full Platform User",
    rate: "$99 – $349+/user/mo (depending on edition)",
    note: "Seat-based access",
    cadence: "Annual / monthly",
    meter: "Core & Basic user seats are cheaper/free; Full Platform seats unlock APM & debugging",
  },
];

const tcoRows = [
  {
    scenario: "Small (15 hosts, 5 Full users, 300 GB/mo)",
    datadog: "$10,500 – $14,000/yr (Infra + APM + Logs)",
    newRelic: "$6,660 – $21,660/yr (200 GB billable + 5 Full seats)",
  },
  {
    scenario: "Mid (50 hosts, 15 Full users, 1 TB/mo)",
    datadog: "$34,000 – $48,000/yr (before custom metrics)",
    newRelic: "$21,060 – $66,060/yr (900 GB billable + 15 Full seats)",
  },
  {
    scenario: "Scale (200 hosts, 40 Full users, 5 TB/mo)",
    datadog: "$135,000 – $190,000+/yr (high host density)",
    newRelic: "$65,160 – $185,160/yr (4.9 TB billable + 40 Full seats)",
  },
];

export default function DatadogVsNewRelicPage() {
  return (
    <article className="mx-auto max-w-5xl space-y-10 px-4 py-10 text-slate-300 sm:px-6">
      {/* Header */}
      <header className="space-y-4 border-b border-slate-800 pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
          2026 Cloud &amp; DevTools TCO Guide • SOP v2.4
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          Datadog vs. New Relic (2026 Observability TCO: Host vs. GB Ingest)
        </h1>
        <p className="text-base leading-relaxed text-slate-400">
          A first-principles TCO breakdown comparing Datadog’s stacked per-host
          SKUs against New Relic’s unified per-GB data ingest and Full Platform
          user seat model.
        </p>
      </header>

      {/* Executive TL;DR */}
      <section className="space-y-4 rounded-xl border border-indigo-800/60 bg-indigo-950/35 p-6">
        <h2 className="text-xl font-semibold text-slate-100">
          Executive TL;DR: Where does the bill actually explode?
        </h2>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Your architecture dictates the winner. <strong className="font-semibold text-slate-100">Datadog</strong>{" "}
          penalizes high host/container counts with stacked per-host fees and
          custom metric overages. <strong className="font-semibold text-slate-100">New Relic</strong>{" "}
          penalizes large engineering teams that need dozens of Full Platform
          seats and unthrottled telemetry ingestion.
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300 sm:text-base">
          <li>
            <strong className="font-semibold text-slate-100">
              Choose Datadog if:
            </strong>{" "}
            You run lean infrastructure with high developer headcount and want
            deep turnkey integrations without paying $349+/mo for every engineer
            seat.
          </li>
          <li>
            <strong className="font-semibold text-slate-100">
              Choose New Relic if:
            </strong>{" "}
            You have high host/Kubernetes node density, moderate telemetry
            volume, and can keep Full Platform seats strictly limited to core
            SRE/platform engineers.
          </li>
        </ul>
      </section>

      {/* Pricing Matrix */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-100">
          What do you actually pay for in 2026?
        </h2>
        <div className="overflow-x-auto rounded-lg border border-slate-700">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-900/90 text-slate-100">
                <th className="px-4 py-3 font-semibold">Platform / SKU</th>
                <th className="px-4 py-3 font-semibold">Published List Rate</th>
                <th className="px-4 py-3 font-semibold">Billing Cadence</th>
                <th className="px-4 py-3 font-semibold">
                  Metering &amp; Overage Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-950/60">
              {pricingRows.map((row) => (
                <tr key={row.tier} className="hover:bg-slate-900/40">
                  <td className="px-4 py-3 font-medium text-slate-100">
                    {row.tier}
                  </td>
                  <td className="px-4 py-3 text-slate-200">
                    <div>{row.rate}</div>
                    <div className="mt-0.5 text-xs text-slate-400">
                      {row.note}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{row.cadence}</td>
                  <td className="px-4 py-3 text-slate-300">{row.meter}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs leading-relaxed text-slate-400">
          Note: Ranges reflect published list rates and common tier bands prior
          to negotiated enterprise commits. Verify exact custom metric and Data
          Plus retention pricing on your vendor order form.
        </p>
      </section>

      {/* TCO Scenarios */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-100">
          Illustrative Annual TCO Scenarios
        </h2>
        <div className="overflow-x-auto rounded-lg border border-slate-700">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-900/90 text-slate-100">
                <th className="px-4 py-3 font-semibold">Workload Profile</th>
                <th className="px-4 py-3 font-semibold">Datadog Estimate</th>
                <th className="px-4 py-3 font-semibold">New Relic Estimate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-950/60">
              {tcoRows.map((row) => (
                <tr key={row.scenario} className="hover:bg-slate-900/40">
                  <td className="px-4 py-3 font-medium text-slate-100">
                    {row.scenario}
                  </td>
                  <td className="px-4 py-3 text-slate-200">{row.datadog}</td>
                  <td className="px-4 py-3 text-slate-200">{row.newRelic}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Skip-If Rules */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-slate-700 bg-slate-900/50 p-5">
          <h3 className="text-lg font-semibold text-slate-100">
            Skip Datadog if...
          </h3>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300">
            <li>
              Your teams emit high-cardinality custom metrics without strict
              governance or drop rules.
            </li>
            <li>
              You scale horizontally across hundreds of small spot instances or
              ephemeral Kubernetes nodes.
            </li>
          </ul>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-700 bg-slate-900/50 p-5">
          <h3 className="text-lg font-semibold text-slate-100">
            Skip New Relic if...
          </h3>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300">
            <li>
              Every developer on a large team expects full APM troubleshooting
              access on Day 1.
            </li>
            <li>
              You ingest multi-terabyte debug logs without a pre-ingestion
              filtering pipeline.
            </li>
          </ul>
        </div>
      </section>

      {/* Procurement Checklist */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-100">
          Procurement Checklist: 4 Questions Before Signing
        </h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-300 sm:text-base">
          <li>
            What is the contractual overage multiplier for custom metrics
            (Datadog) or extra GB ingest (New Relic)?
          </li>
          <li>
            Are high-water-mark peaks billed hourly, daily, or averaged monthly
            for host counts?
          </li>
          <li>
            How quickly can Full Platform seats be downgraded to Core/Basic
            users during annual true-ups?
          </li>
          <li>
            What are the exact retention tier rates for 15-day vs. 30-day vs.
            90-day log indexing?
          </li>
        </ol>
      </section>

      {/* Revision & Audit Log */}
      <footer className="space-y-3 border-t border-slate-800 pt-6">
        <h2 className="text-lg font-semibold text-slate-100">
          Revision &amp; Audit Log
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-400">
          <li>
            <strong className="font-medium text-slate-200">
              2026-12-17 (Pass 1 — v2.4):
            </strong>{" "}
            Initial Dark-Mode native release modeling Datadog per-host/log SKUs
            vs. New Relic per-GB ingest and Full Platform seat tiers.
          </li>
        </ul>
      </footer>
    </article>
  );
}