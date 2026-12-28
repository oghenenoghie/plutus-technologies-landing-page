# Documentation screenshots

The screenshots on `/docs` (in `public/docs/screens`) come from a local Plutus Cloud app filled with a fictional company, **Sample Trading Ltd**. Re-take them when the app's screens change.

Everything here runs against local services only. Never point it at production: `seed.py` signs up an organisation, locks pay runs and posts to the ledger.

1. **API and database.** In a `plutus-hr-system` checkout, start PostgreSQL, create an empty database and start the API on port 8000, connected as an ordinary role. The steps are in `plutus-hr-system-frontend/e2e/README.md`. Set `SCHEDULER_ENABLED=false`, and a long `JWT_ACCESS_TTL_MINUTES` (such as 720) so the session outlasts the capture.
2. **The app.** In `plutus-hr-system-frontend`:

   ```bash
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1 npm run build
   npx next start -p 3100   # the API allows this origin by default
   ```

3. **Sample data.** From the `plutus-hr-system` checkout, so its virtual environment supplies `httpx`:

   ```bash
   uv run python /path/to/this/folder/seed.py state.json
   uv run python /path/to/this/folder/seed_kenya.py state.json   # Tax Settings and engine payslips
   ```

   `seed.py` signs in as three users (an admin, an accountant and a payroll officer) so that maker-checker steps have a different person approving, and so the Segregation of Duties report has two findings where one person did both: the accountant records the direct expenditures and the admin approves two of them. It waits and retries when sign-in is rate limited (10 a minute) and when the API answers before the previous step is committed. Sign-up is limited to 5 an hour, held in the API's memory: restart the API before seeding a fresh database twice in an hour. It needs an API from 16 December 2026 or later (category codes INC-001 and EXP-001, tax codes, direct expenditure approval).

4. **Screenshots.** `capture.js` needs the `playwright` package and its Chromium, or another Chrome named in `CHROME_PATH`. It runs Chromium in British English so dates read dd/mm/yyyy. Its sign-ins count against the same limit as the seed's and are not retried: wait a minute after seeding. To retake only some screens, list them: `node capture.js state.json out/ dashboard,bills`.

   ```bash
   node capture.js state.json out/
   python3 to-webp.py out/ ../../public/docs/screens
   ```

5. Check the crops in `src/components/sections/home-areas.tsx`: the home page shows parts of `payroll-derivation`, `org-chart`, `inventory` and `analytics-payroll`, by pixel position.
6. Run `npm test`. It checks every screenshot `src/lib/docs.ts` names exists, at the size it declares.

The dates in the sample data are fixed (January to November 2026), but some screens show the day the data was posted, which is the day you run `seed.py`. The dashboard always shows the current month.
