export const VERIFIED_AT = '2026-12-18';

export type SourceRef = {
  id: string;
  vendor: 'Zapier' | 'Make';
  label: string;
  url: string;
  verifiedAt: string;
};

export const AUTOMATION_SOURCES: SourceRef[] = [
  {
    id: 'S01',
    vendor: 'Zapier',
    label: 'Zapier Official Plans & Pricing',
    url: 'https://zapier.com/pricing',
    verifiedAt: VERIFIED_AT,
  },
  {
    id: 'S02',
    vendor: 'Make',
    label: 'Make Official Pricing & Subscription Packages',
    url: 'https://www.make.com/pricing',
    verifiedAt: VERIFIED_AT,
  },
  {
    id: 'S03',
    vendor: 'Make',
    label: 'Make Help Center — Extra Credit Pricing & Plan Adjustments',
    url: 'https://help.make.com/upcoming-adjustments-to-plans-and-pricing',
    verifiedAt: VERIFIED_AT,
  },
];

export const ZAPIER_TIERS = [
  { tasks: 750, proAnnual: 19.99, proMonthly: 29.99, teamAnnual: null, teamMonthly: null },
  { tasks: 2000, proAnnual: 49, proMonthly: 73.5, teamAnnual: 69, teamMonthly: 103.5 },
  { tasks: 5000, proAnnual: 89, proMonthly: 133.5, teamAnnual: 119, teamMonthly: 178.5 },
  { tasks: 10000, proAnnual: 129, proMonthly: 193.5, teamAnnual: 253.5, teamMonthly: 253.5 },
] as const;

export const MAKE_BASE_RATES_PER_1K = {
  core: 1.2, // $12/mo for 10,000 credits base (annual/promo display)
  pro: 2.1, // $21/mo for 10,000 credits base
  teams: 3.8, // $38/mo for 10,000 credits base
} as const;

export const OVERAGE_MULTIPLIERS = {
  zapierAnnual: 1.25,
  zapierMonthly: 2.5,
  makeExtraCredit: 1.25, // +25% for automatic and manual extra credits (effective Nov 2025)
} as const;