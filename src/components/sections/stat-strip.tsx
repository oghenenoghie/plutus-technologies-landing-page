import { COUNTRIES } from "@/lib/countries";
import { MODULE_COUNT } from "./platform";

const STATS = [
  ["1", "double-entry ledger behind every invoice, bill, stock movement and pay run"],
  [String(MODULE_COUNT), "screens across accounts, payroll, HR, inventory and analytics"],
  [String(COUNTRIES.length), "African countries with payroll rules built in"],
  ["2", "editions: Plutus Cloud and Plutus Desktop"],
] as const;

export function StatStrip() {
  return (
    <div className="border-y border-line bg-surface">
      <dl className="wrap grid grid-cols-2 md:grid-cols-4">
        {STATS.map(([n, label], i) => (
          <div
            key={label}
            className={[
              "grid gap-1 border-line py-[26px]",
              i % 2 === 1 ? "border-l pl-[22px]" : "pr-[22px]",
              i >= 2 ? "border-t md:border-t-0" : "",
              i === 2 ? "md:border-l md:pl-[22px]" : "",
            ].join(" ")}
          >
            <dt className="order-2 text-[13.5px] text-ink-soft">{label}</dt>
            <dd className="order-1 m-0 font-display text-[44px] font-semibold leading-none tabular-nums">{n}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
