import type { ReactNode } from "react";
import { ProductShot } from "@/components/product-shot";
import { SectionHead, deepSectionClass, sectionClass } from "@/components/section-head";
import { ArrowIcon } from "@/components/ui/button";
import { COUNTRIES } from "@/lib/countries";
import { cn } from "@/lib/utils";
import { InvoiceInstrument } from "./invoice-instrument";

// The home page's section for each area of the product. Every claim was checked against
// plutus-hr-system 7033850 and plutus-hr-system-frontend 307171a (20 December 2026).

function MoreLink({ href, deep, children }: { href: string; deep?: boolean; children: ReactNode }) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center gap-2 text-[15px] font-extrabold no-underline hover:underline hover:underline-offset-4 [&_svg]:size-4",
        deep ? "text-gold" : "text-gold-text",
      )}
    >
      {children} <ArrowIcon />
    </a>
  );
}

const ACCOUNTING = [
  "Customers, vendors, invoices and bills, with part payments",
  "VAT, withholding tax, company income tax and the development levy",
  "Bank statements imported and matched line by line",
  "Profit and loss, balance sheet, budgets and fixed assets",
  "Month-end and year-end close, with a full audit trail",
];

export function AccountingArea() {
  return (
    <section id="accounting" aria-labelledby="accounting-title" className={sectionClass}>
      <div className="wrap grid items-start gap-[clamp(36px,5vw,72px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,.95fr)]">
        <div>
          <SectionHead eyebrow="Accounting & tax" id="accounting-title" title="Tax worked out as each entry posts.">
            Change the invoice and watch the VAT, the withholding tax and both journals follow.
          </SectionHead>
          <ul className="gold-list">
            {ACCOUNTING.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <div className="mt-5">
            <MoreLink href="/accounting">See accounting and tax</MoreLink>
          </div>
        </div>
        <InvoiceInstrument />
      </div>
    </section>
  );
}

const PAYROLL = [
  ["Every kind of run", "Monthly, bonus, 13th-month, arrears and off-cycle runs, plus final settlement for leavers."],
  ["Remittances with dates", "In Nigeria: PAYE by state, pension, NHF, NSITF and ITF, each with its amount and due date."],
  ["Payments matched", "Salary payments on the bank statement matched to payslips, so you can see who hasn't been paid."],
] as const;

export function PayrollArea() {
  return (
    <section id="payroll" aria-labelledby="payroll-title" className={cn(sectionClass, "bg-sunk")}>
      <div className="wrap">
        <div className="grid items-center gap-[clamp(36px,6vw,88px)] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)]">
          <ProductShot
            name="payroll-derivation"
            size={[1078, 1374]}
            alt="A Plutus payslip: gross pay of ₦1,200,000, pension, NHF and PAYE worked out band by band, and net pay of ₦896,580."
            caption="A payslip in Plutus, with the PAYE shown band by band."
            sizes="(min-width: 1024px) 480px, 92vw"
            className="mx-auto w-full max-w-[480px] max-lg:order-last"
          />
          <div>
            <SectionHead eyebrow="Payroll" id="payroll-title" title="A payslip anyone can check.">
              Plutus shows how it reached every deduction. When the run is locked, it posts to the ledger.
            </SectionHead>
            <dl className="grid border-t border-line-strong">
              {PAYROLL.map(([title, body]) => (
                <div key={title} className="grid gap-1 border-b border-line-strong py-4 sm:grid-cols-[180px_1fr] sm:gap-5">
                  <dt className="font-extrabold">{title}</dt>
                  <dd className="m-0 text-[15px] text-ink-2">{body}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5">
              <MoreLink href="/payroll">See payroll</MoreLink>
            </div>
          </div>
        </div>

        <div className="mt-[clamp(48px,6vw,80px)] grid gap-6 border-t border-line-strong pt-8 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)] lg:gap-[clamp(36px,6vw,88px)]">
          <div>
            <h3 className="font-display text-[clamp(28px,3vw,36px)] font-semibold leading-[1.08]">Payroll in six countries</h3>
            <p className="mt-2 text-[15px] text-ink-2">
              Each on its own dated rules. Outside Nigeria, you first enter the few figures the official sources leave open.
            </p>
            <div className="mt-2">
              <MoreLink href="/countries">See country rules</MoreLink>
            </div>
          </div>
          <ul className="grid content-start sm:grid-cols-2 sm:gap-x-8">
            {COUNTRIES.map((c) => (
              <li key={c.code} className="flex items-baseline justify-between gap-3 border-b border-line-strong py-3">
                <span className="font-display text-[23px] font-semibold leading-tight">{c.name}</span>
                <span className="font-mono text-[13px] text-ink-soft">{c.currency}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const LIFECYCLE = [
  ["Hire", "Post vacancies and move candidates from application to offer.", ["Recruitment", "Onboarding checklists", "Probation"]],
  ["Work", "Keep time, shifts and requests in one place, with approval steps for the requests.", ["Leave", "Attendance and shifts", "Overtime", "Expense claims"]],
  ["Grow", "Run review cycles, and assign courses with materials and quizzes.", ["Performance", "Learning", "Job grades"]],
  ["Leave", "Close the record properly, with final pay from the same payroll engine.", ["Offboarding", "Final settlement"]],
] as const;

const SELF_SERVICE = [
  "Payslips and personal documents",
  "Leave requests and balance",
  "Expense claims and loan requests",
  "Attendance, tasks and training",
];

export function HrArea() {
  return (
    <section id="hr" aria-labelledby="hr-title" className={sectionClass}>
      <div className="wrap">
        <SectionHead eyebrow="HR & workforce" id="hr-title" title="One record for each person, from offer to final pay.">
          HR and payroll share the same employee record, so a new hire is entered once.
        </SectionHead>
        <ol className="grid border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
          {LIFECYCLE.map(([title, body, items], i) => (
            <li
              key={title}
              className={cn(
                "grid content-start gap-3 border-line py-6 pr-6",
                i > 0 && "max-sm:border-t",
                i % 2 === 1 && "sm:border-l sm:pl-6",
                i >= 2 && "sm:max-lg:border-t",
                i === 2 && "lg:border-l lg:pl-6",
              )}
            >
              <h3 className="font-display text-[32px] font-semibold leading-none">{title}</h3>
              <p className="text-[15px] text-ink-2">{body}</p>
              <ul className="grid gap-1 text-[14px] font-bold">
                {items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-[clamp(36px,5vw,64px)] grid items-center gap-[clamp(32px,5vw,72px)] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)]">
          <ProductShot
            name="org-chart"
            crop={[326, 236, 500, 515]}
            alt="The Plutus org chart, showing a managing director, the finance, HR and operations managers, and their teams."
            caption="The org chart, drawn from each employee's manager."
            sizes="(min-width: 1024px) 1540px, 300vw"
          />
          <div>
            <h3 className="font-display text-[clamp(28px,3vw,36px)] font-semibold leading-[1.08]">
              Staff help themselves in My Workspace
            </h3>
            <p className="mt-3 text-[15px] text-ink-2">Give an employee a login and they can see their own records and send requests without going through HR.</p>
            <ul className="gold-list mt-5">
              {SELF_SERVICE.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <div className="mt-5">
              <MoreLink href="/docs/people">Read the People &amp; HR guide</MoreLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const STOCK = [
  ["Order", "Approve a purchase order and issue it to the vendor.", "Nothing posts yet"],
  ["Receive", "Record what arrived, with lots and expiry dates.", "Into Inventory"],
  ["Bill", "Match the vendor's bill to the goods receipt.", "Into Accounts payable"],
  ["Issue", "Release stock to the department that asked for it.", "Out to an expense account"],
] as const;

export function InventoryArea() {
  return (
    <section id="stock" aria-labelledby="stock-title" className={deepSectionClass}>
      <div className="wrap">
        <div className="grid items-start gap-[clamp(32px,5vw,72px)] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
          <div>
            <SectionHead eyebrow="Inventory & purchasing" id="stock-title" title="Stock that agrees with the balance sheet.">
              Each movement updates the store and the ledger together. Plutus compares the two and shows any difference.
            </SectionHead>
            <p className="text-[15px] text-deep-soft">
              It also covers several warehouses, transfers, stocktakes, adjustments and reorder suggestions, all at
              weighted-average cost.
            </p>
            <div className="mt-4">
              <MoreLink href="/inventory" deep>
                See inventory
              </MoreLink>
            </div>
          </div>
          <ProductShot
            deep
            name="inventory"
            crop={[300, 205, 1284, 680]}
            alt="The Plutus inventory overview, with a stock value of ₦9,378,000 at weighted-average cost."
            phoneCrop={[310, 215, 424, 320]}
            caption="The inventory overview."
            sizes="(min-width: 1024px) 840px, 125vw"
          />
        </div>
        <ol className="mt-[clamp(40px,5vw,64px)] grid border-t border-deep-line sm:grid-cols-2 lg:grid-cols-4">
          {STOCK.map(([title, body, posts], i) => (
            <li
              key={title}
              className={cn(
                "grid content-start gap-2 border-deep-line py-5 pr-5",
                i > 0 && "max-sm:border-t",
                i % 2 === 1 && "sm:border-l sm:pl-5",
                i >= 2 && "sm:max-lg:border-t",
                i === 2 && "lg:border-l lg:pl-5",
              )}
            >
              <h3 className="font-display text-[28px] font-semibold leading-none">{title}</h3>
              <p className="text-[14.5px] text-deep-soft">{body}</p>
              <p className="text-[14px] font-bold text-gold">{posts}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const DASHBOARDS = [
  "Executive overview",
  "Workforce",
  "Payroll",
  "Attendance",
  "Leave",
  "Recruitment",
  "Performance",
  "Tax and compliance",
  "Financial",
  "Custom reports",
];

export function AnalyticsArea() {
  return (
    <section id="insights" aria-labelledby="insights-title" className={sectionClass}>
      <div className="wrap">
        <div className="grid items-end gap-x-[clamp(32px,5vw,72px)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]">
          <SectionHead eyebrow="Analytics & reporting" id="insights-title" title="Open any figure to see what's behind it." />
          <div className="mb-[clamp(36px,5vw,56px)] grid gap-2">
            <p className="lede">
              Ten dashboards read the same records your team works in. Filter by period, department or location, then
              export to Excel, CSV or PDF.
            </p>
            <div>
              <MoreLink href="/analytics">See analytics</MoreLink>
            </div>
          </div>
        </div>
        <ProductShot
          name="analytics-payroll"
          crop={[300, 425, 1284, 575]}
          alt="Plutus payroll analytics: total payroll cost, gross pay, net pay and employer contributions, above charts of payroll cost by month."
          phoneCrop={[310, 430, 633, 570]}
          caption="Payroll analytics, one of the ten dashboards."
          sizes="(min-width: 1200px) 1400px, 125vw"
        />
        <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-2 border-t border-line pt-5 text-[15px] font-bold text-ink-2">
          {DASHBOARDS.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
