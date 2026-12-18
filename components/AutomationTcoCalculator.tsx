'use client';

import { useMemo, useState } from 'react';
import {
  AUTOMATION_SOURCES,
  MAKE_BASE_RATES_PER_1K,
  OVERAGE_MULTIPLIERS,
  ZAPIER_TIERS,
} from '@/lib/zapier-vs-make-tco';

function formatUsd(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function AutomationTcoCalculator() {
  const [monthlyTasks, setMonthlyTasks] = useState(5000);
  const [requiresTeamSeats, setRequiresTeamSeats] = useState(true);
  const [billingCycle, setBillingCycle] = useState<'annual' | 'monthly'>('annual');
  const [overagePercent, setOveragePercent] = useState(10);

  const model = useMemo(() => {
    const overageVolume = Math.round((monthlyTasks * overagePercent) / 100);

    // Zapier base tier matching monthlyTasks (capped to 10k published reference tiers)
    const zapierTier =
      ZAPIER_TIERS.find((t) => t.tasks >= monthlyTasks) ?? ZAPIER_TIERS[ZAPIER_TIERS.length - 1];

    const zapierBaseMonthly = requiresTeamSeats
      ? billingCycle === 'annual'
        ? (zapierTier.teamAnnual ?? 69)
        : (zapierTier.teamMonthly ?? 103.5)
      : billingCycle === 'annual'
        ? zapierTier.proAnnual
        : zapierTier.proMonthly;

    const zapierUnitRate = zapierBaseMonthly / zapierTier.tasks;
    const zapierOverageMultiplier =
      billingCycle === 'annual'
        ? OVERAGE_MULTIPLIERS.zapierAnnual
        : OVERAGE_MULTIPLIERS.zapierMonthly;
    const zapierOverageMonthly = overageVolume * zapierUnitRate * zapierOverageMultiplier;
    const zapierTotalMonthly = zapierBaseMonthly + zapierOverageMonthly;
    const zapier12Month = zapierTotalMonthly * 12;

    // Make credit model (1 credit per standard action, billed in 1k blocks)
    const makeRatePer1k = requiresTeamSeats
      ? MAKE_BASE_RATES_PER_1K.teams
      : MAKE_BASE_RATES_PER_1K.pro;
    const makeBlocks = Math.max(10, Math.ceil(monthlyTasks / 1000));
    const makeBaseMonthly = makeBlocks * makeRatePer1k;
    const makeOverageBlocks = Math.ceil(overageVolume / 1000);
    const makeOverageMonthly =
      makeOverageBlocks * makeRatePer1k * OVERAGE_MULTIPLIERS.makeExtraCredit;
    const makeTotalMonthly = makeBaseMonthly + makeOverageMonthly;
    const make12Month = makeTotalMonthly * 12;

    const spread = zapier12Month - make12Month;

    return {
      zapierTierTasks: zapierTier.tasks,
      zapierBaseMonthly,
      zapierOverageMonthly,
      zapier12Month,
      makeBlocks,
      makeBaseMonthly,
      makeOverageMonthly,
      make12Month,
      spread,
    };
  }, [monthlyTasks, requiresTeamSeats, billingCycle, overagePercent]);

  return (
    <div className="my-8 rounded-2xl border border-slate-700/80 bg-slate-900 p-6 text-slate-100">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">
            Interactive 12-Month Automation TCO Model
          </h3>
          <p className="text-sm text-slate-400">
            Base-price subtotal comparison using published unit rates (USD). Excludes tax, VAT,
            custom enterprise apps, and implementation labor.
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-slate-700 bg-slate-950 p-1 text-xs">
          <button
            type="button"
            onClick={() => setBillingCycle('annual')}
            className={`rounded-md px-3 py-1.5 font-medium transition ${
              billingCycle === 'annual'
                ? 'bg-slate-800 text-slate-100'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Annual equivalent
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle('monthly')}
            className={`rounded-md px-3 py-1.5 font-medium transition ${
              billingCycle === 'monthly'
                ? 'bg-slate-800 text-slate-100'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Monthly billing
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          <label className="block">
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-slate-300">Monthly tasks / credits</span>
              <span className="font-semibold text-slate-100">
                {monthlyTasks.toLocaleString('en-US')} / mo
              </span>
            </div>
            <input
              type="range"
              min={750}
              max={10000}
              step={250}
              value={monthlyTasks}
              onChange={(e) => setMonthlyTasks(Number(e.target.value))}
              className="w-full accent-indigo-400"
            />
          </label>

          <label className="block">
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-slate-300">Unexpected monthly overage spike</span>
              <span className="font-semibold text-slate-100">{overagePercent}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={50}
              step={5}
              value={overagePercent}
              onChange={(e) => setOveragePercent(Number(e.target.value))}
              className="w-full accent-indigo-400"
            />
          </label>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-800 bg-slate-950 p-3 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={requiresTeamSeats}
              onChange={(e) => setRequiresTeamSeats(e.target.checked)}
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 accent-indigo-400"
            />
            <span>Require team collaboration / shared connections (Zapier Team vs. Make Teams)</span>
          </label>
        </div>

        <div className="grid gap-3">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-300">Zapier (Modeled 12-mo)</span>
              <span className="text-xs text-slate-400">
                {model.zapierTierTasks.toLocaleString('en-US')} task tier
              </span>
            </div>
            <div className="mt-1 text-2xl font-bold text-slate-100">
              {formatUsd(model.zapier12Month)}
            </div>
            <div className="mt-1 text-xs text-slate-400">
              Base: {formatUsd(model.zapierBaseMonthly)}/mo · Overage est.:{' '}
              {formatUsd(model.zapierOverageMonthly)}/mo
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-300">Make (Modeled 12-mo)</span>
              <span className="text-xs text-slate-400">
                {model.makeBlocks.toLocaleString('en-US')}k credits/mo
              </span>
            </div>
            <div className="mt-1 text-2xl font-bold text-slate-100">
              {formatUsd(model.make12Month)}
            </div>
            <div className="mt-1 text-xs text-slate-400">
              Base: {formatUsd(model.makeBaseMonthly)}/mo · Extra credits est.:{' '}
              {formatUsd(model.makeOverageMonthly)}/mo
            </div>
          </div>

          <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/20 p-3 text-sm text-indigo-200">
            Modeled 12-month spread:{' '}
            <strong className="text-indigo-100">
              {model.spread >= 0
                ? `Zapier is ${formatUsd(model.spread)} higher`
                : `Make is ${formatUsd(Math.abs(model.spread))} higher`}
            </strong>{' '}
            (illustrative base-price subtotal — verify exact quote before signing).
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-slate-800 pt-4 text-xs text-slate-400">
        <span className="font-medium text-slate-300">Primary sources:</span>{' '}
        {AUTOMATION_SOURCES.map((src, idx) => (
          <span key={src.id}>
            <a
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-slate-600 hover:text-slate-200"
            >
              {src.label}
            </a>{' '}
            (verified {src.verifiedAt}){idx < AUTOMATION_SOURCES.length - 1 ? ' · ' : ''}
          </span>
        ))}
      </div>
    </div>
  );
}