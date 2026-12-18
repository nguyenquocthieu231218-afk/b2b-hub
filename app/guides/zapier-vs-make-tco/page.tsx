import Link from 'next/link';
import GuideLayout from '@/components/GuideLayout';
import { AutomationTcoCalculator } from '@/components/AutomationTcoCalculator';
import { guides, guideMetadata } from '@/lib/guides';

const guide = guides.find(({ href }) => href === '/guides/zapier-vs-make-tco')!;
export const metadata = guideMetadata(guide);

const contents = [
  { id: 'quick-verdict', title: 'Which automation platform costs less in 2026?' },
  { id: 'tco-model', title: 'How do Zapier tasks and Make credits compare?' },
  { id: 'overage-cliffs', title: 'Where do overage cliffs hit your budget?' },
  { id: 'before-signing', title: 'What should you confirm before signing?' },
  { id: 'when-to-skip', title: 'When should you skip each tool?' },
];

export default function ZapierVsMakeTcoGuide() {
  return (
    <GuideLayout guide={guide} contents={contents}>
      <section id="quick-verdict">
        <h2>Which automation platform costs less in 2026?</h2>
        <p>
          <strong>
            For US and UK teams running high-volume multi-step workflows, Make typically delivers a
            lower base-price subtotal than Zapier at 2,000+ monthly actions. Zapier remains simpler
            for non-technical solo builders under 750 tasks/month. All totals below are incomplete
            estimates excluding tax, VAT, and custom implementation.
          </strong>
        </p>
        <p className="mt-3 text-slate-300">
          Published starting prices checked on December 18, 2026: Zapier Professional starts at
          $19.99/month billed annually ($29.99 monthly) for 750 tasks, and Team starts at $69/month
          annually ($103.50 monthly) for 2,000 tasks and 25 seats. Make starts at $12/month (Core),
          $21/month (Pro), and $38/month (Teams) for a 10,000-credit baseline.
        </p>
      </section>

      <section id="tco-model">
        <h2>How do Zapier tasks and Make credits compare?</h2>
        <p>
          <strong>
            Both platforms price by execution volume, not just seats. Zapier charges one task per
            successful action step, while Make charges credits (typically 1 credit per standard
            module run). Use the simulator below to model 12-month cost at the displayed monthly
            rate before requesting vendor quotes.
          </strong>
        </p>
        <AutomationTcoCalculator />
      </section>

      <section id="overage-cliffs">
        <h2>Where do overage cliffs hit your budget?</h2>
        <p>
          <strong>
            The sharpest cost jumps occur when unthrottled webhooks or retries trigger pay-per-task
            or extra-credit overages. Zapier bills extra tasks at 1.25× (annual) or 2.5× (monthly)
            base rates; Make adds a 25% surcharge on automatic and manual extra credit packs.
          </strong>
        </p>
        <div className="my-4 overflow-x-auto rounded-xl border border-slate-700/80">
          <table className="w-full text-left text-sm text-slate-300">
            <caption className="sr-only">
              Financial output comparison (incomplete estimate, USD)
            </caption>
            <thead className="bg-slate-900 text-slate-100">
              <tr>
                <th className="p-3">Cost Output</th>
                <th className="p-3">Zapier (Team 5,000 tasks, annual)</th>
                <th className="p-3">Make (Teams 10,000 credits)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-950">
              <tr>
                <td className="p-3 font-medium text-slate-100">
                  Projected 12-Month Cost (base-price subtotal)
                </td>
                <td className="p-3">$1,428 ($119/mo × 12)</td>
                <td className="p-3">$456 ($38/mo × 12)</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-slate-100">Refundable Security Deposit</td>
                <td className="p-3">Not stated in reviewed source</td>
                <td className="p-3">Not stated in reviewed source</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-slate-100">Month-1 Cash Outlay</td>
                <td className="p-3">Depends on annual prepay invoice</td>
                <td className="p-3">Depends on billing cycle selected</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="before-signing">
        <h2>What should you confirm before signing?</h2>
        <p>
          <strong>
            Confirm invoicing currency, tax or VAT treatment by legal entity, and hard overage caps
            in writing before committing to an annual contract. US and UK buyers should verify
            whether unused monthly tasks or credits roll over and how separate AI Agent add-ons are
            metered.
          </strong>
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong>Zapier billing entity &amp; overage cap:</strong> Confirm whether pay-per-task
            auto-billing is disabled by default so runaway loops pause instead of spiking spend.
          </li>
          <li>
            <strong>Make credit rollover &amp; execution time:</strong> Confirm whether your tier
            includes yearly credit flexibility and whether custom code execution consumes 2 credits
            per second.
          </li>
          <li>
            <strong>Tax &amp; VAT treatment:</strong> Ask each vendor to confirm the invoicing
            entity and exact tax/VAT rules applicable to your US state or UK legal entity.
          </li>
        </ul>
      </section>

      <section id="when-to-skip">
        <h2>When should you skip each tool?</h2>
        <p>
          <strong>
            Skip Zapier if your team runs complex branching workflows above 10,000 monthly actions
            and wants lower unit pricing. Skip Make if non-technical staff need the largest
            turnkey app catalog with minimal debugging overhead. Re-check total scope with our cost
            worksheet.
          </strong>
        </p>
        <p className="mt-3 text-slate-300">
          Compare broader software overhead using the{' '}
          <Link href="/guides/saas-total-cost" className="text-indigo-300 underline">
            SaaS Total Cost worksheet
          </Link>{' '}
          before locking annual automation budgets.
        </p>
      </section>
    </GuideLayout>
  );
}