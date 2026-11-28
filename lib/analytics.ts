export const STACK_EVALIFY_TRACK_EVENT = 'stackevalify:track';

export type AnalyticsPayload = Record<string, string | number | boolean> & {
  event: string;
  path: string;
};

type Gtag = (command: 'config' | 'event' | 'js', target: string | Date, parameters?: Record<string, unknown>) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    stackEvalifyEvents?: AnalyticsPayload[];
  }
}

export function isGaMeasurementId(value: string) {
  return /^G-[A-Z0-9]+$/.test(value);
}

const configuredMeasurementId = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? '';
export const GA_MEASUREMENT_ID = isGaMeasurementId(configuredMeasurementId) ? configuredMeasurementId : '';
const forwardedEvents = new WeakSet<AnalyticsPayload>();

export function trackAnalyticsEvent(payload: AnalyticsPayload) {
  if (typeof window === 'undefined') return;

  window.stackEvalifyEvents = [...(window.stackEvalifyEvents ?? []), payload].slice(-100);
  window.dispatchEvent(new CustomEvent<AnalyticsPayload>(STACK_EVALIFY_TRACK_EVENT, { detail: payload }));
}

export function ensureGtagQueue() {
  if (typeof window === 'undefined') return;

  window.dataLayer ??= [];
  window.gtag ??= (...args) => {
    window.dataLayer?.push(args);
  };
}

export function forwardAnalyticsEventToGa4(payload: AnalyticsPayload) {
  if (typeof window === 'undefined' || !window.gtag || forwardedEvents.has(payload)) return;

  const { event, ...parameters } = payload;
  const referrer = typeof document !== 'undefined' && document.referrer ? new URL(document.referrer) : null;
  window.gtag('event', event, {
    ...parameters,
    page_location: `${window.location.origin}${window.location.pathname}`,
    page_referrer: referrer ? `${referrer.origin}${referrer.pathname}` : '',
  });
  forwardedEvents.add(payload);
}

// Record completed edits rather than every keystroke or slider tick. Never send
// entered headcount, salary, rates, deposits, totals, or shared URL parameters.
export function createCalculatorEngagementTracker(
  calculator: 'tco' | 'eor',
  path: string,
  emit: (payload: AnalyticsPayload) => void = trackAnalyticsEvent,
  delayMs = 600,
) {
  type Value = number | boolean;
  type Metadata = Record<string, string | number | boolean>;
  const pending = new Map<string, { initial: Value; latest: Value; timer: ReturnType<typeof setTimeout>; payload: AnalyticsPayload }>();
  const commit = (key: string) => {
    const edit = pending.get(key);
    if (!edit) return;
    clearTimeout(edit.timer);
    pending.delete(key);
    if (edit.initial !== edit.latest) emit(edit.payload);
  };
  const flush = () => [...pending.keys()].forEach(commit);
  return {
    change(field: string, previous: Value, next: Value, metadata: Metadata = {}) {
      if (previous === next) return;
      const key = `${metadata.vendor ?? ''}:${field}`;
      const existing = pending.get(key);
      if (existing) clearTimeout(existing.timer);
      const payload = { event: field === 'depositMonths' || field === 'fxSpreadPercent' || field === 'refundableDeposit' ? 'calculator_negotiation_change' : 'calculator_input_change', path, calculator, field, ...metadata };
      pending.set(key, { initial: existing?.initial ?? previous, latest: next, payload, timer: setTimeout(() => commit(key), delayMs) });
    },
    action(event: string, metadata: Metadata = {}) {
      flush();
      emit({ event, path, calculator, ...metadata });
    },
    flush,
  };
}
