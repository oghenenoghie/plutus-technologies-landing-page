import { NG_2026_1 } from "./ng-2026-1";

/** Kobo throughout, as the ledger stores money. */
export type PayslipKobo = {
  gross: number;
  pensionEmployee: number;
  pensionEmployer: number;
  nhf: number;
  paye: number;
  net: number;
};

/** Tax on a year's chargeable income (naira), band by band. */
export function annualPaye(chargeable: number): number {
  let left = Math.max(0, chargeable);
  let tax = 0;
  for (const band of NG_2026_1.paye.bands) {
    const slice = band.width === null ? left : Math.min(left, band.width);
    tax += slice * band.rate;
    left -= slice;
    if (left <= 0) break;
  }
  return tax;
}

/**
 * One month's payslip for someone paid the same every month of 2026, on a 50/30/20 split of basic,
 * housing and transport (so pension applies to the whole of gross, and NHF to half of it).
 */
export function monthlyPayslip(monthlyGross: number, annualRent: number): PayslipKobo {
  const { pension, nhf, rentRelief } = NG_2026_1;
  const year = monthlyGross * 12;
  const relief = Math.min(annualRent * rentRelief.rate, rentRelief.cap);
  const chargeable = year - year * pension.employeeRate - year * 0.5 * nhf.rate - relief;
  const k = (naira: number) => Math.round(naira * 100);

  const gross = k(monthlyGross);
  const pensionEmployee = k(monthlyGross * pension.employeeRate);
  const nhfAmount = k(monthlyGross * 0.5 * nhf.rate);
  const paye = k(annualPaye(chargeable) / 12);
  return {
    gross,
    pensionEmployee,
    pensionEmployer: k(monthlyGross * pension.employerRate),
    nhf: nhfAmount,
    paye,
    net: gross - pensionEmployee - nhfAmount - paye,
  };
}
