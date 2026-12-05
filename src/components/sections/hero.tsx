import { Icon } from "@/components/icons";
import { ArrowIcon, ButtonLink } from "@/components/ui/button";
import { CLOUD_CTA, DESKTOP_DOWNLOADS_ENABLED, LINKS } from "@/lib/site";
import { InvoiceInstrument } from "./invoice-instrument";

const CHECKS = [
  "Debits equal credits on every post",
  "VAT and WHT on every invoice and bill",
  "Manual journals approved by a second person",
  "TIN checked on customers and vendors",
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="py-[clamp(48px,7vw,96px)]">
      <div className="wrap grid items-start gap-[clamp(36px,5vw,72px)] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,.92fr)]">
        <div className="grid gap-[26px] pt-3">
          <p className="eyebrow rise">Accounting for Nigeria and Africa</p>
          <h1
            id="hero-title"
            className="rise font-display text-[clamp(50px,7.2vw,96px)] font-semibold leading-[.96] tracking-[-.018em] [animation-delay:.06s]"
          >
            Accounting, correct <em className="font-medium italic text-gold-text">by construction.</em>
          </h1>
          <p className="rise max-w-[54ch] text-[clamp(17px,1.6vw,20px)] text-ink-2 [animation-delay:.12s]">
            Plutus is the compliance-native accounting platform. Every invoice, bill, stock movement, bank line and pay
            run posts to a double-entry ledger, with VAT, withholding tax and company income tax calculated from a versioned rule set and
            tracked to the deadline. Run it in the cloud or fully offline on your own machine.
          </p>
          <div className="rise flex flex-wrap gap-3 [animation-delay:.18s]">
            <ButtonLink href={LINKS.contact}>
              Book a demo <ArrowIcon />
            </ButtonLink>
            <ButtonLink variant="line" href={LINKS.cloud}>
              {CLOUD_CTA}
            </ButtonLink>
            <ButtonLink variant="line" href={LINKS.download} disabled={!DESKTOP_DOWNLOADS_ENABLED}>
              <Icon name="down" />
              {DESKTOP_DOWNLOADS_ENABLED ? "Download Desktop" : "Desktop downloads unavailable"}
            </ButtonLink>
          </div>
          <ul className="rise flex flex-wrap gap-x-[22px] gap-y-2 border-t border-line pt-[22px] text-[13px] text-ink-soft [animation-delay:.24s]">
            {CHECKS.map((c) => (
              <li key={c} className="inline-flex items-center gap-2">
                <Icon name="check" className="size-3.5 text-gold" />
                {c}
              </li>
            ))}
          </ul>
        </div>
        <InvoiceInstrument />
      </div>
    </section>
  );
}
