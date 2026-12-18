import type { Metadata } from 'next';
import { SITE_LOGO, SITE_NAME } from './site';

export const guides = [
  {
    title: 'How to choose B2B software',
    href: '/guides/choose-b2b-software',
    description: 'Build a shortlist, test the same workflow, and record a software decision with an acceptance checklist your team can reuse.',
    stage: 'Shortlist and evaluate',
  },
  {
    title: 'Calculate the total cost of SaaS',
    href: '/guides/saas-total-cost',
    description: 'Compare the full first-year cost of SaaS seats, usage, onboarding, integrations, and exit work with a transparent cost worksheet.',
    stage: 'Budget and buy',
  },
  {
    title: 'Linear vs Jira TCO for 15-Person Engineering Teams (2026)',
    href: '/guides/linear-vs-jira-tco',
    description: 'Compare 12-month cash outlay, SAML SSO gating, and automation limits for 15 engineering seats on Linear and Jira.',
    stage: 'Budget and buy',
  },
  {
    title: 'Salesforce Agentforce vs. Microsoft Dynamics 365 Sales: 2026 Seat + AI Credit TCO',
    href: '/guides/salesforce-agentforce-vs-dynamics-365-tco',
    description: 'Compare 12-month base-price subtotals, Flex Credits vs. Copilot Credits, and seat crossover points across 10, 25, and 100 seats for US and UK buyers.',
    stage: 'Budget and buy',
  },
  {
    title: 'Datadog vs. New Relic (2026 Observability TCO: Host vs. GB Ingest)',
    href: '/guides/datadog-vs-new-relic-tco',
    description: 'Modeling Datadog stacked per-host pricing vs. New Relic unified per-GB ingest and Full Platform seats across small, mid, and scale workloads.',
    stage: 'Budget and buy',
  },
  {
    title: 'Zapier vs. Make TCO (2026): Tasks, Credits, and Overage Traps',
    href: '/guides/zapier-vs-make-tco',
    description: 'Compare 12-month modeled costs for Zapier tasks and Make credits using official rates, overage multipliers, and an interactive calculator.',
    stage: 'Budget and buy',
  },
] as const;

export type BuyingGuide = (typeof guides)[number];

export function guideMetadata(guide: BuyingGuide): Metadata {
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: guide.href },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'article', title: guide.title, description: guide.description,
      url: guide.href, siteName: SITE_NAME,
      images: [{ url: SITE_LOGO, width: 2000, height: 2000, alt: `${SITE_NAME} logo` }],
    },
    twitter: { card: 'summary', title: guide.title, description: guide.description, images: [SITE_LOGO] },
  };
}