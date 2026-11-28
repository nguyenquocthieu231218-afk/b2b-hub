# Financial, analytics and pre-approval audit

Base inspected before arithmetic edits: `main` at `7e04966cc3f05f8e698cfc12f0f63779a6360254`.
Audit date: 2026-11-22.

## Findings before changes

Both `TcoCalculator.tsx` and `EorCostCalculator.tsx` already excluded refundable deposits from projected service expense. TCO's `yearOne`/`total24` and EOR's `service12`/`service24` were correct. TCO's month-one calculation was also correct.

TCO's chart, export and pinned baseline included the held deposit as gross cash exposure. That arithmetic was intentional, but labels such as “Total Outlay” and “Peak cash need” could be mistaken for net lifecycle cost or a peak bank balance. EOR lacked a visible month-one output and a way to replace its salary-based deposit proxy with an exact quoted total.

Browser verification also exposed an existing React hydration error: the SVG chart title supplied multiple JSX text children instead of one string. Titles now use a single string, with unique screen/print accessibility IDs. The SEO check verifies those server-rendered accessible titles.

Existing service, FX, setup, waiver, renewal and default-deposit formulas are preserved in extracted pure modules. EOR adds an optional quoted deposit override and an additive month-one output; leaving the override unset preserves the original proxy.

## Manual cases

Use five EOR employees at $599/month, no contractors, no setup/platform/add-on fees, zero FX and renewal uplift. For TCO, $1,000 average salary and one deposit salary-month produce the requested **$5,000 total deposit**. Salary is only the deposit basis in this isolated service-fee case; wages and payroll funding remain excluded. For EOR, enter the quoted $5,000 deposit override (or use the existing salary-only proxy at $1,000 average salary).

| Case A output | Original TCO | Original EOR | Updated calculators |
| --- | ---: | ---: | ---: |
| Projected 12-month service cost | $35,940 | $35,940 | $35,940 |
| Refundable deposit | $5,000 | $5,000 with salary-only proxy | $5,000 |
| Month-one cash | $7,995 | $7,995 derivable, not displayed | $7,995 displayed |
| Gross cash before deposit settlement | $40,940 | Not a headline output | Clearly distinguished from service cost |

Case B assumes the $5,000 final invoice is **already included** in the $35,940 projected billing:

- Deposit paid upfront: $5,000.
- Other invoices: $30,940.
- Included final invoice: $5,000, settled using the held deposit, with $0 new cash payment.
- Net lifecycle cash outflow: **$35,940**, not $40,940 or $45,940.

If only $2,995 remains due, the $5,000 deposit covers it and $2,005 is returned; lifecycle cash still equals $35,940. If a separate $5,000 offboarding charge was **not included** in the projection, lifecycle cash is $40,940: add that extra charge once, with the deposit supplying its cash payment. Refund timing, currency changes, forfeitures and unmodeled employment liabilities depend on the actual contract.

## Analytics and disclosure

- Numeric input and slider edits commit after 600 ms of inactivity. Bursts coalesce by calculator field and vendor; unchanged/reverted edits emit nothing. Discrete actions flush pending edits.
- Events identify the changed field, calculator and vendor, without sending entered salaries, headcounts, rates, deposits or calculated totals. Preset IDs and horizons remain available.
- Existing preset, baseline, share, CSV/PDF and outbound-vendor events remain available; TCO summary copying now has an event too.
- GA4 rejects numeric Stream IDs, replays early events, forwards each event object once, and supplies a query-free `page_location`. Production collection and GA4 Enhanced Measurement settings still require verification in the actual property; this repository does not control that account configuration.
- Vendor approval flags remain false. Link attributes and adjacent disclosure derive from those flags; enabling an approved partner adds `sponsored` through one helper. No partner destinations or redirects were activated.

## Verification

Run `node --test scripts/calculators.test.mjs`, `npm run build`, start a local production server on port 3001, then run `node scripts/check-seo.mjs`.

The integrity workflow runs these checks in a clean Linux environment with `npm ci`. The existing Next.js compiler configuration, framework versions and dependencies remain unchanged. The restricted local Windows runner encountered compiler subprocess and output-directory errors; validation must be obtained from a successful clean build rather than treating those attempts as passes.

The SEO check retains the original sitemap/indexability inventory and all 23 legacy comparison draft checks. Only relationship-policy expectations change for pre-approval links; assertions additionally require exactly 15 indexable pages, separated financial summaries, direct calculator anchors and pre-approval disclosures.
