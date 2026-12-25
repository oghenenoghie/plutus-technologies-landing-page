"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/icons";
import { Pill } from "@/components/ui/pill";
import { LEDGER_EVENTS } from "@/lib/ledger-events";
import { formatNaira } from "@/lib/money";
import { cn } from "@/lib/utils";

const EASE = [0.2, 0.7, 0.2, 1] as const;

/** The hero's one moving part: pick something that happens in the business, see the journal it posts. */
export function LedgerInstrument() {
  // Opens on the pay run: the fullest journal, and proof that Plutus is more than invoicing.
  const [active, setActive] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const event = LEDGER_EVENTS[active];
  const total = (side: "Dr" | "Cr") => event.lines.reduce((n, l) => (l.side === side ? n + l.amount : n), 0);
  const debits = total("Dr");
  const credits = total("Cr");

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const last = LEDGER_EVENTS.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="rise overflow-hidden rounded-card border border-line-strong bg-surface [animation-delay:.2s]">
          <div
            role="tablist"
            aria-label="Something happens in the business"
            onKeyDown={onKeyDown}
            className="grid grid-cols-4 border-b border-line bg-sunk"
          >
            {LEDGER_EVENTS.map((e, i) => (
              <button
                key={e.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`event-${e.id}`}
                aria-selected={i === active}
                aria-controls="event-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  "min-h-[50px] cursor-pointer border-b-2 border-l border-l-line px-1 text-[13px] font-extrabold transition-colors first:border-l-0 focus-visible:-outline-offset-4 sm:text-[14px]",
                  i === active ? "border-b-gold bg-surface text-ink" : "border-b-transparent text-ink-soft hover:text-ink",
                )}
              >
                {e.area}
              </button>
            ))}
          </div>

          <div role="tabpanel" id="event-panel" aria-labelledby={`event-${event.id}`} className="grid sm:min-h-[540px] sm:grid-rows-[auto_1fr_auto]">
            <div className="grid gap-1 border-b border-line px-5 py-[18px]">
              <h2 className="font-display text-[28px] font-semibold leading-[1.1]">{event.title}</h2>
              <p className="text-[14px] text-ink-2">{event.detail}</p>
            </div>

            <div className="px-5 py-4">
              <p className="mb-2 text-[13px] font-bold text-ink-soft">Plutus posts</p>
              <ul key={event.id} className="grid">
                {event.lines.map((l, i) => (
                  <m.li
                    key={l.side + l.code}
                    initial={{ opacity: 0, x: l.side === "Dr" ? -10 : 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.04, ease: EASE }}
                    className="grid grid-cols-[22px_minmax(0,1fr)_auto] items-baseline gap-2 py-[5px] text-[13.5px]"
                  >
                    <span className={cn("font-mono text-xs", l.side === "Dr" ? "text-gold-text" : "text-ink-soft")}>{l.side}</span>
                    <span className={cn(l.side === "Cr" && "pl-3")}>
                      <span className="mr-1 font-mono text-xs text-ink-soft">{l.code}</span> {l.account}
                    </span>
                    <span className="font-mono tabular-nums">{formatNaira(l.amount)}</span>
                  </m.li>
                ))}
              </ul>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-line-strong pt-3 text-[13.5px]">
                <span className="font-bold">
                  Debits <span className="font-mono font-medium tabular-nums">{formatNaira(debits)}</span>
                  <span className="mx-2 text-ink-soft">=</span>
                  Credits <span className="font-mono font-medium tabular-nums">{formatNaira(credits)}</span>
                </span>
                {debits === credits ? <Pill tone="good">Balanced</Pill> : null}
              </div>
            </div>

            <ul className="grid content-start gap-2 border-t border-line px-5 py-4 text-[13.5px] text-ink-2">
              {event.also.map((a) => (
                <li key={a} className="flex items-start gap-2.5">
                  <Icon name="check" className="mt-[5px] size-3.5 flex-none text-gold" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <p className="border-t border-line bg-sunk px-5 py-3 text-xs text-ink-soft">
            Sample figures on a sample chart of accounts, using Nigeria&apos;s 2026 rules. Not tax advice.
          </p>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
