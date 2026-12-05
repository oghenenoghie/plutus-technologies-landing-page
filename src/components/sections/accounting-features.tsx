import { SectionHead, sectionClass } from "@/components/section-head";
import { cn } from "@/lib/utils";

// The Accounts screens in plutus-hr-system-frontend and the API behind them (plutus-hr-system), both on main
// as of 5 December 2026. Desktop runs the same screens (desktop_plutus_hr-frontend and -backend main).
const FEATURES = [
  [
    "General ledger",
    "Journals on a chart of accounts you control, with header accounts that group others. The trial balance is shown as at any date, grouped by account type, with a check that debits equal credits.",
  ],
  [
    "Journal approval and reversal",
    "A manual journal reaches the books only when someone other than its maker approves it. An approved journal is reversed from the ledger with a reason, never deleted.",
  ],
  [
    "Categories and posting accounts",
    "Income and expenditure categories in your own words, each tied to an account. Expense claims are filed under the same categories, with a policy limit per category.",
  ],
  [
    "Customers and invoices",
    "Invoices, including recurring ones, with each receipt recorded as it arrives, part payments included. A receipt is reversed, not deleted, if it was wrong.",
  ],
  [
    "Vendors and bills",
    "Bills with input VAT and withholding tax, linked to goods receipts. Pay in part, keep the vendor's papers on the bill, or cancel and reverse an approved one.",
  ],
  [
    "Direct receipts and expenditure",
    "Money received without an invoice, or spent without a bill, posted at once to cash or the bank against a category. Receipts that carry VAT count in the VAT report.",
  ],
  [
    "Bank reconciliation",
    "Statements imported from CSV or Excel, lines matched one-to-one or split across entries, and bank charges posted as audited adjustments. A statement period locks once every line is matched.",
  ],
  [
    "Payroll reconciliation",
    "Salary payments on the bank statement allocated to payslips, so you can see who was paid in full, in part or not yet, with an exception queue and an audit history.",
  ],
  [
    "Financial statements",
    "Profit and loss for the company or one department, balance sheet, aged payables and receivables, and the monthly VAT report, straight from the ledger.",
  ],
  [
    "Fixed assets and budgets",
    "A fixed asset register in the same books, and budgets compared with actual ledger activity by accounting date and by department.",
  ],
  [
    "Month-end and year-end close",
    "Close each month once it is reviewed; reopening needs a reason, which is kept. The year-end close moves the year's profit to retained earnings in one journal.",
  ],
  [
    "Audit trail and segregation of duties",
    "Every change logged, filtered by who did it and when. A report lists each transaction where one login took two steps that should be split between two people.",
  ],
] as const;

export function AccountingFeatures() {
  return (
    <section aria-labelledby="accounting-features-title" className={sectionClass}>
      <div className="wrap">
        <SectionHead eyebrow="Ledger core" id="accounting-features-title" title="The books, from first invoice to financial statements." />
        <div className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(([title, body], i) => (
            <article
              key={title}
              className={cn(
                "grid content-start gap-2 border-b border-line pt-6 pr-5 pb-7",
                i % 2 === 1 && "sm:max-lg:border-l sm:max-lg:pl-5",
                i % 4 !== 0 && "lg:border-l lg:pl-5",
              )}
            >
              <h3 className="text-[16px] font-extrabold leading-[1.35]">{title}</h3>
              <p className="text-[14px] text-ink-2">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
