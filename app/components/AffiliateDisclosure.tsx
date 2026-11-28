import { getAffiliateLink } from '@/lib/affiliate-links';

export default function AffiliateDisclosure({ vendors }: { vendors: readonly (string | undefined)[] }) {
  const active = vendors.some((vendor) => getAffiliateLink(vendor)?.isPartnerActive);
  return (
    <p className="mt-4 min-w-0 rounded-lg border border-slate-700 bg-slate-950/60 p-4 text-sm leading-relaxed text-slate-300" data-affiliate-disclosure={active ? 'active' : 'pre-approval'}>
      <strong className="text-white">Editorial independence:</strong>{' '}
      {active
        ? 'Some vendor links are affiliate links. StackEvalify may earn a commission from an approved partner if you purchase through its link, at no additional cost to you.'
        : 'These links open official vendor websites. StackEvalify currently receives no affiliate commissions from these vendors. Any future approved affiliate relationship will be disclosed here.'}
      {' '}Commercial relationships do not determine our comparisons or calculator results.
    </p>
  );
}
