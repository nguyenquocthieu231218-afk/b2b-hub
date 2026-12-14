import Link from 'next/link';
import GuideLayout from '@/components/GuideLayout';
import { guides, guideMetadata } from '@/lib/guides';

const guide = guides.find(
  ({ href }) => href === '/guides/linear-vs-jira-tco',
)!;

export const metadata = guideMetadata(guide);

const contents = [
  { id: 'verdict', title: 'Which tool fits a 15-person engineering team?' },
  { id: 'tco-comparison', title: 'How do 12-month costs compare at 15 seats?' },
  { id: 'sso-automation', title: 'Where do SAML SSO and automation cliffs hit?' },
  { id: 'before-signing', title: 'What should you verify before signing?' },
  { id: 'when-to-skip', title: 'When should you skip Linear or Jira?' },
  { id: 'faq', title: 'Frequently asked questions' },
];

export default function LinearVsJiraTcoPage() {
  return (
    <GuideLayout guide={guide} contents={contents}>
      <p>
        For a 15-person engineering team (3 admins, 12 members) in the US or UK,
        choosing between Linear and Jira comes down to predictable per-seat
        software spend versus enterprise security gating and automation
        allowances. Jira&apos;s free tier caps out at 10 users, forcing a
        15-seat team onto a paid plan immediately, while both platforms gate
        SAML SSO and SCIM provisioning behind higher-tier commitments.
      </p>

      <section id="verdict">
        <h2>Which tool fits a 15-person engineering team?</h2>
        <p>
          <strong>
            Choose Jira Standard for an audited $8.48/user/month base rate if
            you need immediate pricing certainty without SAML SSO. Choose
            Linear Business or Enterprise if workflow speed and built-in triage
            matter more, provided you verify Linear&apos;s current seat rates
            and SAML tier thresholds before committing.
          </strong>
        </p>
        <ul>
          <li>
            <strong>Shortlist Jira Standard when:</strong> You want published
            per-seat pricing ($8.48/user/month), 250 GB file storage, and 400
            automation steps per user per month without paying for cross-team
            dependency management.{' '}
            <a
              href="https://www.atlassian.com/software/jira/pricing"
              target="_blank"
              rel="noopener noreferrer"
            >
              Check Jira pricing
            </a>
            .
          </li>
          <li>
            <strong>Shortlist Linear Business or Enterprise when:</strong> Your
            team relies on private teams, guest accounts, triage rules, and
            release pipelines—and you are prepared to confirm per-member pricing
            and usage-based automation rates directly.{' '}
            <a
              href="https://linear.app/pricing"
              target="_blank"
              rel="noopener noreferrer"
            >
              Check Linear pricing
            </a>
            .
          </li>
        </ul>
      </section>

      <section id="tco-comparison">
        <h2>How do 12-month costs compare at 15 seats?</h2>
        <p>
          <strong>
            At 15 seats, Jira Standard produces a $1,526.40 12-month base-price
            subtotal at the displayed $8.48 monthly rate, while Jira Premium
            reaches $2,800.80. Linear&apos;s exact 12-month cost cannot be
            verified from the reviewed feature matrix alone and requires a
            hypothetical planning range until vendor seat rates are confirmed.
          </strong>
        </p>

        <div className="overflow-x-auto">
          <table>
            <caption>
              15-Seat (3 Admins, 12 Members) 12-Month Cost Model — USD Scope
              (Excludes Taxes, VAT, and Unverified Usage Overages)
            </caption>
            <thead>
              <tr>
                <th scope="col">Cost Component</th>
                <th scope="col">Jira Standard (Published Starting Price)</th>
                <th scope="col">Jira Premium (Published Starting Price)</th>
                <th scope="col">
                  Linear Paid Tiers (Hypothetical Planning Range)
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Published Unit Rate</td>
                <td>$8.48 / user / month</td>
                <td>$15.56 / user / month</td>
                <td>Not stated in reviewed source excerpt</td>
              </tr>
              <tr>
                <td>Monthly Recurring (15 Seats)</td>
                <td>$127.20 / month (base-price subtotal)</td>
                <td>$233.40 / month (base-price subtotal)</td>
                <td>
                  $150.00 – $300.00 / month (illustrative planning assumption:
                  $10–$20/seat)
                </td>
              </tr>
              <tr>
                <td>Projected 12-Month Cost</td>
                <td>
                  $1,526.40 (12-month modeled cost at displayed monthly rate;
                  base-price subtotal)
                </td>
                <td>
                  $2,800.80 (12-month modeled cost at displayed monthly rate;
                  base-price subtotal)
                </td>
                <td>
                  $1,800.00 – $3,600.00 (incomplete estimate; hypothetical
                  planning range)
                </td>
              </tr>
              <tr>
                <td>Refundable Security Deposit</td>
                <td>Not stated in reviewed source</td>
                <td>Not stated in reviewed source</td>
                <td>Not stated in reviewed source</td>
              </tr>
              <tr>
                <td>Month-1 Cash Outlay</td>
                <td>
                  $127.20 (assuming monthly billing; annual prepay terms not
                  verified in excerpt)
                </td>
                <td>
                  $233.40 (assuming monthly billing; annual prepay terms not
                  verified in excerpt)
                </td>
                <td>
                  $150.00 – $300.00 (illustrative monthly assumption; verify
                  billing cadence)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          <strong>Exclusions &amp; Scope Limitations:</strong> The figures above
          represent nonrecoverable software base-price subtotals in USD. They
          exclude UK GBP localized billing, VAT/sales tax, Jira Rovo credit
          overages, Atlassian Guard add-on fees, and Linear usage-based
          automation or cloud coding agent charges. Use our{' '}
          <Link href="/guides/saas-total-cost">
            SaaS total cost worksheet
          </Link>{' '}
          to model total outlay once you receive written vendor quotes.
        </p>
      </section>

      <section id="sso-automation">
        <h2>Where do SAML SSO and automation cliffs hit?</h2>
        <p>
          <strong>
            Both platforms allow Google SSO on entry plans, but enforce strict
            enterprise gates for SAML SSO and SCIM provisioning. For a
            15-person team, compliance requirements or heavy automated workflow
            runs can push actual cash outlay significantly above the base
            per-seat subtotal.
          </strong>
        </p>
        <ul>
          <li>
            <strong>SAML SSO &amp; SCIM Gating:</strong> Linear includes Google
            SSO across all plans, but restricts SAML SSO, SCIM provisioning,
            audit logs, and IP restrictions exclusively to its Enterprise tier.
            Similarly, Jira restricts native enterprise identity management
            (SCIM and enforced SSO via Atlassian Guard Standard) to Jira
            Enterprise or requires a separate add-on purchase on lower tiers.
          </li>
          <li>
            <strong>Automation Metering &amp; Usage Billing:</strong> Atlassian
            noted that usage-based billing takes effect December 3, 2026. Jira
            Standard includes 400 automation steps per user per month (6,000
            steps pooled across 15 users) and 25 Rovo credits per user per
            month, whereas Jira Premium increases allowances to 750 automation
            steps and 70 Rovo credits per user per month. Linear includes core
            agent and MCP access across tiers, but bills automations, cloud
            coding agents, and review agents on a usage-based model.
          </li>
          <li>
            <strong>Team &amp; Guest Access Limits:</strong> Jira includes free
            guest access across all plans without consuming paid seats. Linear
            gates guest accounts, private teams, sub-teams, and triage rules
            starting at its third tier (Business), while capping lower tiers at
            2 or 5 teams.
          </li>
        </ul>
      </section>

      <section id="before-signing">
        <h2>What should you verify before signing?</h2>
        <p>
          <strong>
            Before executing an annual contract or entering a corporate card in
            the US or UK, confirm billing cadence discounts, usage overage
            rates, and invoicing entity tax rules. Unverified billing terms
            frequently alter Month-1 cash outlay compared to advertised monthly
            rates.
          </strong>
        </p>
        <ul>
          <li>
            <strong>Monthly vs. Annual Prepayment:</strong> Jira advertises
            &ldquo;Save up to 17%&rdquo; on annual billing, while Enterprise
            pricing is billed annually only. Confirm whether the $8.48 and
            $15.56 rates reflect monthly billing or annualized prepay, and
            verify Linear&apos;s monthly versus annual per-member pricing.
          </li>
          <li>
            <strong>Usage Overages &amp; Add-on Pricing:</strong> Request
            unit pricing for Linear&apos;s usage-based automations and coding
            agents, as well as Jira&apos;s metered Rovo credit overages and
            Atlassian Guard Standard standalone pricing if SAML SSO is
            mandatory.
          </li>
          <li>
            <strong>Invoicing Entity &amp; Tax/VAT Treatment:</strong> Ask
            both vendors to confirm the invoicing entity, billing currency (USD
            vs. GBP), and applicable tax or VAT treatment based on your
            company&apos;s legal registration and tax status.
          </li>
        </ul>
      </section>

      <section id="when-to-skip">
        <h2>When should you skip Linear or Jira?</h2>
        <p>
          <strong>
            Skip Jira if your 15-person engineering team prioritizes zero-admin
            issue triage and refuses to manage complex permission schemes. Skip
            Linear if you need published entry-level pricing with generous pooled
            no-code automation steps and free external guest seats out of the
            box.
          </strong>
        </p>
        <ul>
          <li>
            <strong>Skip Jira Standard/Premium if:</strong> Your 3 admins do
            not want to configure custom permission schemes, space guardrails,
            or separate Atlassian Guard licensing just to enforce SAML SSO.
            Instead, compare Linear&apos;s Business or Enterprise tier if its
            quote fits your budget.
          </li>
          <li>
            <strong>Skip Linear if:</strong> You require hard budget caps on
            workflow automations without metered usage exposure, or if your
            workflow depends on unlimited free external guests on an entry-level
            plan. Review our{' '}
            <Link href="/guides/saas-total-cost">SaaS cost worksheet</Link> to
            benchmark alternative engineering trackers.
          </li>
        </ul>
      </section>

      <section id="faq">
        <h2>Frequently asked questions</h2>
        <h3>Can a 15-person engineering team use Jira Free or Linear Free?</h3>
        <p>
          Jira Free strictly caps usage at 10 users per site and 150 automation
          steps per subscription per month, making it unusable for a 15-person
          team. Linear Free allows unlimited members, but restricts workspaces
          to 2 teams, 250 issues, and 10 MB file uploads, which active
          engineering teams quickly exceed.
        </p>
        <h3>Do we need 3 paid admin seats on Linear and Jira?</h3>
        <p>
          Both Linear and Jira bill per active user/member seat regardless of
          whether the user holds an admin or standard member role. All 15
          engineering team members (3 admins plus 12 members) require paid
          seats on both platforms.
        </p>
      </section>

      <section id="sources">
        <h2>Reviewed Sources</h2>
        <ul>
          <li>
            Linear Pricing &amp; Feature Matrix —{' '}
            <a
              href="https://linear.app/pricing"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://linear.app/pricing
            </a>{' '}
            (Supplied excerpt accessed 2026-12-14)
          </li>
          <li>
            Atlassian Jira Cloud Pricing &amp; Feature Comparison —{' '}
            <a
              href="https://www.atlassian.com/software/jira/pricing"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://www.atlassian.com/software/jira/pricing
            </a>{' '}
            (Supplied excerpt accessed 2026-12-14)
          </li>
        </ul>
      </section>
    </GuideLayout>
  );
}
