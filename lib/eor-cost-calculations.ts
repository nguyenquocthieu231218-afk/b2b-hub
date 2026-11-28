import type { EorCostCalculatorConfig, EorCostVendorConfig } from './eor-cost-calculator';

export type CalculatorInputs = EorCostCalculatorConfig['defaultInputs'];

export type VendorEstimate = {
  managementMonthly: number;
  management12: number;
  management24: number;
  fxMonthly: number;
  fx12: number;
  fx24: number;
  service12: number;
  service24: number;
  refundableDeposit: number;
  monthOneCash: number;
};

export function estimateVendor(inputs: CalculatorInputs, vendor: EorCostVendorConfig, depositOverride?: number): VendorEstimate {
  const managementMonthly = (
    inputs.eorEmployees * vendor.eorMonthlyFee
    + inputs.contractors * vendor.contractorMonthlyFee
  );
  const fxMonthly = inputs.eorEmployees * inputs.averageMonthlySalary * (inputs.fxSpreadPercent / 100);
  const depositBase = vendor.depositModel === 'salary-plus-fee'
    ? inputs.averageMonthlySalary + vendor.eorMonthlyFee
    : inputs.averageMonthlySalary;
  const refundableDeposit = depositOverride ?? inputs.eorEmployees * depositBase;

  return {
    managementMonthly,
    management12: managementMonthly * 12,
    management24: managementMonthly * 24,
    fxMonthly,
    fx12: fxMonthly * 12,
    fx24: fxMonthly * 24,
    service12: (managementMonthly + fxMonthly) * 12,
    service24: (managementMonthly + fxMonthly) * 24,
    refundableDeposit,
    monthOneCash: managementMonthly + fxMonthly + refundableDeposit,
  };
}
