// Screenshots of a LOCAL Plutus Cloud app, filled by seed.py, for the website's /docs pages.
//
//   node capture.js state.json out/            # every screen
//   node capture.js state.json out/ leave,bills  # just these
//
// Captures at 1440×900 and device scale 2. The control a doc step points at gets a gold outline.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const BASE = process.env.APP_URL ?? "http://localhost:3100";
const [stateFile, outDir, only] = process.argv.slice(2);
const state = JSON.parse(fs.readFileSync(stateFile, "utf8"));
const lastRun = state.pay_runs[state.pay_runs.length - 1];

async function mark(locator) {
  await locator.first().evaluate((el) => {
    el.style.outline = "3px solid #DEA12F";
    el.style.outlineOffset = "3px";
  });
}
const button = (p, name) => p.getByRole("button", { name, exact: true });
const pickSecond = async (p, index) => {
  await p.locator("main select").first().selectOption({ index });
  await p.waitForTimeout(1500);
};
// Choose the option whose text contains `text`.
async function pick(p, selector, text) {
  const value = await p.locator(selector).evaluate(
    (el, t) => [...el.options].find((o) => o.textContent.includes(t))?.value,
    text,
  );
  await p.locator(selector).selectOption(value);
}
// Scroll the page so `text` (a card's title) sits just below the top bar.
async function top(p, text) {
  await p.getByText(text, { exact: true }).first().evaluate((el) => {
    el.scrollIntoView({ block: "start" });
    let box = el.parentElement;
    while (box && box.scrollHeight <= box.clientHeight) box = box.parentElement;
    (box ?? document.scrollingElement).scrollBy(0, -28);
  });
  await p.waitForTimeout(500);
}

// Open the first payslip's working and keep only the breakdown, from Gross Pay to Net Pay.
const working = {
  act: async (p) => {
    await p.setViewportSize({ width: 1440, height: 1400 });
    await button(p, "Show working").first().click();
    await p.waitForTimeout(800);
    await top(p, "Gross Pay");
  },
  clip: async (p) => {
    const column = p.getByText("Gross Pay", { exact: true }).first().locator("xpath=ancestor::div[contains(@class,'space-y-3')][1]");
    const box = await column.boundingBox();
    return { x: Math.floor(box.x) - 16, y: Math.floor(box.y) - 20, width: Math.ceil(box.width) + 32, height: Math.ceil(box.height) + 40 };
  },
};

// [file name, route, options]. `act` runs before the shot; `clip` returns the area to keep.
const SHOTS = [
  ["signup", "/signup", { anon: true }],
  ["login", "/login", { anon: true }],
  // Down to the workforce and department charts.
  ["dashboard", "/dashboard", {
    clip: async (p) => {
      const card = p.getByText("Workforce overview", { exact: true }).locator("xpath=ancestor::div[contains(@class,'rounded')][1]");
      const box = await card.first().boundingBox();
      return { x: 0, y: 0, width: 1440, height: Math.ceil(box.y + box.height + 24) };
    },
  }],
  // The sidebar down to icons, with one section's menu open beside it.
  ["sidebar-collapsed", "/payroll", {
    act: async (p) => {
      await button(p, "Collapse sidebar").click();
      await p.waitForTimeout(600);
      await mark(button(p, "Expand sidebar"));
      await p.getByRole("button", { name: /^Accounts: Financial Information/ }).click();
      await p.waitForTimeout(500);
    },
  }],
  ["account-menu", "/dashboard", {
    act: async (p) => {
      await p.getByRole("button", { name: /^Account menu for/ }).click();
      await p.waitForTimeout(500);
      await mark(p.getByRole("menuitem", { name: "Contact us", exact: true }));
    },
    clip: () => ({ x: 0, y: 0, width: 1440, height: 560 }),
  }],
  ["contact", "/contact", { act: (p) => mark(button(p, "Copy info@plutusng.com")) }],
  ["setup", "/setup"],
  ["permissions", "/permissions", { act: async (p) => { await pickSecond(p, 2); await mark(button(p, "New User")); } }],
  ["security", "/security", { act: (p) => mark(button(p, "Enable MFA")) }],
  ["chart-of-accounts", "/general-ledger/chart-of-accounts", { act: (p) => mark(button(p, "New Account")) }],
  ["categories", "/general-ledger/categories", { act: (p) => mark(p.locator("main select").first()) }],
  ["posting-accounts", "/accounting-settings", {
    act: async (p) => {
      await top(p, "Posting account mappings");
      await mark(p.locator("main select").nth(1));
    },
  }],
  ["invoices", "/invoices", { act: (p) => mark(button(p, "New Customer Invoice")) }],
  ["bills", "/bills", { act: (p) => mark(button(p, "New Vendor Bill")) }],
  ["direct-expenditure", "/expenses", {
    act: async (p) => {
      await p.setViewportSize({ width: 1440, height: 1250 });
      await pick(p, "#direct-category", "Office supplies");
      await p.fill("#direct-date", "2026-11-24");
      await pick(p, "#direct-department", "Operations");
      await p.fill("#direct-amount", "18500");
      await p.fill("#direct-payee", "Northgate Stationers");
      await p.fill("#direct-reference", "CASH-0957");
      await p.fill("#direct-description", "A4 paper for the Abuja branch");
      await top(p, "Record direct expenditure");
      await mark(button(p, "Submit expenditure for approval"));
    },
    // Down to the end of the card, above the expense claim form.
    clip: async (p) => {
      const card = p.getByText("Recent direct expenditures", { exact: true }).locator("xpath=ancestor::div[contains(@class,'rounded')][1]");
      const box = await card.first().boundingBox();
      return { x: 0, y: 0, width: 1440, height: Math.ceil(box.y + box.height + 24) };
    },
  }],
  ["direct-receipts", "/direct-receipts", { act: (p) => mark(button(p, "Record receipt")) }],
  ["direct-receipt-new", "/direct-receipts", {
    act: async (p) => {
      await button(p, "Record receipt").click();
      await p.locator("#receipt-category").waitFor();
      await pick(p, "#receipt-category", "Sublet of storage space");
      await p.fill("#receipt-date", "2026-11-02");
      await p.locator("#receipt-method").selectOption("bank");
      await p.locator("#receipt-bank-account").waitFor();
      await pick(p, "#receipt-bank-account", "Sample Bank");
      await p.fill("#receipt-amount", "450000");
      await p.fill("#receipt-vat", "33750");
      await p.fill("#receipt-payer", "Crescent Hotels Ltd");
      await p.fill("#receipt-reference", "TRF-78015");
      await p.fill("#receipt-description", "Sublet of storage bay B, November");
      await mark(p.getByRole("dialog").getByRole("button", { name: "Record receipt", exact: true }));
    },
  }],
  ["general-ledger", "/general-ledger", { act: (p) => mark(button(p, "New Journal Entry")) }],
  ["journal-approval", "/general-ledger", {
    act: async (p) => {
      await top(p, "Manual Journals Awaiting Approval");
      await mark(button(p, "Approve"));
    },
  }],
  ["account-ledger", "/general-ledger/accounts/rent_expense"],
  ["reverse-journal", "/general-ledger/accounts/utilities_expense", {
    act: async (p) => {
      await p.getByRole("button", { name: /manual journal/ }).first().click();
      const dialog = p.getByRole("dialog");
      await dialog.getByRole("button", { name: "Reverse journal", exact: true }).waitFor();
      await p.waitForTimeout(500);
      await mark(dialog.getByRole("button", { name: "Reverse journal", exact: true }));
    },
  }],
  ["bank-reconciliation", "/bank-reconciliation", {
    act: async (p) => {
      await top(p, "Bank Balance");
      await mark(button(p, "Match One"));
    },
  }],
  ["payroll-reconciliation", "/bank-reconciliation", {
    act: async (p) => {
      await p.getByRole("tab", { name: "Payroll", exact: true }).click();
      await p.waitForLoadState("networkidle");
      await p.waitForTimeout(1200);
      // The Locked payroll run picker: the lines left to classify here aren't salary payments.
      await mark(p.locator("main select").filter({ hasText: "employees" }));
    },
  }],
  ["financial-statements", "/financial-statements"],
  ["balance-sheet", "/balance-sheet"],
  ["vat-report", "/vat-report?month=2026-10"],
  ["audit-trail", "/audit-log", {
    act: async (p) => {
      await p.locator("#entityType").selectOption("bill");
      await button(p, "Apply").click();
      await p.waitForLoadState("networkidle");
      await p.waitForTimeout(800);
      await mark(p.locator("#entityType"));
    },
  }],
  ["segregation-of-duties", "/reports/segregation-of-duties"],
  ["fixed-assets", "/fixed-assets", { act: (p) => mark(button(p, "New Fixed Asset")) }],
  ["accounting-settings", "/accounting-settings", { act: (p) => mark(p.locator("main input[type=date]")) }],
  ["account-numbering", "/accounting-settings", {
    act: async (p) => {
      await top(p, "Account numbering");
      await mark(p.getByLabel("Overheads to", { exact: true }));
    },
  }],
  ["tax-codes", "/tax-codes", { act: (p) => mark(button(p, "New Tax Code")) }],
  ["year-end-close", "/accounting-settings", {
    act: async (p) => {
      await top(p, "Statutory remittances");
      await p.fill("#year-end-fiscal-year", "2026");
      await p.waitForTimeout(1200);
      await mark(p.locator("#year-end-fiscal-year"));
    },
  }],
  ["inventory-settings", "/inventory/settings"],
  // Icons only, so the stock value fits on one line. The home page crops this one.
  ["inventory", "/inventory", {
    act: async (p) => { await button(p, "Collapse sidebar").click(); await p.waitForTimeout(600); },
  }],
  ["inventory-items", "/inventory/items", { act: (p) => mark(button(p, "New Item")) }],
  ["inventory-po-new", "/inventory/purchase-orders/new", { act: (p) => p.locator("#po-item-0").waitFor() }],
  ["inventory-po", `/inventory/purchase-orders/${state.po_open}`, { act: (p) => mark(p.getByRole("link", { name: "Receive goods", exact: true })) }],
  ["inventory-grn", `/inventory/goods-receipts/${state.grn}`],
  ["inventory-stock", "/inventory/stock"],
  ["inventory-movements", "/inventory/movements"],
  ["inventory-reports", "/inventory/reports"],
  ["employees", "/employees", { act: (p) => mark(button(p, "New Employee")) }],
  ["employee-columns", "/employees", {
    act: async (p) => {
      await mark(button(p, "Export CSV"));
      await button(p, "Columns").click(); // open menus hide the rest of the page from role queries
      await p.waitForTimeout(500);
    },
  }],
  ["employee-new", "/employees/new"],
  ["employee-import", "/employees", {
    act: async (p) => {
      await button(p, "Bulk Import").click();
      const dialog = p.getByRole("dialog");
      await dialog.getByText("Paste CSV data", { exact: true }).waitFor();
      await p.waitForTimeout(500);
      await mark(dialog.getByText("Choose files", { exact: true }));
    },
  }],
  ["employee-detail", "/employees", {
    act: async (p) => {
      await button(p, "View").first().click();
      await p.waitForURL(/employees\/[0-9a-f-]{36}/);
      await p.waitForLoadState("networkidle");
      await p.waitForTimeout(1200);
    },
  }],
  ["org-chart", "/org-chart"],
  ["leave", "/leave", { act: (p) => mark(button(p, "Approve")) }],
  ["expenses", "/expenses", {
    act: async (p) => {
      await top(p, "Expense policy limits");
      await mark(button(p, "Set a limit"));
    },
  }],
  ["payroll", "/payroll", { act: (p) => mark(button(p, "New Pay Run")) }],
  ["payroll-new", "/payroll/new"],
  ["payroll-run", `/payroll/${lastRun}`],
  ["payment-outcomes", `/payroll/${lastRun}`, {
    act: async (p) => {
      await p.setViewportSize({ width: 1440, height: 1300 });
      await top(p, "Payroll disbursement");
      await mark(button(p, "Record outcome"));
    },
  }],
  // Only the breakdown panel: beside it, a local API shows payslip email as not configured.
  ["payroll-derivation", `/payroll/${lastRun}`, working],
  ["payroll-reports", "/payroll-reports", { act: (p) => pickSecond(p, 1) }],
  ["compliance", "/compliance"],
  ["countries", "/compliance/countries"],
  ["calculator", "/calculator", { act: async (p) => { await button(p, "Calculate").click(); await p.waitForTimeout(1200); } }],
  ["analytics-payroll", "/analytics/payroll", {
    act: (p) => mark(p.locator("main select").first().locator("xpath=ancestor::div[contains(@class,'flex') or contains(@class,'grid')][1]")),
  }],
  ["analytics-reports", "/analytics/reports"],
  // Sample Trading Kenya Ltd (seed_kenya.py): a country on the rule engine.
  ["tax-settings", "/tax-settings", { as: "ke", act: (p) => mark(p.locator("main select").first()) }],
  ["tax-settings-rules", "/tax-settings", {
    as: "ke",
    act: async (p) => {
      await p.getByText("The rules as they stand today", { exact: true }).first().evaluate((el) => el.scrollIntoView({ block: "start" }));
      await p.waitForTimeout(500);
    },
  }],
  ["payroll-derivation-ke", `/payroll/${state.ke_pay_runs?.[state.ke_pay_runs.length - 1]}`, { as: "ke", ...working }],
];

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  // Date inputs follow the browser process's locale: dd/mm/yyyy needs en_GB here, not just the context's locale.
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH, // unset: Playwright's own Chromium
    args: ["--lang=en-GB"],
    env: { ...process.env, LANG: "en_GB.UTF-8", LANGUAGE: "en_GB", LC_ALL: "en_GB.UTF-8" },
  });
  const options = {
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    colorScheme: "light",
    locale: "en-GB",
    timezoneId: "Africa/Lagos",
  };
  const anon = await browser.newContext(options);
  async function signIn(email) {
    const context = await browser.newContext(options);
    const login = await context.newPage();
    await login.goto(BASE + "/login");
    await login.fill("#identifier", email);
    await login.fill("#password", "Sample-pass-2026!");
    await login.click('button[type="submit"]');
    await login.waitForURL((u) => !u.pathname.startsWith("/login"), { timeout: 30000 });
    await login.close();
    return context;
  }
  const contexts = { ng: await signIn("admin@example.com") };
  if (state.ke_pay_runs) contexts.ke = await signIn("admin-ke@example.com");

  let failed = 0;
  for (const [name, route, o = {}] of SHOTS) {
    if (only && !only.split(",").includes(name)) continue;
    if (o.as && !contexts[o.as]) continue;
    const page = await (o.anon ? anon : contexts[o.as ?? "ng"]).newPage();
    try {
      // The app remembers a collapsed sidebar and every section opened: start each shot from the default menu.
      await page.addInitScript(() => {
        localStorage.removeItem("plutus.sidebar.sections");
        localStorage.removeItem("plutus.sidebar.collapsed");
      });
      await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 45000 });
      await page.waitForTimeout(1200);
      if (o.act) await o.act(page);
      await page.mouse.move(0, 0);
      await page.evaluate(() => document.activeElement?.blur());
      await page.screenshot({ path: path.join(outDir, `${name}.png`), clip: o.clip ? await o.clip(page) : undefined });
      console.log("ok", name);
    } catch (e) {
      failed += 1;
      console.log("FAILED", name, e.message.split("\n")[0]);
    }
    await page.close();
  }
  await browser.close();
  process.exitCode = failed ? 1 : 0;
})();
