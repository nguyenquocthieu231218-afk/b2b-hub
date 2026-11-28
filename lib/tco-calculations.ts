import type { TcoComparisonConfig, TcoHeadcountKey, TcoVendorConfig } from './tco-configs';

export type WorkforceInputs = TcoComparisonConfig['defaultWorkforce'];

export type DurationMonths = 12 | 24;

export type VendorScenario = {
  usPayrollPerEmployee: number;
  eorPerEmployee: number;
  contractorPerWorker: number;
  corePlatformPerEmployee: number;
  itManagementPerEmployee: number;
  basePlatformFee: number;
  implementationFee: number;
  waiveImplementation: boolean;
  fxSpreadPercent: number;
  renewalUpliftPercent: number;
  depositMonths: number;
};

export type VendorEstimate = {
  advertised12: number;
  yearOne: number;
  yearTwo: number;
  total24: number;
  delta24: number;
  cashFlowDeposit: number;
  peakCashRequirement: number;
};

export type ChartEstimate = {
  advertised: number;
  hiddenOutlay: number;
  totalCash: number;
};

export type CfoCostBreakdown = {
  advertisedBaseFee: number;
  securityDeposit: number;
  fxSpread: number;
  additionalFees: number;
  projectedCost: number;
  totalOutlay: number;
};

export function chartEstimate(estimate: VendorEstimate, durationMonths: DurationMonths): ChartEstimate {
  const advertised = estimate.advertised12 * (durationMonths / 12);
  const serviceInvoice = durationMonths === 12 ? estimate.yearOne : estimate.total24;
  const hiddenOutlay = Math.max(0, serviceInvoice - advertised) + estimate.cashFlowDeposit;
  return { advertised, hiddenOutlay, totalCash: advertised + hiddenOutlay };
}

export function cfoCostBreakdown(
  workforce: WorkforceInputs,
  scenario: VendorScenario,
  estimate: VendorEstimate,
  durationMonths: DurationMonths,
): CfoCostBreakdown {
  const advertisedBaseFee = estimate.advertised12 * (durationMonths / 12);
  const serviceInvoice = durationMonths === 12 ? estimate.yearOne : estimate.total24;
  const fxEligibleMonthly = (
    workforce.eorEmployees * workforce.eorMonthlyGrossSalary
    + workforce.contractors * workforce.contractorAverageMonthlyInvoice
  );
  const fxSpread = fxEligibleMonthly * (scenario.fxSpreadPercent / 100) * durationMonths;
  const additionalFees = Math.max(0, serviceInvoice - advertisedBaseFee - fxSpread);

  return {
    advertisedBaseFee,
    securityDeposit: estimate.cashFlowDeposit,
    fxSpread,
    additionalFees,
    projectedCost: serviceInvoice,
    totalOutlay: serviceInvoice + estimate.cashFlowDeposit,
  };
}

export function scopedHeadcount(workforce: WorkforceInputs, scopes: readonly TcoHeadcountKey[]) {
  return scopes.reduce((total, scope) => total + workforce[scope], 0);
}

export function estimateVendor(
  workforce: WorkforceInputs,
  vendor: TcoVendorConfig,
  scenario: VendorScenario,
): VendorEstimate {
  const workerServiceMonthly = (
    workforce.usEmployees * scenario.usPayrollPerEmployee
    + workforce.eorEmployees * scenario.eorPerEmployee
    + workforce.contractors * scenario.contractorPerWorker
  );
  const coreMonthly = scopedHeadcount(workforce, vendor.rates.corePlatformScopes) * scenario.corePlatformPerEmployee;
  const itMonthly = scopedHeadcount(workforce, vendor.rates.itManagementScopes) * scenario.itManagementPerEmployee;
  const recurringMonthly = workerServiceMonthly + coreMonthly + itMonthly;
  const fxEligibleMonthly = (
    workforce.eorEmployees * workforce.eorMonthlyGrossSalary
    + workforce.contractors * workforce.contractorAverageMonthlyInvoice
  );
  const fxMonthly = fxEligibleMonthly * (scenario.fxSpreadPercent / 100);
  const implementation = scenario.waiveImplementation ? 0 : scenario.implementationFee;
  const advertised12 = recurringMonthly * 12;
  const yearOne = (recurringMonthly + scenario.basePlatformFee + fxMonthly) * 12 + implementation;
  const yearTwo = (
    (recurringMonthly + scenario.basePlatformFee) * (1 + scenario.renewalUpliftPercent / 100)
    + fxMonthly
  ) * 12;
  const total24 = yearOne + yearTwo;
  const cashFlowDeposit = workforce.eorEmployees * workforce.eorMonthlyGrossSalary * scenario.depositMonths;

  return {
    advertised12,
    yearOne,
    yearTwo,
    total24,
    delta24: total24 - advertised12 * 2,
    cashFlowDeposit,
    peakCashRequirement: total24 + cashFlowDeposit,
  };
}

export function monthOneCashRequired(
  workforce: WorkforceInputs,
  vendor: TcoVendorConfig,
  scenario: VendorScenario,
  estimate: VendorEstimate,
) {
  const workerServiceMonthly = (
    workforce.usEmployees * scenario.usPayrollPerEmployee
    + workforce.eorEmployees * scenario.eorPerEmployee
    + workforce.contractors * scenario.contractorPerWorker
  );
  const coreMonthly = scopedHeadcount(workforce, vendor.rates.corePlatformScopes) * scenario.corePlatformPerEmployee;
  const itMonthly = scopedHeadcount(workforce, vendor.rates.itManagementScopes) * scenario.itManagementPerEmployee;
  const fxEligibleMonthly = (
    workforce.eorEmployees * workforce.eorMonthlyGrossSalary
    + workforce.contractors * workforce.contractorAverageMonthlyInvoice
  );
  const fxMonthly = fxEligibleMonthly * (scenario.fxSpreadPercent / 100);
  const implementation = scenario.waiveImplementation ? 0 : scenario.implementationFee;

  return workerServiceMonthly
    + coreMonthly
    + itMonthly
    + scenario.basePlatformFee
    + fxMonthly
    + implementation
    + estimate.cashFlowDeposit;
}
