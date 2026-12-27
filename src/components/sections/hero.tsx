import { Icon } from "@/components/icons";
import { ArrowIcon, ButtonLink } from "@/components/ui/button";
import { getDownloads } from "@/lib/downloads";
import { CLOUD_CTA, LINKS } from "@/lib/site";
import { LedgerInstrument } from "./ledger-instrument";

/** The areas of the product, each with its own section further down the page. */
const AREAS = [
  ["#accounting", "Accounting & tax"],
  ["#payroll", "Payroll"],
  ["#hr", "HR"],
  ["#stock", "Inventory"],
  ["#insights", "Analytics"],
] as const;

export async function Hero() {
  const downloads = await getDownloads();
  return (
    <section aria-labelledby="hero-title" className="py-[clamp(48px,7vw,96px)]">
      <div className="wrap grid items-start gap-[clamp(36px,5vw,72px)] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,.92fr)]">
        <div className="grid gap-[26px] pt-3">
          <p className="eyebrow rise">Business software for Nigeria and Africa</p>
          <h1
            id="hero-title"
            className="rise font-display text-[clamp(50px,7.2vw,96px)] font-semibold leading-[.96] tracking-[-.018em] [animation-delay:.06s]"
          >
            Run the whole business <em className="whitespace-nowrap font-medium italic text-gold-text">on one ledger.</em>
          </h1>
          <p className="rise max-w-[52ch] text-[clamp(17px,1.6vw,20px)] text-ink-2 [animation-delay:.12s]">
            Plutus brings accounting, payroll, HR, inventory and tax into one system. Record something once and the books
            are already up to date, in the cloud or fully offline on your own computer.
          </p>
          <div className="rise flex flex-wrap gap-3 [animation-delay:.18s]">
            <ButtonLink href={LINKS.contact}>
              Book a demo <ArrowIcon />
            </ButtonLink>
            <ButtonLink variant="line" href={LINKS.cloud}>
              {CLOUD_CTA}
            </ButtonLink>
            <ButtonLink variant="line" href={LINKS.download} disabled={!downloads.any}>
              <Icon name="down" />
              {downloads.any ? "Download Desktop" : "Desktop downloads unavailable"}
            </ButtonLink>
          </div>
          <nav aria-label="What Plutus covers" className="rise border-t border-line pt-4 [animation-delay:.24s]">
            <ul className="flex flex-wrap gap-x-6">
              {AREAS.map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-block py-2 text-[15px] font-bold text-ink-2 underline decoration-line-strong underline-offset-[6px] hover:text-ink hover:decoration-gold"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <LedgerInstrument />
      </div>
    </section>
  );
}
