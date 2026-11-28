const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function CalculatorFinancialSummary({ vendor, months = 12, projectedCost, projected24, refundableDeposit, monthOneCash }: {
  vendor: string;
  months?: 12 | 24;
  projectedCost: number;
  projected24?: number;
  refundableDeposit: number;
  monthOneCash: number;
}) {
  return (
    <article className="min-w-0 rounded-xl border border-emerald-300/25 bg-slate-950/70 p-4" data-financial-summary={vendor}>
      <h4 className="text-lg font-bold text-white">{vendor}</h4>
      <dl className="mt-4 grid min-w-0 gap-4">
        <div className="min-w-0">
          <dt className="text-sm font-semibold text-slate-300">{projected24 === undefined ? `Projected ${months}-Month Cost` : 'Projected 12–24 Month Cost'}</dt>
          <dd className="mt-1 break-words text-2xl font-black text-emerald-200" data-projected-cost={projectedCost}>
            {currency.format(projectedCost)}{projected24 !== undefined && <span className="text-sm font-medium text-slate-400"> / 12 mo</span>}
          </dd>
          {projected24 !== undefined && <dd className="mt-1 break-words text-base font-bold text-white" data-projected-cost-24={projected24}>{currency.format(projected24)} <span className="text-sm font-medium text-slate-400">/ 24 mo</span></dd>}
          <dd className="mt-1 text-sm text-slate-400">Modeled service charges; excludes refundable cash.</dd>
        </div>
        <div className="min-w-0 border-t border-slate-800 pt-3">
          <dt className="text-sm font-semibold text-slate-300">Refundable Security Deposit</dt>
          <dd className="mt-1 break-words text-xl font-bold text-blue-200" data-refundable-deposit={refundableDeposit}>{currency.format(refundableDeposit)}</dd>
          <dd className="mt-1 text-sm text-slate-400">Held cash; subject to final liabilities and refund terms.</dd>
        </div>
        <div className="min-w-0 border-t border-slate-800 pt-3">
          <dt className="text-sm font-semibold text-slate-300">Month-1 Cash Outlay</dt>
          <dd className="mt-1 break-words text-xl font-bold text-amber-200" data-month-one-cash={monthOneCash}>{currency.format(monthOneCash)}</dd>
          <dd className="mt-1 text-sm text-slate-400">First-month modeled charges plus setup, if modeled, and deposit. Excludes payroll funding.</dd>
        </div>
      </dl>
    </article>
  );
}
