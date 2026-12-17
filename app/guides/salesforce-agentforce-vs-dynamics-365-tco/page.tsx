import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Salesforce Agentforce vs. Microsoft Dynamics 365 Sales (2026 Seat + AI Credit TCO)",
  description:
    "Audit-ready 2026 TCO comparison modeling Salesforce Agentforce Flex Credits vs. Microsoft Dynamics 365 Sales Copilot Credit packs across 10, 25, and 100 seats.",
};

const pricingRows = [
  {
    tier: "Salesforce Core",
    rate: "$195/user/mo (£156/user/mo)",
    note: "Published base price",
    cadence: "Annual commitment (monthly rate unpublished)",
    credits:
      "500,000 Agentforce Flex Credits/org/year; bundles CRM, Slack, Tableau, Premier Success",
  },
  {
    tier: "Salesforce Advanced",
    rate: "$395/user/mo (£316/user/mo)",
    note: "Published base price",
    cadence: "Annual commitment (monthly rate unpublished)",
    credits:
      "1,000,000 Flex Credits/org/year; expanded security & data capacity",
  },
  {
    tier: "Salesforce Max (Agentforce 1 Sales)",
    rate: "$550/user/mo (£440/user/mo)",
    note: "Published base price",
    cadence: "Annual commitment (monthly rate unpublished)",
    credits:
      "Unmetered employee Agentforce add-on + 2.75M Flex Credits/org/year",
  },
  {
    tier: "Salesforce Flex Credit Pack / Add-on",
    rate: "$500 (£400) per 100k credits; $2/conversation",
    note: "Published base price",
    cadence: "Pack / usage-based",
    credits:
      "Add-on Agentforce for Sales listed at $150/user/mo for unmetered employee usage",
  },
  {
    tier: "Dynamics 365 Sales Enterprise",
    rate: "$105/user/mo (excl. tax)",
    note: "Published base price",
    cadence: "Paid yearly (monthly rate unpublished)",
    credits:
      "Copilot in Sales included; Sales Accelerator capped at 1,500 records/env/month",
  },
  {
    tier: "Dynamics 365 Sales Premium",
    rate: "$150/user/mo (excl. tax)",
    note: "Published base price",
    cadence: "Paid yearly (monthly rate unpublished)",
    credits: "Sales Insights + 1,000 Copilot Credits/user/month",
  },
  {
    tier: "Copilot Credit Pack (Copilot Studio)",
    rate: "$200/pack/mo (excl. tax)",
    note: "Published base price",
    cadence: "Monthly upfront pack",
    credits: "25,000 Copilot Credits per pack/month",
  },
];

const tcoRows = [
  {
    seats: "10 Seats",
    d365Enterprise: "$15,000/yr ($12,600 seats + 1 Copilot pack/mo)",
    d365Premium: "$18,000/yr ($150 × 10 × 12)",
    sfCore: "$23,400/yr ($195 × 10 × 12)",
    sfMax: "$66,000/yr ($550 × 10 × 12)",
  },
  {
    seats: "25 Seats",
    d365Enterprise: "$36,300/yr ($31,500 seats + 2 Copilot packs/mo)",
    d365Premium: "$45,000/yr ($150 × 25 × 12)",
    sfCore: "$58,500/yr ($195 × 25 × 12)",
    sfMax: "$165,000/yr ($550 × 25 × 12)",
  },
  {
    seats: "100 Seats",
    d365Enterprise: "$140,400/yr ($126,000 seats + 6 Copilot packs/mo)",
    d365Premium: "$180,000/yr ($150 × 100 × 12)",
    sfCore: "$234,000/yr ($195 × 100 × 12)",
    sfMax: "$660,000/yr ($550 × 100 × 12)",
  },
];

export default function SalesforceAgentforceVsDynamics365Page() {
  return (
    <article className="mx-auto max-w-5xl space-y-10 px-4 py-10 text-slate-300 sm:px-6">
      {/* Header */}
      <header className="space-y-4 border-b border-slate-800 pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
          2026 Enterprise CRM &amp; AI TCO Guide • SOP v2.4
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          Salesforce Agentforce vs. Microsoft Dynamics 365 Sales (2026 Seat + AI
          Credit TCO)
        </h1>
        <p className="text-base leading-relaxed text-slate-400">
          Published base-price schedule comparing Salesforce Core/Advanced/Max
          bundles and Flex Credits against Microsoft Dynamics 365 Sales
          Enterprise/Premium and Copilot Credit packs across 10, 25, and 100
          seats.
        </p>
      </header>

      {/* Executive TL;DR */}
      <section className="space-y-4 rounded-xl border border-indigo-800/60 bg-indigo-950/35 p-6">
        <h2 className="text-xl font-semibold text-slate-100">
          Executive TL;DR: Which CRM fits your AI budget?
        </h2>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Microsoft Dynamics 365 Sales delivers a lower 12-month base-price
          subtotal across 10, 25, and 100 seats when pairing Enterprise seats
          with Copilot Credit packs. Salesforce bundles Slack, Tableau, and
          org-level Flex Credits inside higher per-seat tiers, raising entry
          commitments significantly.
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300 sm:text-base">
          <li>
            <strong className="font-semibold text-slate-100">
              Choose Salesforce Agentforce (Core/Max) if:
            </strong>{" "}
            Your org already runs Slack + Tableau, needs pooled org-level annual
            Flex Credits (500k–2.75M/yr), or requires unmetered employee
            Agentforce usage on Max.
          </li>
          <li>
            <strong className="font-semibold text-slate-100">
              Choose Microsoft Dynamics 365 Sales if:
            </strong>{" "}
            Your team operates on Microsoft 365, wants modular AI credit packs
            ($200/mo per 25,000 Copilot Credits), and wants lower per-seat
            lock-in.
          </li>
        </ul>
      </section>

      {/* Pricing Matrix */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-100">
          What do you actually pay for on each tier in 2026?
        </h2>
        <div className="overflow-x-auto rounded-lg border border-slate-700">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-900/90 text-slate-100">
                <th className="px-4 py-3 font-semibold">Platform / Tier</th>
                <th className="px-4 py-3 font-semibold">Published Base Rate</th>
                <th className="px-4 py-3 font-semibold">Billing Cadence</th>
                <th className="px-4 py-3 font-semibold">
                  AI Credit Allocation &amp; Hard Caps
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
                  <td className="px-4 py-3 text-slate-300">{row.credits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs leading-relaxed text-slate-400">
          UK Note: Microsoft GBP list prices and VAT handling are not
          standardized in the US USD schedule above; verify exact UK commercial
          tenant pricing excluding/including UK VAT prior to PO approval.
        </p>
      </section>

      {/* 12-Month TCO Modeling */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-100">
          12-Month Base-Price TCO Comparison (10, 25, and 100 Seats)
        </h2>
        <p className="text-sm text-slate-400">
          Illustrative annual list-price subtotals assuming 1 Copilot pack/mo at
          10 seats, 2 packs/mo at 25 seats, and 6 packs/mo at 100 seats on
          Dynamics 365 Enterprise. Excludes implementation, overage fees, and
          negotiated enterprise discounts.
        </p>
        <div className="overflow-x-auto rounded-lg border border-slate-700">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-900/90 text-slate-100">
                <th className="px-4 py-3 font-semibold">Team Size</th>
                <th className="px-4 py-3 font-semibold">
                  Dynamics 365 Enterprise + Packs
                </th>
                <th className="px-4 py-3 font-semibold">
                  Dynamics 365 Premium
                </th>
                <th className="px-4 py-3 font-semibold">Salesforce Core</th>
                <th className="px-4 py-3 font-semibold">Salesforce Max</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-950/60">
              {tcoRows.map((row) => (
                <tr key={row.seats} className="hover:bg-slate-900/40">
                  <td className="px-4 py-3 font-medium text-slate-100">
                    {row.seats}
                  </td>
                  <td className="px-4 py-3 text-slate-200">
                    {row.d365Enterprise}
                  </td>
                  <td className="px-4 py-3 text-slate-200">
                    {row.d365Premium}
                  </td>
                  <td className="px-4 py-3 text-slate-200">{row.sfCore}</td>
                  <td className="px-4 py-3 text-slate-200">{row.sfMax}</td>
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
            Skip Salesforce Agentforce if...
          </h3>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300">
            <li>
              Your org does not use Slack or Tableau and would pay for bundled
              shelfware on Core/Advanced/Max.
            </li>
            <li>
              You need modular AI capacity without jumping straight to
              $195–$550/user/month annual commitments.
            </li>
          </ul>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-700 bg-slate-900/50 p-5">
          <h3 className="text-lg font-semibold text-slate-100">
            Skip Dynamics 365 Sales if...
          </h3>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300">
            <li>
              Your outbound workflow exceeds the 1,500 records/env/month Sales
              Accelerator cap on Enterprise and you refuse Premium.
            </li>
            <li>
              Your revenue stack is deeply anchored in non-Microsoft tooling and
              custom Salesforce AppExchange packages.
            </li>
          </ul>
        </div>
      </section>

      {/* Procurement Checklist */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-100">
          Procurement Checklist: 4 Questions to Ask Before Signing
        </h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-300 sm:text-base">
          <li>
            What are the exact overage unit rates once included Flex Credits or
            Copilot Credit packs are exhausted mid-cycle?
          </li>
          <li>
            What are the contractual renewal uplift caps (CPI vs. fixed %) after
            Year 1?
          </li>
          <li>
            Which sandbox environments, API call quotas, and data storage limits
            are included in the quoted SKU?
          </li>
          <li>
            For UK entities, is the order billed in GBP or USD, and how is UK
            VAT applied?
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
            Initial release modeling 2026 Salesforce Core/Advanced/Max bundles
            and Microsoft Dynamics 365 Sales Enterprise/Premium + Copilot Credit
            packs at 10, 25, and 100 seats.
          </li>
        </ul>
      </footer>
    </article>
  );
}