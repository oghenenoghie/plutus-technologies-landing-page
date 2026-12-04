# Plutus Technologies — marketing site

Public site for plutusng.com, which sells the Plutus accounting platform (double-entry books with VAT, WHT, CIT and the development levy, plus payroll as a module) in **Cloud** and **Desktop** editions.
Next.js App Router, Tailwind CSS v4 and shadcn/ui conventions, using the letterhead brand (black, gold, serif wordmark).

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # invoice posting golden tests (NG-2026.1)
npm run typecheck
npm run build
```

## Where things live

- `src/app/globals.css`: brand tokens (light and dark) mapped into the Tailwind theme
- `src/lib/compliance/`: rule set `NG-2026.1` and the invoice posting (VAT, WHT, balanced journals) used by the hero instrument. This stands in for `packages/compliance` until the site can import the engine's rule set directly.
- `src/lib/site.ts`: contact details, navigation and the `LINKS` for the Cloud app and Desktop download
- `src/app/`: one route per page. `/` (home), `/features`, `/accounting`, `/inventory`, `/analytics`, `/payroll`, `/countries`, `/editions`, `/pricing` and `/contact`, each with its own `generateMetadata()`, plus `sitemap.ts`. The utility bar, header and footer live in `layout.tsx`.
- `src/lib/site.ts`: `FEATURE_PAGES` drives the home page cards, the footer and the sitemap; `NAV` is the header menu.
- `src/lib/countries.ts`: the country catalogue, mirroring `plutus-hr-system` `app/compliance/multicountry.py` and `docs/countries/README.md`. Payroll is active in all six: Nigeria on its own rule versions, the other five on owner-approved engine rule sets with Tax Settings. Their VAT and withholding tax aren't approved.
- `src/components/sections/`: one file per section, shared across pages. Only the invoice instrument, role tabs, mobile nav and copy buttons are client components.
- `/docs`: the product documentation. `src/lib/docs.ts` holds every guide (steps, menu paths, roles, screenshots); `src/app/docs/` renders the index and one page per guide (`/docs/getting-started`, `/accounting`, `/inventory`, `/payroll`, `/people`, `/analytics`, `/desktop`). Screenshots are WebP files in `public/docs/screens`, taken from a local Cloud app filled with a fictional company. `scripts/docs-screens/` re-creates them; `npm test` checks each one exists at the size `docs.ts` declares. `/docs/tax-rules` shows every country's payroll rules (bands, contributions and levies, Tax Settings, sources) from `src/data/country-rules.json`, which `scripts/country-rules/export.py` writes from a `plutus-hr-system` checkout: re-run it whenever the app's rules change. Nothing in it is typed by hand.

## Before launch

- The new Cloud web app (`plutus-hr-system-frontend`) has no public deployment yet, so the Cloud buttons read "Request Cloud access" and go to the contact page. Once it is live, set `CLOUD_APP_URL` in `src/lib/site.ts` to its sign-in URL (ideally on a custom domain such as `app.plutusng.com`, without Vercel Deployment Protection in front of visitors); the buttons then read "Open Plutus Cloud".
- `LINKS.desktop` points to `releases/latest/download/<installer>` on `desktop_plutus_hr-frontend` (`Plutus-Technologies-Setup.exe`, `Plutus-Technologies-mac.dmg`, `Plutus-Technologies-linux.AppImage`). These links work once that repo has a published GitHub release carrying those files, and always serve the newest release.
- `LINKS.desktop` serves the latest `desktop_plutus_hr-frontend` release. The latest published release checked on 20 November 2026 is `desktop-v0.1.0-build.60` (18 November 2026); check the [GitHub Releases page](https://github.com/oghenenoghie/desktop_plutus_hr-frontend/releases) for newer builds. Since build 54 it has Tax Settings and payroll in all six countries, as well as Inventory, Analytics & Insights, Country Compliance, the country choice at sign-up, and the installer and update fixes on `/editions`; the Linux AppImage no longer needs libfuse2. `DESKTOP_DOWNLOADS_ENABLED` in `src/lib/site.ts` greys out every download button (the Cloud & Desktop page's three and the homepage's) if the release ever has to be pulled.
- VAT, CIT and the development levy are now in the statutory reference (§8 and §13). The small-company turnover limit is disputed: the Nigeria Tax Act as enacted says ₦50m, the Tax Administration Act and the reform committee say ₦100m. The site uses ₦100m by owner decision; revisit if the NRS rules otherwise.
- The feature map in `platform.tsx` mirrors the app's own Full Feature Map (`plutus-hr-system-frontend`, `src/lib/nav.ts`) as of 13 October 2026, including the new Inventory module. Update both together when screens are added.
- The documentation guide text was rechecked against `plutus-hr-system-frontend` main commit `c398a577eafbdfcee079f0db6e3cc32f199d218c` on 20 November 2026. The Payroll guide covers run-register summary cards and search/status filters, and now documents the individual payslip **Print** page as well as direct **PDF** download. The Inventory guide explains the Stock on Hand zero-balance filter (currently opt-in on the web app). The existing accounting and people instructions still reflect the accountant-reviewed workflows described above. Several screenshots (chart of accounts, statements, the New Employee form and pay runs) still predate those screens and must be recaptured from the current Cloud app before being treated as current UI references.
- The Accounting guide was rechecked on 3 December 2026 against `plutus-hr-system-frontend` main `25669feb464560a8bfbdfee3b5c49584e109db7e` and `plutus-hr-system` main `7181e417ccddfd18548b7edf1a153121e47a2669`. It now covers the chart of accounts hierarchy (header accounts), income and expenditure categories, posting account mappings, invoice receipts and bill part payments with their reversal, bill attachments, Cancel & Reverse, direct expenditure, manual journal approval (maker-checker), the account ledger drill-down, bank statement import, split matching, statement periods and audited adjustments, payroll payment reconciliation (allocations, suggestions, the exception queue and its summary, the operations report and audit history) and accounting periods (Plutus Cloud's API only for now; Desktop still uses the lock date). The Payroll guide documents recording payment outcomes on a posted run. These sections have no screenshots yet; the existing invoice, bill, general ledger and bank reconciliation captures predate part payments, approval and statement periods. Features still in open pull requests (the accounting periods screen, the single payroll operations report, the frontend parity changes) are not documented.
- Add a real demo-request endpoint (Route Handler → email/CRM) before turning the contact block into a form.
- Re-confirm the tax-matrix deadlines against primary agency guidance.
