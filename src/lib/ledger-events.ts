import type { JournalLine } from "./compliance/invoice";
import { NG_2026_1 } from "./compliance/ng-2026-1";
import { monthlyPayslip } from "./compliance/pay-run";
import { formatNaira } from "./money";

/**
 * Four things that happen in a business, and the journal Plutus posts for each. Shown in the home
 * page hero. Sample figures; the accounts and the shape of each journal follow plutus-hr-system
 * (20 December 2026): domain/accounting/numbering.py for account numbers, domain/payroll/postings.py
 * and services/statutory_liability.py for the pay run, domain/inventory/accounting.py for the goods
 * receipt and services/expenses.py for the claim.
 */
export type LedgerEvent = {
  id: string;
  /** Tab label. */
  area: string;
  title: string;
  detail: string;
  lines: JournalLine[];
  /** Other places in Plutus the same event shows up. */
  also: string[];
};

const dr = (code: string, account: string, amount: number): JournalLine => ({ side: "Dr", code, account, amount });
const cr = (code: string, account: string, amount: number): JournalLine => ({ side: "Cr", code, account, amount });

const INVOICE = { net: 2_400_000 };
const vat = INVOICE.net * NG_2026_1.vat.rate;

const STAFF = { count: 12, monthlyGross: 500_000, annualRent: 1_200_000 };
const slip = monthlyPayslip(STAFF.monthlyGross, STAFF.annualRent);
const run = (kobo: number) => (kobo * STAFF.count) / 100;
/** NSITF is 1% of the month's payroll, paid by the employer. */
const nsitf = run(slip.gross) * 0.01;

const RECEIPT = { cartons: 200, cost: 9_000 };
const received = RECEIPT.cartons * RECEIPT.cost;

const CLAIM = 85_000;

export const LEDGER_EVENTS: LedgerEvent[] = [
  {
    id: "invoice",
    area: "Accounting",
    title: "You invoice a customer",
    detail: `${formatNaira(INVOICE.net)} of services, plus ${formatNaira(vat)} VAT`,
    lines: [
      dr("1200", "Accounts receivable", INVOICE.net + vat),
      cr("4000", "Revenue", INVOICE.net),
      cr("2210", "VAT payable", vat),
    ],
    also: ["Counted in the VAT report", "Listed in aged receivables until it is paid"],
  },
  {
    id: "pay-run",
    area: "Payroll",
    title: "You pay your team",
    detail: `${STAFF.count} people on ${formatNaira(STAFF.monthlyGross)} a month`,
    lines: [
      dr("6010", "Gross pay", run(slip.gross)),
      dr("6020", "Employer pension", run(slip.pensionEmployer)),
      dr("6030", "NSITF expense", nsitf),
      cr("2110", "Net pay payable", run(slip.net)),
      cr("2120", "PAYE payable", run(slip.paye)),
      cr("2130", "Pension payable", run(slip.pensionEmployee + slip.pensionEmployer)),
      cr("2140", "NHF payable", run(slip.nhf)),
      cr("2150", "NSITF payable", nsitf),
    ],
    also: ["Payslips ready in self-service", "Each remittance listed with its due date"],
  },
  {
    id: "goods-receipt",
    area: "Inventory",
    title: "Goods arrive at the store",
    detail: `${RECEIPT.cartons} cartons at ${formatNaira(RECEIPT.cost)} each`,
    lines: [dr("1400", "Inventory", received), cr("2010", "Goods received, not invoiced", received)],
    also: ["Stock on hand and average cost updated", "The vendor's bill clears this receipt when it comes"],
  },
  {
    id: "expense-claim",
    area: "HR",
    title: "You approve an expense claim",
    detail: `${formatNaira(CLAIM)} of travel, claimed from self-service`,
    lines: [dr("6200", "Travel", CLAIM), cr("2180", "Owed to employees", CLAIM)],
    also: ["Checked against the category's policy limit", "The employee sees the decision in My Workspace"],
  },
];
