import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

// Transpile the actual pure calculation modules, with no browser or framework mocks.
async function loadTs(file) {
  const source = await readFile(new URL(file, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext } });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
}
const tco = await loadTs('../lib/tco-calculations.ts');
const eor = await loadTs('../lib/eor-cost-calculations.ts');
const analytics = await loadTs('../lib/analytics.ts');
const affiliate = await loadTs('../lib/affiliate-links.ts');

const workforce = { usEmployees: 0, eorEmployees: 5, contractors: 0, eorMonthlyGrossSalary: 1000, contractorAverageMonthlyInvoice: 0 };
const scenario = { usPayrollPerEmployee: 0, eorPerEmployee: 599, contractorPerWorker: 0, corePlatformPerEmployee: 0, itManagementPerEmployee: 0, basePlatformFee: 0, implementationFee: 0, waiveImplementation: false, fxSpreadPercent: 0, renewalUpliftPercent: 0, depositMonths: 1 };
const vendor = { rates: { corePlatformScopes: [], itManagementScopes: [] } };
const eorInputs = { eorEmployees: 5, contractors: 0, averageMonthlySalary: 1000, fxSpreadPercent: 0 };
const eorVendor = { eorMonthlyFee: 599, contractorMonthlyFee: 0, depositModel: 'salary-only' };

test('Case A: TCO cost $35,940; deposit $5,000; month-one cash $7,995', () => {
  const estimate = tco.estimateVendor(workforce, vendor, scenario);
  const breakdown = tco.cfoCostBreakdown(workforce, scenario, estimate, 12);
  assert.equal(estimate.yearOne, 35940);
  assert.equal(estimate.total24, 71880);
  assert.equal(estimate.cashFlowDeposit, 5000);
  assert.equal(tco.monthOneCashRequired(workforce, vendor, scenario, estimate), 7995);
  assert.equal(breakdown.projectedCost, 35940);
  assert.equal(breakdown.totalOutlay, 40940, 'Gross held cash is not net lifecycle cost');
  assert.equal(tco.chartEstimate(estimate, 12).totalCash, 40940);
  const waived = tco.estimateVendor(workforce, vendor, { ...scenario, depositMonths: 0 });
  assert.equal(waived.yearOne, estimate.yearOne, 'Deposit terms must not change service cost');
});

test('Case A: EOR default salary-only proxy and quoted override give the same separated outputs', () => {
  for (const estimate of [eor.estimateVendor(eorInputs, eorVendor), eor.estimateVendor(eorInputs, { ...eorVendor, depositModel: 'salary-plus-fee' }, 5000)]) {
    assert.equal(estimate.service12, 35940);
    assert.equal(estimate.service24, 71880);
    assert.equal(estimate.refundableDeposit, 5000);
    assert.equal(estimate.monthOneCash, 7995);
  }
});

test('EOR retains its original salary-plus-fee proxy until a quote overrides it, including a zero deposit', () => {
  const withFees = { ...eorVendor, depositModel: 'salary-plus-fee' };
  assert.equal(eor.estimateVendor(eorInputs, withFees).refundableDeposit, 7995);
  const waived = eor.estimateVendor(eorInputs, withFees, 0);
  assert.equal(waived.refundableDeposit, 0);
  assert.equal(waived.monthOneCash, 2995);
  assert.equal(waived.service12, 35940);
});

test('Case B: final billing already included in projection uses the held deposit once', () => {
  for (const [cost, deposit] of [
    [tco.estimateVendor(workforce, vendor, scenario).yearOne, 5000],
    [eor.estimateVendor(eorInputs, eorVendor, 5000).service12, 5000],
  ]) {
    for (const finalInvoice of [2995, 5000, 7000]) {
      const priorInvoices = cost - finalInvoice;
      const appliedDeposit = Math.min(deposit, finalInvoice);
      const finalCashPayment = finalInvoice - appliedDeposit;
      const returnedDeposit = deposit - appliedDeposit;
      assert.equal(deposit + priorInvoices + finalCashPayment - returnedDeposit, 35940);
    }
    // If offboarding is an extra $5,000 outside the projection, add that bill once.
    assert.equal(deposit + cost + (5000 - deposit), 40940);
  }
});

test('FX, setup, waivers and renewal retain the original arithmetic', () => {
  const terms = { ...scenario, fxSpreadPercent: 2, implementationFee: 1000, renewalUpliftPercent: 10 };
  const estimate = tco.estimateVendor(workforce, vendor, terms);
  assert.equal(estimate.yearOne, 38140);
  assert.equal(estimate.yearTwo.toFixed(2), '40734.00');
  assert.equal(estimate.total24.toFixed(2), '78874.00');
  assert.equal(tco.monthOneCashRequired(workforce, vendor, terms, estimate), 9095);
  const waivedTerms = { ...terms, waiveImplementation: true };
  const waived = tco.estimateVendor(workforce, vendor, waivedTerms);
  assert.equal(waived.yearOne, 37140);
  assert.equal(tco.monthOneCashRequired(workforce, vendor, waivedTerms, waived), 8095);
});

test('typing and slider bursts emit one committed change without financial input values', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const events = [];
  const tracker = analytics.createCalculatorEngagementTracker('tco', '/deel-vs-remote', event => events.push(event));
  tracker.change('eorEmployees', 5, 1);
  tracker.change('eorEmployees', 1, 12);
  tracker.change('eorEmployees', 12, 123);
  t.mock.timers.tick(599);
  assert.equal(events.length, 0);
  t.mock.timers.tick(1);
  assert.deepEqual(events, [{ event: 'calculator_input_change', path: '/deel-vs-remote', calculator: 'tco', field: 'eorEmployees' }]);
  tracker.change('fxSpreadPercent', 1.5, 2, { vendor: 'deel' });
  tracker.change('fxSpreadPercent', 2, 3, { vendor: 'deel' });
  t.mock.timers.tick(600);
  assert.equal(events.length, 2);
  assert.equal(events[1].event, 'calculator_negotiation_change');
  assert(!('value' in events[1]));
});

test('unchanged values and edits reverted before commit emit nothing', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const events = [];
  const tracker = analytics.createCalculatorEngagementTracker('eor', '/eor-cost-calculator', event => events.push(event));
  tracker.change('eorEmployees', 5, 5);
  tracker.change('eorEmployees', 5, 51);
  tracker.change('eorEmployees', 51, 5);
  t.mock.timers.tick(600);
  assert.equal(events.length, 0);
});

test('exports flush pending edits once; different vendor edits do not cancel each other', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const events = [];
  const tracker = analytics.createCalculatorEngagementTracker('tco', '/deel-vs-remote', event => events.push(event));
  tracker.change('depositMonths', 1, 0, { vendor: 'deel' });
  tracker.change('depositMonths', 1, 2, { vendor: 'remote' });
  tracker.action('calculator_export_csv', { months: 12 });
  tracker.flush();
  t.mock.timers.tick(1000);
  assert.equal(events.length, 3);
  assert.equal(events[0].vendor, 'deel');
  assert.equal(events[1].vendor, 'remote');
  assert.equal(events[2].event, 'calculator_export_csv');
});

test('GA4 accepts Measurement IDs and rejects a numeric Stream ID', () => {
  assert(analytics.isGaMeasurementId('G-ABC123XYZ'));
  assert(!analytics.isGaMeasurementId('16379194521'));
  assert(!analytics.isGaMeasurementId('G-'));
});

test('GA4 forwarding is once per event object and omits calculator query state', () => {
  const previousWindow = globalThis.window;
  const calls = [];
  globalThis.window = { location: { origin: 'https://stackevalify.com', pathname: '/deel-vs-remote', search: '?salary=5000&eor=5' }, gtag: (...args) => calls.push(args) };
  try {
    const payload = { event: 'outbound_vendor_click', path: '/deel-vs-remote', vendor: 'deel' };
    analytics.forwardAnalyticsEventToGa4(payload);
    analytics.forwardAnalyticsEventToGa4(payload);
    assert.equal(calls.length, 1);
    assert.equal(calls[0][1], 'outbound_vendor_click');
    assert.equal(calls[0][2].page_location, 'https://stackevalify.com/deel-vs-remote');
  } finally {
    globalThis.window = previousWindow;
  }
});

test('all measured vendors are pre-approval, with nofollow noopener and official destinations', () => {
  for (const key of affiliate.measuredAffiliateVendors) {
    assert.equal(affiliate.getAffiliateLink(key).isPartnerActive, false);
    assert.equal(affiliate.getAffiliateLinkRel(key), 'nofollow noopener');
    assert.equal(new URL(affiliate.getAffiliateLink(key).destinationUrl).protocol, 'https:');
    assert(affiliate.getAffiliateCtaHref(key, '/deel-vs-remote', true).startsWith(`/go/${key}?source=`));
  }
  assert.equal(affiliate.getAffiliateLink('not-a-vendor'), undefined);
});
