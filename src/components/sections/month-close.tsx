import { SectionHead, sectionClass } from "@/components/section-head";

const STEPS = [
  {
    title: "Set up the books",
    body: "RC number, company TIN, VAT registration, financial year, opening balances, and the categories and accounts each posting uses. This sets which taxes and returns apply.",
  },
  {
    title: "Record the month",
    body: "Invoices and receipts, bills and payments, stock movements and pay runs. Each posts double-entry with VAT and WHT; a manual journal waits for a second person to approve it.",
  },
  {
    title: "Reconcile",
    body: "Bank statements imported and matched line by line, salary payments tied to payslips, stock value checked against the inventory account, and anything unexplained held as an exception.",
  },
  {
    title: "Close, file and report",
    body: "Close the month, file VAT and WHT returns with their schedules, and produce the trial balance and statements. At year end, one closing journal moves the profit to retained earnings.",
  },
];

export function MonthClose() {
  return (
    <section id="how" aria-labelledby="how-title" className={sectionClass}>
      <div className="wrap">
        <SectionHead eyebrow="How a month closes" id="how-title" title="From opening balances to filed returns in four steps." />
        <ol className="grid border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className={[
                "grid content-start gap-2.5 border-line pt-6 pb-2 pr-[22px]",
                i > 0 ? "max-sm:border-t" : "",
                i % 2 === 1 ? "sm:border-l sm:pl-[22px]" : "",
                i >= 2 ? "sm:max-lg:mt-2 sm:max-lg:border-t" : "",
                i === 2 ? "lg:border-l lg:pl-[22px]" : "",
              ].join(" ")}
            >
              <span className="font-display text-[54px] font-semibold leading-none text-gold-text">{i + 1}</span>
              <h3 className="text-lg font-extrabold leading-[1.3]">{s.title}</h3>
              <p className="text-[14.5px] text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
