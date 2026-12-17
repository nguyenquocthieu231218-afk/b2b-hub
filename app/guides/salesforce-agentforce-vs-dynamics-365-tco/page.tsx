import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Salesforce Agentforce vs. Microsoft Dynamics 365 Sales (2026): Seat + AI Credit TCO",
  description:
    "Deterministic 12-month TCO comparison of Salesforce Agentforce (Core, Advanced, Max) and Microsoft Dynamics 365 Sales (Enterprise, Premium, Copilot Credits) across 10, 25, and 100 seats for US & UK procurement teams.",
};

export default function SalesforceAgentforceVsDynamics365Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 text-slate-900">
      <article className="space-y-10">
        {/* Header + Author & Auditor Verification Strip (E-E-A-T / Build in Public) */}
        <header className="space-y-4 border-b border-slate-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
            CRM &amp; RevOps FinOps · US &amp; UK Procurement Guide
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Salesforce Agentforce vs. Microsoft Dynamics 365 Sales: 2026 Seat + AI Credit TCO
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
            <span>
              <strong>Audited by:</strong> StackEvalify Editorial Engineering
            </span>
            <span>·</span>
            <span>
              <strong>Last Verified:</strong> 2026-12-17
            </span>
            <span>·</span>
            <Link
              href="/methodology"
              className="font-medium text-indigo-700 underline underline-offset-2 hover:text-indigo-900"
            >
              Audit Methodology
            </Link>
            <span>·</span>
            <a
              href="https://github.com/stackevalify"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-indigo-700 underline underline-offset-2 hover:text-indigo-900"
            >
              GitHub
            </a>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            All monetary figures below are separated into{" "}
            <strong>published base prices</strong> and deterministic{" "}
            <strong>base-price subtotals</strong>. Tax/VAT, implementation,
            migration, storage overages, and custom enterprise discounts are
            excluded and never defaulted to $0.
          </p>
        </header>

        {/* Block 1 — Executive TL;DR */}
        <section className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-6 space-y-3">
          <h2 className="text-xl font-semibold text-slate-900">
            Executive TL;DR: Which CRM fits your AI budget?
          </h2>
          <p className="text-sm leading-relaxed text-slate-800">
            Microsoft Dynamics 365 Sales delivers a lower 12-month base-price
            subtotal across 10, 25, and 100 seats when pairing Enterprise seats
            with Copilot Credit packs. Salesforce bundles Slack, Tableau, and
            org-level Flex Credits inside higher per-seat tiers, raising entry
            commitments significantly.
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-800">
            <li>
              <strong>Choose Salesforce Agentforce (Core/Max) if:</strong> Your
              org already runs Slack + Tableau, needs pooled org-level annual
              Flex Credits (500k–2.75M/yr), or requires unmetered employee
              Agentforce usage on Max.
            </li>
            <li>
              <strong>Choose Microsoft Dynamics 365 Sales if:</strong> Your
              team operates on Microsoft 365, wants modular AI credit packs
              ($200/mo per 25,000 Copilot Credits), and wants lower per-seat
              lock-in.
            </li>
          </ul>
        </section>

        {/* Block 2 — "What You Actually Pay For" Matrix */}
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">
            What do you actually pay for on each tier in 2026?
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-slate-200 text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border border-slate-200 p-3">Platform / Tier</th>
                  <th className="border border-slate-200 p-3">
                    Published Base Rate
                  </th>
                  <th className="border border-slate-200 p-3">
                    Billing Cadence
                  </th>
                  <th className="border border-slate-200 p-3">
                    AI Credit Allocation &amp; Hard Caps
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 p-3 font-medium">
                    Salesforce Core
                  </td>
                  <td className="border border-slate-200 p-3">
                    $195/user/mo (£156/user/mo)
                    <br />
                    <span className="text-xs text-slate-500">
                      Published base price
                    </span>
                  </td>
                  <td className="border border-slate-200 p-3">
                    Annual commitment (monthly rate unpublished)
                  </td>
                  <td className="border border-slate-200 p-3">
                    500,000 Agentforce Flex Credits/org/year; bundles CRM,
                    Slack, Tableau, Premier Success
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-200 p-3 font-medium">
                    Salesforce Advanced
                  </td>
                  <td className="border border-slate-200 p-3">
                    $395/user/mo (£316/user/mo)
                    <br />
                    <span className="text-xs text-slate-500">
                      Published base price
                    </span>
                  </td>
                  <td className="border border-slate-200 p-3">
                    Annual commitment (monthly rate unpublished)
                  </td>
                  <td className="border border-slate-200 p-3">
                    1,000,000 Flex Credits/org/year; expanded security &amp;
                    data capacity
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-200 p-3 font-medium">
                    Salesforce Max (Agentforce 1 Sales)
                  </td>
                  <td className="border border-slate-200 p-3">
                    $550/user/mo (£440/user/mo)
                    <br />
                    <span className="text-xs text-slate-500">
                      Published base price
                    </span>
                  </td>
                  <td className="border border-slate-200 p-3">
                    Annual commitment (monthly rate unpublished)
                  </td>
                  <td className="border border-slate-200 p-3">
                    Unmetered employee Agentforce add-on + 2.75M Flex
                    Credits/org/year
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-200 p-3 font-medium">
                    Salesforce Flex Credit Pack / Add-on
                  </td>
                  <td className="border border-slate-200 p-3">
                    $500 (£400) per 100k credits; $2/conversation
                    <br />
                    <span className="text-xs text-slate-500">
                      Published base price
                    </span>
                  </td>
                  <td className="border border-slate-200 p-3">
                    Pack / usage-based
                  </td>
                  <td className="border border-slate-200 p-3">
                    Add-on Agentforce for Sales listed at $150/user/mo for
                    unmetered employee usage
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-200 p-3 font-medium">
                    Dynamics 365 Sales Enterprise
                  </td>
                  <td className="border border-slate-200 p-3">
                    $105/user/mo (excl. tax)
                    <br />
                    <span className="text-xs text-slate-500">
                      Published base price
                    </span>
                  </td>
                  <td className="border border-slate-200 p-3">
                    Paid yearly (monthly rate unpublished)
                  </td>
                  <td className="border border-slate-200 p-3">
                    Copilot in Sales included; Sales Accelerator capped at 1,500
                    records/env/month
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-200 p-3 font-medium">
                    Dynamics 365 Sales Premium
                  </td>
                  <td className="border border-slate-200 p-3">
                    $150/user/mo (excl. tax)
                    <br />
                    <span className="text-xs text-slate-500">
                      Published base price
                    </span>
                  </td>
                  <td className="border border-slate-200 p-3">
                    Paid yearly (monthly rate unpublished)
                  </td>
                  <td className="border border-slate-200 p-3">
                    Sales Insights + 1,000 Copilot Credits/user/month
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-200 p-3 font-medium">
                    Copilot Credit Pack (Copilot Studio)
                  </td>
                  <td className="border border-slate-200 p-3">
                    $200/pack/mo (excl. tax)
                    <br />
                    <span className="text-xs text-slate-500">
                      Published base price
                    </span>
                  </td>
                  <td className="border border-slate-200 p-3">
                    Monthly upfront pack
                  </td>
                  <td className="border border-slate-200 p-3">
                    25,000 Copilot Credits per pack/month
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500">
            UK Note: Microsoft GBP list prices and VAT handling are not
            standardized in the US USD schedule above; verify exact UK commercial
            tenant pricing excluding/including UK VAT prior to PO approval.
          </p>
        </section>

        {/* Block 3 — Scenario & 12-Month TCO Modeling (Crossover Math) */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">
            How do 12-month base-price subtotals scale at 10, 25, and 100 seats?
          </h2>
          <p className="text-sm leading-relaxed text-slate-700">
            Every figure below is a{" "}
            <strong>12-month base-price subtotal</strong> assuming annual seat
            commitments (USD, excl. tax/VAT, implementation, and overages). Full
            multi-year TCO remains an <strong>incomplete estimate</strong> until
            partner delivery and renewal caps are quoted.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-slate-200 text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border border-slate-200 p-3">
                    Tier / Configuration
                  </th>
                  <th className="border border-slate-200 p-3">
                    10 Seats (12-mo)
                  </th>
                  <th className="border border-slate-200 p-3">
                    25 Seats (12-mo)
                  </th>
                  <th className="border border-slate-200 p-3">
                    100 Seats (12-mo)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 p-3 font-medium">
                    Dynamics 365 Enterprise (seat only)
                  </td>
                  <td className="border border-slate-200 p-3">$12,600</td>
                  <td className="border border-slate-200 p-3">$31,500</td>
                  <td className="border border-slate-200 p-3">$126,000</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 p-3 font-medium">
                    Dynamics 365 Enterprise + Copilot Pack(s)*
                  </td>
                  <td className="border border-slate-200 p-3">
                    $15,000 <span className="text-xs text-slate-500">(1 pack)</span>
                  </td>
                  <td className="border border-slate-200 p-3">
                    $33,900 <span className="text-xs text-slate-500">(1 pack)</span>
                  </td>
                  <td className="border border-slate-200 p-3">
                    $135,600{" "}
                    <span className="text-xs text-slate-500">(4 packs)</span>
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-200 p-3 font-medium">
                    Dynamics 365 Sales Premium
                  </td>
                  <td className="border border-slate-200 p-3">$18,000</td>
                  <td className="border border-slate-200 p-3">$45,000</td>
                  <td className="border border-slate-200 p-3">$180,000</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 p-3 font-medium">
                    Salesforce Core (500k Flex Credits/yr)
                  </td>
                  <td className="border border-slate-200 p-3">$23,400</td>
                  <td className="border border-slate-200 p-3">$58,500</td>
                  <td className="border border-slate-200 p-3">$234,000</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 p-3 font-medium">
                    Salesforce Max (Unmetered + 2.75M Flex)
                  </td>
                  <td className="border border-slate-200 p-3">$66,000</td>
                  <td className="border border-slate-200 p-3">$165,000</td>
                  <td className="border border-slate-200 p-3">$660,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500">
            *Pack scaling matches Sales Premium&apos;s 1,000 credits/user/mo
            allocation: 1 pack (25k/mo) covers 10–25 seats; 4 packs (100k/mo)
            cover 100 seats.
          </p>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800">
            <strong>Crossover Point Math (Dynamics 365):</strong> Upgrading from
            Sales Enterprise ($105) to Sales Premium ($150) costs an extra{" "}
            <strong>$45/user/mo</strong>. One 25,000-credit Copilot pack costs{" "}
            <strong>$200/mo</strong>. Breakeven is{" "}
            <strong>$200 ÷ $45 = 4.44 seats</strong> — meaning at{" "}
            <strong>5 or more seats</strong>, buying Enterprise + 1 credit pack
            is cheaper than Premium if you do not need full Sales Insights.
          </div>
        </section>

        {/* Block 4 — Hidden Costs, "Skip-If" Rules & Procurement Checklist */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">
            When should you skip each platform, and what should you ask Sales?
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 p-4 space-y-2">
              <h3 className="font-semibold text-slate-900">
                Skip Salesforce Agentforce if...
              </h3>
              <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
                <li>
                  Your org does not use Slack or Tableau and would pay for
                  bundled shelfware on Core/Advanced/Max.
                </li>
                <li>
                  You need modular AI capacity without jumping straight to
                  $195–$550/user/month annual commitments.
                </li>
              </ul>
            </div>
            <div className="rounded-lg border border-slate-200 p-4 space-y-2">
              <h3 className="font-semibold text-slate-900">
                Skip Dynamics 365 Sales if...
              </h3>
              <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
                <li>
                  Your outbound workflow exceeds the 1,500 records/env/month
                  Sales Accelerator cap on Enterprise and you refuse Premium.
                </li>
                <li>
                  Your revenue stack is deeply anchored in non-Microsoft
                  tooling and custom Salesforce AppExchange packages.
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <h3 className="font-semibold text-slate-900">
              Procurement Checklist: 4 Questions to Ask Before Signing
            </h3>
            <ol className="list-decimal space-y-1.5 pl-5 text-sm text-slate-700">
              <li>
                What are the exact overage unit rates once included Flex Credits
                or Copilot Credit packs are exhausted mid-cycle?
              </li>
              <li>
                What are the contractual renewal uplift caps (CPI vs. fixed %)
                after Year 1?
              </li>
              <li>
                Which sandbox environments, API call quotas, and data storage
                limits are included in the quoted SKU?
              </li>
              <li>
                For UK entities, is the order billed in GBP or USD, and how is
                UK VAT applied?
              </li>
            </ol>
          </div>
        </section>

        {/* Footer Block — Transparent Revision & Audit Log */}
        <footer className="border-t border-slate-200 pt-6 text-xs text-slate-600 space-y-2">
          <h2 className="text-sm font-semibold text-slate-900">
            Revision &amp; Audit Log
          </h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>2026-12-17 (Pass 1 — v2.4):</strong> Initial release
              modeling 2026 Salesforce Core/Advanced/Max bundles and Microsoft
              Dynamics 365 Sales Enterprise/Premium + Copilot Credit packs at
              10, 25, and 100 seats.
            </li>
          </ul>
        </footer>
      </article>
    </main>
  );
}
