export default function CalculatorAssumptions({ sourceCheckedAt, sources = [] }: {
  sourceCheckedAt: string;
  sources?: readonly { label: string; url: string }[];
}) {
  const sourceProps = { target: '_blank', rel: 'nofollow noopener noreferrer', 'data-track': 'outbound-source' } as const;
  return (
    <aside className="min-w-0 rounded-xl border border-blue-400/25 bg-blue-400/5 p-5 text-sm leading-relaxed text-slate-300" data-assumption-source-note>
      <p><strong className="text-white">Last Verified (rate-card baseline):</strong> <time dateTime={sourceCheckedAt}>{sourceCheckedAt}</time>. Public starting prices are reference points; use your signed country schedule and order form.</p>
      <p className="mt-3">FX spreads, renewal percentages and deposit proxies are editable assumptions, not universal vendor terms.</p>
      <details className="mt-3">
        <summary className="cursor-pointer font-semibold text-blue-200">Assumptions, sources and statutory scope</summary>
      <p className="mt-3"><strong className="text-white">Editable scenarios:</strong> A 1.5%, 2% or 3% spread is a sensitivity input applied only to the payment volume described below. Verify invoice currency, rate timing, employer costs and refund conditions before approval.</p>
      <p className="mt-3"><strong className="text-white">Deposit reference:</strong> <a {...sourceProps} className="text-blue-200 underline underline-offset-4" href="https://help.letsdeel.com/hc/en-gb/articles/15574494993297-About-EOR-Deposit-Calculations">Deel deposit and final-invoice settlement guidance</a> (Last Verified: <time dateTime="2026-11-22">2026-11-22</time>). Other vendors&apos; signed terms may differ.</p>
      <p className="mt-3"><strong className="text-white">Germany scope note:</strong> <a {...sourceProps} className="text-blue-200 underline underline-offset-4" href="https://www.gesetze-im-internet.de/a_g/__1.html">AÜG §1(1b)</a> generally limits covered temporary-agency assignments of the same worker to the same hirer to 18 consecutive months, with statutory and collective-agreement exceptions. This is not a blanket limit for every EOR arrangement and does not change this calculator&apos;s arithmetic. Last Verified: <time dateTime="2026-11-22">2026-11-22</time>; obtain country-specific advice.</p>
      {sources.length > 0 && (
        <details className="mt-3">
          <summary className="cursor-pointer font-semibold text-blue-200">Baseline sources</summary>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            {sources.map((source) => <li key={source.url} className="break-words"><a {...sourceProps} className="text-blue-200 underline underline-offset-4" href={source.url}>{source.label}</a></li>)}
          </ul>
        </details>
      )}
      </details>
    </aside>
  );
}
