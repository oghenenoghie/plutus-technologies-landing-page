/**
 * The product documentation at /docs: one guide per area of the app, each a list of sections.
 *
 * Guide text last rechecked against plutus-hr-system-frontend main at c398a577eafbdfcee079f0db6e3cc32f199d218c
 * (20 November 2026). The Accounting guide and the Payroll guide's payment outcomes were rechecked against
 * plutus-hr-system-frontend main at 25669feb464560a8bfbdfee3b5c49584e109db7e and plutus-hr-system main at
 * 7181e417ccddfd18548b7edf1a153121e47a2669 (3 December 2026). The Accounting guide's month and year close (lock-date) was
 * rechecked against plutus-hr-system-frontend main at a2b576f8f1d349f545b61f863c4aaaeeb2928247 and plutus-hr-system main at
 * 8a483a27b895ba01c3d276f4b91806666334f0ca (5 December 2026), as were the sections added or changed that day: invoice receipts,
 * direct receipts, the trial balance as at a date, journal reversal, the ledger-account bank reconciliation, the department
 * profit and loss account, the VAT report, the audit trail, segregation of duties, and expense claims.
 * On 17 December 2026 the guides were rechecked against plutus-hr-system-frontend main at
 * fa3aac59137ed7d6fdd15cc12356dbd21e47b4f5 and plutus-hr-system main at 19190a03569d3daddddbdbbbeff3e982c11685d2, for what
 * merged from 5 to 11 December: the finer accounting permissions, account-number ranges and account editing, tax codes and
 * their use on bills and invoices, departments on bills, invoices and direct expenditure, category codes and who maintains
 * categories, approval of direct expenditure, the self-approval rules, payroll-line allocation, the disbursement totals and
 * the employee import centre.
 * On 28 December 2026 they were rechecked against plutus-hr-system-frontend main at
 * 67aba50 and plutus-hr-system main at 03bf358, for the redesign of 27 December (sidebar, account menu, breadcrumbs,
 * sortable and paged lists, the Employees columns and CSV export, the Contact us page) and Desktop build 70. Every menu path
 * and label was compared with the app's source.
 * Screenshots are in public/docs/screens, all retaken that day from a local build of those two commits with fictional
 * organisations and sample figures. Refresh them whenever the corresponding app screen changes.
 * The control a step points at is outlined in gold.
 *
 * In step and point text, **double asterisks** mark a label exactly as it appears in the app.
 */

export type Role =
  | "admin"
  | "payroll_manager"
  | "accountant"
  | "hr_manager"
  | "manager"
  | "department_manager"
  | "auditor"
  | "employee";

export const ROLE_LABEL: Record<Role, string> = {
  admin: "Super Admin",
  payroll_manager: "Payroll Manager",
  accountant: "Accountant",
  hr_manager: "HR Manager",
  manager: "Manager",
  department_manager: "Department Manager",
  auditor: "Auditor",
  employee: "Employee",
};

export interface DocShot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface DocSection {
  id: string;
  title: string;
  /** Sidebar path in the app, from the top-level group down to the screen. */
  where?: string[];
  /** Roles that can make the changes described (others may only read, or not see the screen). */
  roles?: Role[];
  intro?: string;
  steps?: string[];
  points?: string[];
  note?: string;
  shots?: DocShot[];
  /** A country code: the section shows that country's payroll rules, from src/data/country-rules.json. */
  rules?: string;
}

export interface DocGuide {
  slug: string;
  title: string;
  summary: string;
  description: string;
  /** Screenshot for the guide's card on /docs, when its first one says little at card size. */
  cover?: string;
  sections: DocSection[];
}

// Pixel sizes of the WebP files. Everything else is 1600×1000.
const SIZES: Record<string, [number, number]> = {
  dashboard: [1600, 972],
  "account-menu": [1600, 622],
  "payroll-derivation": [1062, 1406],
  "payroll-derivation-ke": [1062, 990],
  "payment-outcomes": [1600, 1444],
  "direct-expenditure": [1600, 1092],
};

function shot(name: string, alt: string, caption: string): DocShot {
  const [width, height] = SIZES[name] ?? [1600, 1000];
  return { src: `/docs/screens/${name}.webp`, width, height, alt, caption };
}

const BOOKS: Role[] = ["admin", "payroll_manager", "accountant"];

export const DOC_GUIDES: DocGuide[] = [
  {
    slug: "getting-started",
    title: "Getting started",
    summary: "Create a workspace, set up your company, add your team and find your way around.",
    description:
      "Create a Plutus workspace, set up your company's statutory details, add users with the right roles and turn on two-step sign-in.",
    cover: "dashboard",
    sections: [
      {
        id: "create-workspace",
        title: "Create your workspace",
        intro: "A workspace is your organisation in Plutus. Whoever creates it becomes its Super Admin.",
        steps: [
          "On the sign-in page, choose **Set up your workspace**.",
          "Enter your company name and address, and choose your country: Nigeria, Ghana, Kenya, Rwanda, The Gambia or Côte d'Ivoire. The country sets your currency and the payroll rules Plutus applies.",
          "Enter your work email and a password of at least 8 characters, then choose **Create workspace**.",
        ],
        note: "In Nigeria, payroll works straight away. In the other five countries, an admin first enters a few figures under **Tax Settings**, before the first pay run. See the Payroll guide.",
        shots: [shot("signup", "The Set up your workspace form", "Sign-up asks for the company, its country, and your email and password.")],
      },
      {
        id: "sign-in",
        title: "Sign in",
        steps: [
          "Enter your email. Employees can use the login code on their employee record instead.",
          "Enter your password and choose **Sign in**.",
          "If you have turned on two-step sign-in, enter the 6-digit code from your authenticator app and choose **Verify code**.",
        ],
        note: "If your email belongs to more than one organisation, choose **Belong to multiple organisations?** and enter the organisation ID. If you can't sign in, **Contact us** at the foot of the page has our phone numbers and email.",
        shots: [shot("login", "The Plutus sign-in page", "One sign-in page for every role.")],
      },
      {
        id: "company-setup",
        title: "Set up your company",
        where: ["Company Info", "Company Information"],
        roles: ["admin"],
        steps: [
          "Check the **Country** panel shows the right country and currency. It can change only until the organisation has its first pay run or posted journal.",
          "Under **Company details and tax ID**, enter your company's tax ID, its address and its registration number (the RC number in Nigeria). They appear on invoices, payslips, statutory filings and generated documents.",
          "Under **Onboarding defaults**, set the **Default pay frequency**, and in Nigeria the **Default PFA** (pension fund administrator). New-hire forms start from these; existing employees are never changed.",
          "In Nigeria, choose the states you employ staff in under **States of operation**.",
          "Choose **Save setup**.",
        ],
        shots: [shot("setup", "The Company Information page", "The country, then the company's details and tax ID, with onboarding defaults further down.")],
      },
      {
        id: "users-and-roles",
        title: "Add users and choose their roles",
        where: ["Company Info", "Permissions"],
        roles: ["admin"],
        steps: [
          "Choose **New User**, then enter their email, role and an initial password.",
          "To change someone's role, select them, pick the new role and choose **Update Role**. It takes effect the next time they sign in.",
          "Under **Effective Permissions**, grant or revoke a single permission on top of the role. **Reset to Default** removes the override.",
        ],
        points: [
          "**Super Admin**: everything, including company setup, users and permissions.",
          "**Payroll Manager** and **Accountant**: payroll, accounting and inventory. Only an Accountant, besides a Super Admin, closes accounting periods and changes the accounting settings, account numbering and income and expenditure categories.",
          "**HR Manager**: every employee record, but never pay figures.",
          "**Manager**: their direct reports. **Department Manager**: the departments they head.",
          "**Auditor**: read-only everywhere, with pay figures masked.",
          "**Employee**: their own payslips, leave, expenses and documents in self-service.",
          "Accounting has a permission for each area, so one person's access can be narrowed or widened without changing their role. For example, revoking **accounting.payables.manage** stops someone recording vendors, bills and direct expenditure while they keep invoicing under **accounting.receivables.manage**. The others cover banking, fixed assets, budgets, financial statements, closing periods, accounting settings, tax settings and remittances, expenses and the audit log.",
        ],
        shots: [shot("permissions", "The Permissions page with a member selected", "Pick a member to see their role and every permission it grants.")],
      },
      {
        id: "two-step-sign-in",
        title: "Turn on two-step sign-in",
        where: ["Company Info", "Security"],
        roles: ["admin", "payroll_manager", "accountant"],
        intro: "Two-step sign-in (MFA) is optional for every role. You need an authenticator app on your phone, such as Google Authenticator, Authy or 1Password.",
        steps: [
          "Choose **Enable MFA**.",
          "Add the secret Plutus shows to your authenticator app.",
          "Enter the 6-digit code the app generates to confirm. From then on, signing in asks for a code after your password.",
        ],
        shots: [shot("security", "The Security & Access page", "Multi-factor authentication, roles and the audit log in one place.")],
      },
      {
        id: "find-your-way",
        title: "Find your way around",
        where: ["Overview"],
        intro:
          "The sidebar groups every screen by area. You only see the screens your role can open. Employees using self-service have no sidebar: everything they need is on one page, **My Workspace**.",
        points: [
          "**Overview** and **Notifications** are always on show at the top.",
          "**Analytics & Insights**: ten dashboards and custom reports.",
          "**HR**: **Workforce**, **Requests & Time** and **Company**, which holds policies, learning and performance.",
          "**Accounts**: **Payroll**, **Payables & Receivables** and **Financial Information**.",
          "**Inventory**: **Stock**, **Operations**, **Stock Control** and **Setup**.",
          "**Company Info**: company information, integrations, approval workflows, permissions and security.",
          "**Contact us**, **Help and guides** (this documentation) and **Sign out** stay at the foot.",
        ],
        steps: [
          "Choose a section, such as **Payroll**, to open or close its screens. Plutus remembers which sections you left open, in this browser.",
          "For more room, choose **Collapse sidebar** beside the Plutus name. The sidebar shrinks to icons: point at one to see its name, and choose a section's icon to open its screens in a menu. **Expand sidebar** brings the names back.",
          "On a phone or tablet, open the same menu with the menu button at the top left.",
          "To go straight to a screen, press Ctrl+K (⌘K on a Mac) or choose the search box at the top, and type part of its name. If your role can open the employee list, it finds employees too, by name, number or job title.",
          "The trail above a page's title shows where it sits in the menu. Inside a record, choose the screen's name in the trail to go back to its list.",
        ],
        note: "If a page fails to load, **This page couldn't be shown** appears in its place and the menu keeps working. Choose **Try again**, or open another page.",
        shots: [
          shot(
            "dashboard",
            "The Overview dashboard",
            "Headcount, payroll cost, attendance and pending approvals, above the workforce and department charts.",
          ),
          shot("sidebar-collapsed", "The sidebar collapsed to icons, with a section's menu open", "Collapsed, the sidebar leaves more room for the page. Each section's icon opens its screens."),
        ],
      },
      {
        id: "work-with-lists",
        title: "Sort and page through lists",
        intro:
          "Ten lists sort and page the same way: employees, departments, leave, expense claims, loans, pay runs, vendors and their bills, and customers and their invoices.",
        steps: [
          "Choose a column heading with arrows beside it to sort by it. Choose it again to reverse the order, and a third time to go back to the original order. Blank values always come last.",
          "When a list has more than 25 rows, use **Previous page** and **Next page** beneath it, or show 50 or 100 under **Rows per page**.",
        ],
        note: "On a phone, employees and pay runs show as cards instead of a table.",
      },
      {
        id: "account-menu",
        title: "Your account menu and getting help",
        intro: "Your name at the top right opens your account menu. It shows your role and the organisation you're signed in to.",
        points: [
          "**Notifications**, **Sign-in security** and **Company settings** are shortcuts, shown if your role can open those screens.",
          "**Contact us** has the phone numbers and email of Plutus Technologies, who develop and support Plutus. Choose a number or the email to call or write, or the copy button beside it.",
          "**Sign out** ends your session.",
        ],
        note: "Contact us is open to every role, and from the sign-in page without signing in. In Plutus Desktop it works offline.",
        shots: [
          shot("account-menu", "The account menu, open on the Overview page", "Shortcuts for your role, then Contact us and Sign out."),
          shot("contact", "The Contact Plutus Technologies page", "Our email and phone numbers, each with a button to copy it."),
        ],
      },
    ],
  },
  {
    slug: "accounting",
    title: "Accounting",
    summary:
      "Accounts, number ranges and categories, tax codes, invoices and receipts, bills and payments, journals and their reversal, bank and payroll reconciliation, statements, audit checks and closing the month and year.",
    description:
      "How to set up the chart of accounts and its number ranges, categories, posting accounts and tax codes, invoice customers and take part payments, record and pay vendor bills, record money received or spent without an invoice or bill, post and reverse journals, reconcile the bank and payroll payments, check the audit trail and segregation of duties, and close the month and the year in Plutus.",
    sections: [
      {
        id: "chart-of-accounts",
        title: "Chart of accounts",
        where: ["Accounts", "Financial Information", "General Ledger", "Chart of Accounts"],
        roles: BOOKS,
        intro:
          "Plutus starts you with the accounts payroll, tax, receivables, payables and fixed assets post to, marked **Default**, each with a number: **1000 Cash and Bank**, **4000 Revenue** and so on. Inventory adds its own accounts when you switch it on. An account's category decides where it's reported, and each category is numbered in its own four-digit range. The default ranges are below; a Super Admin or an Accountant can move them under **Accounting Settings**.",
        points: [
          "**1000–1499** current assets and **1500–1999** fixed (non-current) assets.",
          "**2000–2499** current liabilities and **2500–2999** non-current liabilities.",
          "**3000–3999** capital and reserves.",
          "**4000–4799** sales and **4800–4999** other income.",
          "**5000–5999** cost of sales and **6000–7999** overheads.",
        ],
        steps: [
          "Choose **New Account**.",
          "Choose its category. Plutus fills in the next free number in that category's range, next to the parent account if you choose one. Change it to any free number in the range if you prefer; a button beneath it puts the suggested number back. A number that isn't four digits, is outside the range or is already taken is flagged before you can save.",
          "To file it under another account, choose that account as its **Parent Account**. Only a header account of the same type can be a parent.",
          "Leave **Posting account (can receive journal entries)** ticked for an account you post to. Untick it to make a header that groups other accounts: it shows as **Group** in the chart and never takes a posting.",
          "Enter a name and choose **Create Account**.",
          "To rename or renumber an account, or move it to another category of the same type, choose **Edit** beside it, make the change and choose **Save**. Renumbering leaves past entries alone: ledger lines post to the account's code, which never changes.",
        ],
        note: "Accounts under a header are indented beneath it. Choose an account's **active** or **inactive** badge to switch it; an inactive account refuses new postings. An account numbered before its category's range moved shows **Outside range**: it keeps its number and keeps working, and only a new number given to it must be in the range. You can also add a sales account while writing an invoice, or a cost of sales or overhead account while recording a bill: choose **+ New Account** beside the account field.",
        shots: [shot("chart-of-accounts", "The Chart of Accounts", "Accounts by number, grouped into balance sheet and profit and loss ranges.")],
      },
      {
        id: "categories",
        title: "Income and expenditure categories",
        where: ["Accounts", "Financial Information", "General Ledger", "Categories"],
        roles: ["admin", "accountant"],
        intro:
          "Categories describe what money comes in for and goes out on, in your own words, and tie each one to an account in the chart: an income category to a sales or other income account, an expenditure category to a cost of sales or overhead account.",
        steps: [
          "Choose **Expenditure** or **Income** above the **Category catalogue**.",
          "Under **Create expenditure category** (or **Create income category**), enter a **Category code**: EXP-001 to EXP-999 for an expenditure category, INC-001 to INC-999 for an income one. Then a **Category name**, such as Office supplies, and, if you like, a description.",
          "Choose the **Mapped chart account**. Only active posting accounts of the matching type are offered. Then choose **Create category**.",
          "Choose **Deactivate** on a category you no longer use, and **Reactivate** to bring it back.",
        ],
        note: "On a vendor bill, choosing an expenditure category fills in its expense account; on a customer invoice, an income category fills in its revenue account. Plutus refuses a bill or invoice whose account doesn't match its category's account. Direct expenditure and expense claims are filed under expenditure categories too. Only a Super Admin or an Accountant can add or change categories; a Payroll Manager sees the catalogue read-only.",
        shots: [shot("categories", "The Income and Expenditure Categories page", "Expenditure categories, each mapped to an expense account; one deactivated.")],
      },
      {
        id: "posting-accounts",
        title: "Choose the accounts Plutus posts to",
        where: ["Accounts", "Financial Information", "Accounting Settings"],
        roles: ["admin", "accountant"],
        intro:
          "Invoices and receipts, bills and payments, credit notes, payroll, statutory remittances, loans, expense claims, fixed assets, withholding tax and bank accounts post to standard accounts: the default cash account, accounts receivable and payable, input and output VAT, PAYE and the other payroll liabilities, and so on. **Posting account mappings** says which account in your chart plays each part.",
        steps: [
          "Find the role, for example **ACCOUNTS RECEIVABLE** or **VAT OUTPUT**. Beneath it are the type of account it needs and the account it uses now.",
          "Pick another account from its list. Only active posting accounts of the right type are offered.",
          "Choose **Save**.",
        ],
        note: "A change applies to postings from then on; journals already in the books keep the accounts they were posted to. Payroll Managers and Auditors can see the mappings, but only a Super Admin or an Accountant can change them.",
        shots: [shot("posting-accounts", "Posting account mappings on the Accounting Settings page", "Each role, the type of account it needs, and the account it posts to now.")],
      },
      {
        id: "account-numbering",
        title: "Set the account-number ranges",
        where: ["Accounts", "Financial Information", "Accounting Settings"],
        roles: ["admin", "accountant"],
        intro:
          "**Account numbering** holds the four-digit range each category of account is numbered in. New accounts take the next free number in their category's range.",
        steps: [
          "Under **Account numbering**, change the **Range** of any category you want to move. The **Default** column shows where it started.",
          "Choose **Save ranges**. A range that isn't four digits, ends before it starts or overlaps another category's is flagged, and nothing is saved until it's fixed.",
          "**Restore default ranges** puts every category back, after you confirm.",
        ],
        points: [
          "Changing a range never renumbers an account. An account left outside its category's new range keeps its number and keeps working, and the category says how many there are. Only a new account's number, or a number you change, is checked against the range.",
          "The card reads **Default ranges** until a range is changed, then **Custom ranges**.",
          "Below it, **Proposed default chart of accounts** offers **Preview template**: a suggested numbered chart set against yours, marking each of its accounts **In your chart**, **Not in your chart**, **Outside your range** or **Number used by** another account. It is pending accountant review and only a reference: nothing in it is ever applied to your chart.",
        ],
        note: "Payroll Managers and Auditors see the ranges read-only.",
        shots: [shot("account-numbering", "The Account numbering card on the Accounting Settings page", "Each category's range beside its default. Overheads have been moved to 6000–7499.")],
      },
      {
        id: "tax-codes",
        title: "Tax codes",
        where: ["Accounts", "Financial Information", "Tax Codes"],
        roles: ["admin"],
        intro:
          "A tax code names a kind of VAT or withholding tax, such as standard-rated VAT or withholding tax on services, so a bill or invoice can pick it instead of having the VAT keyed in. A code holds no rate: Plutus looks the rate up in the compliance rules for your country on the document's date.",
        steps: [
          "Choose **New Tax Code**. Enter a **Code** of 2 to 32 capital letters, digits, hyphens or underscores, such as VAT-STD, and a **Name**.",
          "Choose the **Kind**: VAT or withholding tax. For VAT, choose the **Treatment**: standard rate, zero-rated, exempt or out of scope. For withholding tax, choose the **Category**; the list comes from the compliance rules.",
          "Add a **Description (optional)** if you like, and choose **Create Tax Code**. There is no rate to enter.",
        ],
        points: [
          "The list shows each code's kind, what it applies to, its **Current rate** for your country today with where that rate comes from, and the GL accounts it posts to. Zero-rated shows 0%, exempt and out of scope show **No VAT**, and a code the rules give no rate for shows **No sourced rate** with the reason.",
          "A code's GL accounts are the posting account mappings: input and output VAT for a VAT code, withholding tax payable and receivable for a withholding tax code. A role that isn't mapped shows **Not mapped**.",
          "Pick a VAT code on a customer invoice or a vendor bill, and a withholding tax code on a vendor bill. Plutus works out the rate for the document's date and your country and keeps the rate, label and amount on the document, so a later rule change doesn't rewrite it. An inactive code, or one with no sourced rate, is refused.",
          "**Deactivate** asks you to confirm. A deactivated code stays listed, but can't be picked on new documents or reactivated.",
          "Outside Nigeria, VAT and withholding tax rates aren't approved yet, so codes there show **No sourced rate** and bills and invoices take VAT entered by hand.",
        ],
        note: "Only a Super Admin can add or deactivate tax codes. Payroll Managers, Accountants and Auditors can read the list.",
        shots: [shot("tax-codes", "The Tax Codes page", "VAT and withholding tax codes, each with the rate the rules give today, its source and its GL accounts.")],
      },
      {
        id: "invoices",
        title: "Invoice customers and record receipts",
        where: ["Accounts", "Payables & Receivables", "Customers"],
        roles: BOOKS,
        steps: [
          "Add the customer first: **Customer List**, then **New Customer**, with their name, contact email and phone, Tax ID and address.",
          "Choose **New Customer Invoice**. Pick the customer and enter the issue date, due date, revenue account, amount and a description. To classify the sale, pick an **Income category (optional)** and its revenue account is filled in for you. Leave the invoice number blank for the next one in sequence (INV-0001, INV-0002, …).",
          "For VAT, pick a **VAT tax code (optional)** and Plutus works it out from the code's rate on the issue date, or leave **Use manual VAT treatment** and choose the VAT yourself. To count the sale in a department's profit and loss account, pick its **Department (optional)**.",
          "Leave **Post to the books now** ticked to record the revenue and the amount receivable straight away. Untick it to keep a draft, and post it later with **Send**.",
          "When the customer pays, choose **Receipts & Balance**. **Amount received** starts at the balance due: change it for a part payment (it can't be more than the balance). Choose the **Deposit account** it was paid into, an active cash or bank account, and choose **Record Receipt**. Record each further payment the same way.",
        ],
        points: [
          "Each receipt debits the cash or bank account and credits accounts receivable; revenue and VAT aren't posted again. The invoice stays **sent** while a balance is due, and shows **paid** once it's cleared.",
          "**Receipts & Balance** lists every receipt with the invoice total, the amount received and the balance due. To undo a receipt, enter a **Reason for receipt reversal** and choose **Reverse** beside it: Plutus posts a reversing journal and the amount is due again.",
          "**Void** cancels a draft. Once an invoice is in the books, reduce or cancel it with a **Credit Note**.",
          "**View & Print** shows the invoice with both parties' addresses and Tax IDs, ready to print. **PDF** downloads it and **Email** sends it.",
          "**Recurring** sets up invoices that repeat on a schedule.",
        ],
        shots: [shot("invoices", "The Customers page listing invoices", "Each invoice's status, what has been received and what is still due, and the actions that apply to it.")],
      },
      {
        id: "bills",
        title: "Record and pay vendor bills",
        where: ["Accounts", "Payables & Receivables", "Vendors"],
        roles: BOOKS,
        steps: [
          "Add the vendor first: **Vendor List**, then **New Vendor**, with their Tax ID and address.",
          "Choose **New Vendor Bill**. Enter the vendor, bill number, bill date, due date, expense account (cost of sales or an overhead) and the amount before VAT. To classify the cost, pick an **Expenditure category (optional)** and its expense account is filled in for you. To charge it to a department, pick its **Department (optional)**.",
          "For VAT, pick a **VAT tax code (optional)** and Plutus works it out from the code's rate on the bill date, or leave **Use manual VAT treatment** and enter the VAT on the supplier's invoice.",
          "For withholding tax, pick a **Withholding tax code (optional)**, or leave **Use manual WHT category** and choose the **WHT Category**: None, Goods or Services. Plutus works out the withholding tax.",
          "If the bill is for stock you have received, link it to the goods receipt.",
          "Leave **Post to the books now (approve)** ticked to approve it straight away: the expense goes to the profit and loss account and the amount to Accounts Payable until it's paid. Untick it to leave the bill for someone else to **Approve**.",
          "To pay it, choose **Record Payment**. Enter the amount, which can be part of what's outstanding, choose the company bank account under **Pay from bank account** and choose **Record payment**. Pay the rest the same way later.",
        ],
        points: [
          "Under each bill's net payable, Plutus shows how much has been paid and how much is still due. The bill shows **partially paid** until nothing is outstanding, then **paid**.",
          "While a bill isn't fully paid, **Record Payment** also lists its payments. To undo one, enter a **Reason for reversal** and choose **Reverse payment** beside it: Plutus posts a reversing journal and the amount is outstanding again.",
          "**Attachments** keeps the vendor's invoice, a receipt or other papers with the bill. Give each an **Attachment title** and upload a PDF, image or Word document of up to 10 MB; **Open file** opens a saved one.",
          "**Void** cancels a draft bill. **Cancel & Reverse** cancels an approved bill, paid or not: Plutus reverses each of its payments first, then the approval journal. The original and reversing entries all stay in the books.",
          "A bill number can be used once for each vendor; two vendors' bills can carry the same number.",
          "If **Vendor Bills** has approval steps under **Company Info → Approval Workflows**, whoever entered a bill can't approve or reject it.",
        ],
        note: "Net payable is the amount plus VAT, less withholding tax. **View & Print** shows the bill ready to print, with whether it's in the books yet. Each bill keeps a **History** of what happened to it.",
        shots: [shot("bills", "The Vendors page listing bills", "Under each bill's net payable, what has been paid, what is still due and the VAT. BL-2290 is partly paid.")],
      },
      {
        id: "direct-expenditure",
        title: "Record money already spent",
        where: ["HR", "Requests & Time", "Expenses"],
        roles: BOOKS,
        intro:
          "For a cost paid on the spot, with no vendor bill, record a direct expenditure. Someone else approves it first. On the final approval Plutus posts it, dated the payment date: Dr the category's expense account, Cr cash or the company bank account it was paid from.",
        steps: [
          "Under **Record direct expenditure**, choose the **Expenditure category**. Its **Mapped expense account** is shown beside it; the cost always goes there.",
          "Enter the **Payment date** and the **Amount**. To charge the cost to a department, pick its **Department (optional)**.",
          "Under **Paid from**, choose **Cash** or **Company bank account**, and for a bank payment pick the account.",
          "Fill in **Payee (optional)** and **Reference (optional)** if you have them, and the **Description**, then choose **Submit expenditure for approval**. Nothing is in the books yet.",
          "Another user chooses **Approve** or **Reject** beside it under **Recent direct expenditures**. The final approval posts the journal; a rejection posts nothing.",
        ],
        points: [
          "Whoever submitted an expenditure can't approve or reject it, even a Super Admin. With no approval steps set up, any other Super Admin, Payroll Manager or Accountant can decide it; **Direct Expenditures** can be given steps of its own under **Company Info → Approval Workflows**.",
          "Each expenditure shows its status: pending approval, approved or rejected.",
          "When it's approved, Plutus checks again that the category, its expense account, the account it was paid from and the department are still active, and that the payment date isn't on or before the lock date or in a closed period.",
          "Only an active expenditure category can be chosen. Set them up under **Categories** on the General Ledger page.",
        ],
        note: "Money an employee spent and wants back is an expense claim, not a direct expenditure.",
        shots: [shot("direct-expenditure", "The Record direct expenditure form, filled in", "A cash payment for office supplies, ready to submit, above recent expenditures waiting for approval or approved.")],
      },
      {
        id: "direct-receipts",
        title: "Record money received without an invoice",
        where: ["Accounts", "Payables & Receivables", "Direct Receipts"],
        roles: BOOKS,
        intro:
          "For income that arrives with no customer invoice behind it, such as a cash sale, record a direct receipt. Plutus posts it straight away: Dr cash or the company bank account, Cr the income category's revenue account and, if VAT was charged, Cr output VAT.",
        steps: [
          "Set up an income category first, from **Categories** on the General Ledger page. A receipt takes its revenue account from its category.",
          "Choose **Record receipt** and pick the **Income category**. The account it posts to is shown beneath it.",
          "Enter the **Date received**. Under **Received into**, choose **Cash** or **Company bank account**, and for a bank receipt pick the account.",
          "Enter the **Amount excluding VAT** and, if VAT was charged, the **Output VAT (optional)**. VAT is entered as an amount; Plutus doesn't work it out from a rate.",
          "Fill in **Received from (optional)** and **Reference (optional)** if you have them, and the **Description**. Check the **Total received**, then choose **Record receipt**.",
        ],
        points: [
          "**Receipts** lists each one, newest first, with its net amount, VAT, total and status.",
          "To undo a receipt, choose **Cancel** beside it, give a **Reason** and choose **Cancel receipt**. Plutus reverses its journal, dated today or the receipt's date if that is later. The receipt stays listed as cancelled.",
          "A receipt that charged VAT counts as output VAT in the **VAT Report** for the month it was received, unless it has been cancelled.",
          "A date on or before the lock date, or in a closed period, is refused.",
        ],
        shots: [
          shot("direct-receipts", "The Direct Receipts page", "Net amount, VAT and total for each receipt. A cancelled receipt stays listed, with its reason."),
          shot("direct-receipt-new", "The Record a direct receipt form", "A bank receipt with output VAT entered as an amount, and the total received."),
        ],
      },
      {
        id: "fixed-assets",
        title: "Fixed assets and depreciation",
        where: ["Accounts", "Financial Information", "Fixed Assets"],
        roles: BOOKS,
        steps: [
          "Choose **New Fixed Asset** and say how it comes onto the books: bought now (paid from Cash and Bank), already owned before Plutus (an opening balance, with the depreciation it has built up), or leased (a right-of-use asset against a lease liability, with the lease term).",
          "Pick an **Asset Category** to fill in its usual depreciation, or choose **+ New Category** to make one.",
          "Choose the method: **Straight line** (a yearly rate of cost, or spread over the useful life), **Reducing balance** (the rate applied to net book value each year) or **Write off at once**.",
          "For regular monthly posting, choose **Run Monthly Depreciation**. Plutus posts one month's depreciation (or amortisation for leased assets) for every active asset, using each asset's method and rate.",
          "For a year-end catch-up, choose **Year-End Depreciation** and the year. Plutus calculates the charge for the months each asset was held and dates the year-end posting 31 December.",
        ],
        points: [
          "The register also offers **Depreciate** or **Amortise** for an individual active asset, and **Run Monthly Depreciation** for all active assets. The year-end action is a separate year-end calculation; use the monthly action for routine monthly postings.",
          "Leased assets have their own register, are amortised the same way, and take **Lease Payment** to reduce the lease liability.",
        ],
        shots: [shot("fixed-assets", "The Fixed Assets register", "Cost, accumulated depreciation and net book value, with the register's actions above.")],
      },
      {
        id: "journals",
        title: "General ledger and journal entries",
        where: ["Accounts", "Financial Information", "General Ledger"],
        roles: BOOKS,
        intro:
          "The trial balance lists every account with its debits, credits and balance, grouped under Assets, Liabilities, Equity, Revenue and Expenses, with a total for each group and a grand total. Payroll, invoices, bills, payments and inventory post here on their own. A journal you enter by hand needs someone else's approval before it reaches the books.",
        steps: [
          "Choose **New Journal Entry**. Enter the **Journal date** and a description.",
          "Add a line for each account, with the side (debit or credit) and the amount; **Add Line** adds another.",
          "Choose **Post Entry** once total debits equal total credits. This submits the journal for approval: it waits under **Manual Journals Awaiting Approval** and nothing is in the books yet.",
          "Another user chooses **Approve** or **Reject**. On the final approval, Plutus posts the journal on its journal date.",
        ],
        points: [
          "Whoever submitted a journal can't approve or reject it. With no approval steps set up, any other Super Admin, Payroll Manager or Accountant can decide it; **Manual Journals** can be given steps of its own under **Company Info → Approval Workflows**.",
          "The lock date is checked when the journal is approved, not when it's submitted. A header account or an inactive account can't take a line.",
          "**Ledger Entries**, below the trial balance, lists every posting line. Search by description or account, or filter by department.",
          "Choose an **As at** date to see the trial balance, and the position cards above it, as they stood at the end of that day; **Show everything** returns to all dates. Lines count by their accounting date. If total debits and total credits ever differ, the trial balance says **Out of balance** and by how much.",
        ],
        shots: [
          shot("general-ledger", "The General Ledger page", "The ledger position and the trial balance, grouped by account type."),
          shot("journal-approval", "Manual journals awaiting approval", "A journal the accountant submitted, waiting for someone else to approve it."),
        ],
      },
      {
        id: "account-ledger",
        title: "Drill into an account",
        where: ["Accounts", "Financial Information", "General Ledger"],
        roles: BOOKS,
        steps: [
          "In the trial balance, choose an account's name.",
          "Its page shows the **Opening balance**, the **Closing balance** and, under **Transaction history**, each journal line: the date, the journal or source it came from, the description, the debit or credit, and the **Running balance** after it.",
          "Choose **From** and **To** dates to look at one period; the opening balance is then everything before the From date. **Clear dates** goes back to the whole history.",
        ],
        note: "Lines are dated by their journal's own date and listed in date order. If more than 500 lines match, the first 500 are shown; narrow the dates to see the rest. **Back to General Ledger** returns to the trial balance.",
        shots: [shot("account-ledger", "The Rent account's ledger", "Each journal line with the running balance after it. A reversed journal and its reversal carry badges.")],
      },
      {
        id: "reverse-journal",
        title: "Reverse a manual journal",
        where: ["Accounts", "Financial Information", "General Ledger"],
        roles: BOOKS,
        intro:
          "A posted journal is never edited or deleted. If a manual journal was wrong, reverse it: Plutus posts a new journal with every line mirrored, and the two stay linked in the ledger.",
        steps: [
          "In the trial balance, choose an account the journal posted to. Under **Transaction history**, choose the journal's source to open it with its date, reference, description and lines.",
          "Choose **Reverse journal**. Enter a **Reason**, such as posted to the wrong account, and the **Reversal date**: today unless you change it, and never before the journal's own date.",
          "Choose **Reverse journal** in the form to post the reversal.",
        ],
        points: [
          "In the account's history, the original carries a **Reversed** badge and the new journal a **Reversal** badge. Choose either badge to open the other journal; the reversal shows its **Reason for reversal**.",
          "Only a manual journal is reversed here. A journal posted by a document, such as a bill, invoice, payment, receipt, pay run, fixed asset or inventory document, is corrected from that document: void the bill, reverse the pay run, cancel the direct receipt, and so on.",
          "A journal that has already been reversed, or is itself a reversal, can't be reversed again.",
          "The reversal date must be open: not on or before the lock date, and not in a closed period.",
        ],
        shots: [shot("reverse-journal", "A manual journal opened from an account's ledger", "Its date, description and lines, with Reverse journal below.")],
      },
      {
        id: "bank-reconciliation",
        title: "Reconcile the bank",
        where: ["Accounts", "Financial Information", "Bank Reconciliation"],
        roles: BOOKS,
        intro:
          "Reconcile each company bank account on the **By Bank Account** tab: bring in the statement, match its lines to the ledger, then complete and lock the statement period.",
        steps: [
          "Choose **New Bank Account** and enter the bank name, account number, account name and the ledger account it maps to. Choose the account to work on from the list.",
          "Choose **Import Statement (CSV / Excel)** to load the bank's statement file, or **Add Statement Line** to key in one line: the date, description, money in or out, and amount.",
          "Under **Statement Period Control**, enter the **Statement Start** and **Statement End** dates and the **Opening Balance** and **Closing Balance** from the statement, then choose **Create Statement Period**.",
          "Beside each line under **Unmatched Statement Lines**, choose **Match One** and tick the ledger entries it covers, or **Split Match** when one bank line pays or receives two or more of them. Plutus allocates only when the ticked entries add up exactly to the statement amount.",
          "For a bank charge or other item that isn't in the books yet, use **Audited Bank Adjustments**: the date, the **Signed Amount** (positive in, negative out), the **Offset Account Code** (for example bank_charges) and a reason, then **Post Adjustment**. Plutus posts the journal and matches it to the statement.",
          "When nothing is left unmatched, choose **Complete & Lock**. Create the next statement period the same way.",
        ],
        points: [
          "A statement file is a UTF-8 CSV or an Excel workbook with a header row and up to 5,000 rows. It needs a date column (headed Date, Statement Date or Transaction Date), a description (Description, Details, Narration, Transaction Details or Particulars), and either an Amount column, with money out negative or in brackets, or separate Debit and Credit columns. Dates can read 2026-12-31, 31/12/2026 or 31-12-2026.",
          "Importing skips any line already on the account with the same date, description and amount, and says how many it skipped.",
          "A period completes only when every statement line in it is matched and the opening balance plus its lines equals the closing balance. Once completed it is locked: its lines can't be changed, and nothing can be imported or added in its dates.",
          "To undo an adjustment while its period is open, choose **Reverse** beside it with a date and reason. Plutus posts a correcting journal; the original stays in the books.",
          "**Export Reconciliation CSV** downloads the reconciliation. Salary payments are reconciled on the **Payroll** tab, below.",
          "**By Ledger Account (read-only)** keeps the lines recorded under the older reconciliation by ledger account, as history: they can no longer be imported, matched or unmatched. Enter any line still marked Unmatched on the **By Bank Account** tab, by adding it or importing the statement, and match it there.",
        ],
        note: "The **Bank Balance**, **Ledger Balance** and **Difference** update as you match. When every line is matched, both lists read “Nothing outstanding”.",
        shots: [shot("bank-reconciliation", "The Bank Reconciliation page", "Unmatched statement lines on the left, unmatched ledger entries on the right.")],
      },
      {
        id: "payroll-reconciliation",
        title: "Reconcile payroll payments",
        where: ["Accounts", "Financial Information", "Bank Reconciliation"],
        roles: BOOKS,
        intro:
          "The **Payroll** tab ties the salary payments on a bank statement to the payslips of posted pay runs, so you can see who has been paid in full, who in part, and what is still unexplained. It records what the bank shows; it never sends money or changes a payslip.",
        steps: [
          "Import the statement on the **By Bank Account** tab first.",
          "On the **Payroll** tab, choose the **Company bank account** and a **Locked payroll run**.",
          "Under **Unclassified outgoing transactions**, choose **Mark as payroll** on each line that is a salary payment. Other payments stay in the ordinary bank reconciliation, and Plutus won't allocate them to payslips.",
          "Under **Statement allocation summary**, allocate each payroll line: pick the **Employee / payslip**, enter the **Amount** and choose **Allocate**. One bulk transfer can be spread over many payslips, and a payslip paid in instalments can take several lines; an amount can't be more than is left on either.",
          "Where the bank's description carries an employee's number or full name, **Suggested employee matches** lists the likely payslips, with the evidence and whether the amount matches exactly. Choose **Confirm suggestion** to allocate one; nothing is allocated until you do.",
        ],
        points: [
          "**Payroll reconciliation exceptions** lists what needs a look: a payroll line with an unallocated balance, allocations that come to more than the line, and allocations to a pay run that has since been reversed. Its cards count total, open and resolved exceptions, the open exposure, partial settlements and unmatched lines. Filter by statement date, and choose **Export CSV** for a copy.",
          "To close an exception, write what you found (at least 5 characters) and choose **Resolve exception**. The note goes into the audit trail; the bank line and its allocations stay as they are.",
          "**Payroll reconciliation operations report** shows, for the dates you choose, each payroll line as fully settled, partially settled or unmatched, with the amounts allocated and outstanding, open exceptions and the statement periods covering those dates. **Export CSV** downloads it.",
          "**Payroll reconciliation audit history** lists every classification, allocation, exception resolution and completed period on the account, with who did it.",
          "A statement period that contains payroll lines can only be completed once each of them is fully allocated to payslips.",
        ],
        shots: [shot("payroll-reconciliation", "The Payroll tab of Bank Reconciliation", "The bank account and locked pay run, then the outgoing lines not yet marked as payroll.")],
      },
      {
        id: "statements",
        title: "Profit and loss, and the balance sheet",
        where: ["Accounts", "Financial Information", "Profit and Loss Account"],
        roles: BOOKS,
        intro: "Both statements are computed live from the general ledger, so they always match it.",
        steps: [
          "For the profit and loss account, choose the **From** and **To** dates. It shows sales less cost of sales as gross profit, adds other income, then deducts overheads to arrive at net profit or loss.",
          "To see one department, choose it under **Department**; **All departments** shows the whole company. A department's statement counts only ledger lines allocated to it: payroll for its staff, and the sales on invoices, the costs on bills and the direct expenditure given that department. Postings without a department, such as depreciation, are left out.",
          "For the balance sheet (under **Balance Sheet**), choose the **As at** date. It runs top to bottom: fixed assets, current assets, less current liabilities, net assets, then capital and reserves.",
          "Choose **PDF** to download either statement, or **Email** to send it. A department's profit and loss account downloads and sends for that department.",
        ],
        note: "The **Profit and Loss Reserve** in capital and reserves carries the profit or loss to date. Depreciation and lease amortisation appear in the figures only after they have been posted from the Fixed Asset Register (monthly or by the year-end run). The balance sheet also reports fixed assets at cost less accumulated depreciation/amortisation; the asset-by-asset breakdown is in the register.",
        shots: [
          shot("financial-statements", "The Profit and Loss Account", "Sales, cost of sales, other income and overheads by account, for the dates and department you choose."),
          shot("balance-sheet", "The Balance Sheet", "Fixed assets at cost less depreciation, then current assets, less the liabilities due within a year."),
        ],
      },
      {
        id: "vat-report",
        title: "Monthly VAT Report",
        where: ["Accounts", "Financial Information", "VAT Report"],
        roles: [...BOOKS, "auditor"],
        intro:
          "The monthly VAT Report brings together VAT charged on customer invoices and VAT charged on vendor bills, then shows the net amount payable or refundable for the selected month.",
        steps: [
          "Open **VAT Report** under **Accounts → Financial Information**. The report defaults to the current month; use the **Month** selector to choose another month.",
          "Review **Output VAT**: VAT charged on invoices sent in the selected month and VAT entered on direct receipts received in it, less VAT reversed by credit notes issued in that month.",
          "Review **Input VAT**: VAT charged on vendor bills approved in the selected month.",
          "Compare the two figures in **Summary**. A positive net is **Net VAT payable**; a negative net is a VAT credit shown as **Net VAT refundable (credit)**; zero is shown as **Net VAT**.",
          "Use the sales and purchases tables to review documents grouped by VAT treatment/rate, including standard-rated, other rates, zero-rated and exempt documents. The **Documents** table lists the date, type, number, customer or vendor, rate, net amount and VAT amount.",
          "Choose **Print** for a print-ready report, or **PDF** to download the monthly VAT report.",
        ],
        note:
          "Invoices count once sent (including invoices later marked paid); vendor bills count once approved (including bills later partly or fully paid); credit notes count in the month they are issued; direct receipts count unless cancelled, with their rate shown as **VAT (amount entered)**. Draft invoices and draft bills are excluded and their counts are shown when present. The report follows each document's own date, not its payment date. It is a supporting schedule: check the figures against the tax authority's return before filing. The report currently offers print and PDF output; it does not provide an Excel export.",
        shots: [shot("vat-report", "The VAT Report for October 2026", "Output VAT from direct receipts, no input VAT, and the net payable.")],
      },
      {
        id: "audit-trail",
        title: "Search the audit trail",
        where: ["Accounts", "Financial Information", "Audit Trail"],
        roles: [...BOOKS, "auditor"],
        intro: "The audit trail lists every recorded action, most recent first: when it happened, who did it, the action and what it was done to.",
        steps: [
          "Under **Filters**, narrow the list by **Entity Type**, **Action** (for example leave_request.approve), **Actor** or the **From** and **To** dates, then choose **Apply**. **Clear** removes the filters.",
          "Choose a name in the **Actor** column to see only that person's events.",
          "Choose **Details** on an event to see what was recorded with it, and **Hide** to close it.",
          "Set how many events a page shows under **Per page**, and use **Newer** and **Older** to page through.",
        ],
        note: "An end date before the start date is flagged and not applied. An action taken by the system rather than a person, such as a scheduled job, shows **System** as the actor.",
        shots: [shot("audit-trail", "The Audit Trail filtered to bills", "Each action on a bill, most recent first, with the role of the user who took it.")],
      },
      {
        id: "segregation-of-duties",
        title: "Check segregation of duties",
        where: ["Accounts", "Financial Information", "Segregation of Duties"],
        roles: [...BOOKS, "auditor"],
        intro:
          "This report lists transactions where one login took two steps that should be split between two people, such as entering and approving the same bill. It only flags them; it doesn't block anything.",
        steps: [
          "Under **Filters**, enter the **From** and **To** dates, which are when the second step was taken (leave them empty for all time), and pick a **Check**, or **All checks**. Choose **Apply**.",
          "**Findings** lists each transaction with the check it failed, the login, and the first and second steps, most recent second step first.",
          "Choose **Export CSV** to download the findings for the same dates.",
        ],
        points: [
          "The checks: a manual journal approved by the person who submitted it; a vendor bill entered and approved, or approved and paid, by the same person; an expense claim or loan approved by the employee it belongs to, or approved and then reimbursed or disbursed by the same person; a pay run prepared and locked, or locked and marked paid, by the same person; a bank reconciliation started and closed by the same person; and a contractor invoice entered and paid by the same person.",
          "**Checks run** shows where each check finds who took each step, the transaction's own records or the audit log, and how many it found.",
          "**What this report can't see** lists its blind spots, so an empty report isn't over-read. Steps read from the audit log are only seen since audit logging began. Steps run by a scheduled job record no login. Direct expenditures aren't checked: Plutus refuses to let whoever submitted one approve it, and those recorded before approval was required were posted in one step, with no approver to compare. Customer invoices and receipts, fixed assets, inventory documents and HR requests such as leave aren't covered.",
        ],
        shots: [shot("segregation-of-duties", "The Segregation of Duties report", "Two findings: a bill entered and approved by one person, and a pay run prepared and locked by one person.")],
      },
      {
        id: "lock-date",
        title: "Close a month, and the year",
        where: ["Accounts", "Financial Information", "Accounting Settings"],
        roles: ["admin", "accountant"],
        steps: [
          "Choose the date in **Lock the books up to**.",
          "Choose **Save lock date**. Nothing can then be posted on or before it: no journals, bills, invoices, payroll or inventory documents.",
          "If you need to reopen a period, choose **Remove lock** and confirm. This removes the posting restriction, including for periods already reported, so use it only when authorised.",
        ],
        points: [
          "Under **Accounting periods**, choose **Set up a fiscal year**, enter the **Fiscal year** and its **First month**, and choose **Set up year**: Plutus creates its twelve monthly periods. Choose **Close** beside a month once it has been reviewed. Nothing dated in a closed period can be posted, the same as a date under the lock. **Reopen** asks for a reason of at least 5 characters, which is kept.",
          "Under **Year-end close**, enter the **Fiscal year** and choose **Close fiscal year**. Every period of the year must be closed first. Plutus posts one closing journal, dated the year's last day, that moves every revenue and expense balance for the year to retained earnings. The year's profit and loss report is unchanged.",
          "While a year is closed, none of its periods can be reopened. **Reopen fiscal year** asks for a reason and reverses the closing journal, and the periods stay closed: to post an adjustment, reopen its period, then close that period and the year again.",
          "Only a Super Admin or an Accountant can set up, close or reopen periods and years; the other accounting roles see them read-only.",
        ],
        note: "Only a Super Admin or an Accountant can change the lock date. On the same page, **Statutory remittances** decides whether marking a statutory liability as remitted also posts the payment, **Posting account mappings** chooses the accounts postings go to, and **Account numbering** sets each category's number range.",
        shots: [
          shot("accounting-settings", "The Accounting Settings page", "The lock date, then the 2026 accounting periods with January to September closed."),
          shot("year-end-close", "The Year-end close card", "Fiscal year 2026 can't be closed yet: three of its periods are still open."),
        ],
      },
    ],
  },
  {
    slug: "inventory",
    title: "Inventory",
    summary: "Items and warehouses, purchase orders, receiving, issues, transfers, counts and reports.",
    description:
      "How to switch on Plutus Inventory, set up items and warehouses, raise purchase orders, receive goods, move stock and read the stock reports.",
    sections: [
      {
        id: "switch-on",
        title: "Switch on inventory",
        where: ["Inventory", "Setup", "Inventory Settings"],
        roles: BOOKS,
        steps: [
          "Choose **Switch on**.",
          "Under **Operations**, set the receiving tolerance, which documents need approval, and the limit above which stock gains need approval.",
        ],
        points: [
          "Stock is valued at weighted-average cost: one average per item across all warehouses.",
          "Receipts, issues, adjustments and transit losses post balanced journals to the general ledger. Plutus adds the inventory accounts to your chart for you.",
          "Switching inventory off hides it but keeps every record.",
        ],
        shots: [shot("inventory-settings", "The Inventory Settings page", "The module status, costing method and the ledger accounts inventory posts to.")],
      },
      {
        id: "items",
        title: "Create and manage items",
        where: ["Inventory", "Stock", "Items"],
        roles: BOOKS,
        steps: [
          "Choose **New Item**. Enter the SKU, name, type, base unit and category.",
          "Set the reorder level, default cost and preferred vendor, and switch on lot and expiry tracking if you need it.",
          "Choose **Units** on an item to add alternative units, such as a box of 12.",
        ],
        shots: [shot("inventory-items", "The Items list", "Stock on hand, average cost and value for every item; out-of-stock items are flagged.")],
      },
      {
        id: "warehouses",
        title: "Set up warehouses",
        where: ["Inventory", "Stock", "Warehouses"],
        roles: BOOKS,
        steps: [
          "Choose **New Warehouse** and enter a code and a name.",
          "Add a branch and address if you like.",
          "Use the warehouse when receiving, issuing, transferring or counting stock.",
        ],
      },
      {
        id: "purchase-orders",
        title: "Raise a purchase order",
        where: ["Inventory", "Operations", "Purchase Orders"],
        roles: BOOKS,
        steps: [
          "Choose **New Purchase Order**. Pick the vendor and enter the order date, expected delivery and the warehouse to deliver to.",
          "Add a line for each item, with the quantity, unit, unit price, and any discount or tax.",
          "Choose **Save draft**, then **Submit for approval**.",
          "Once it is approved, choose **Issue to vendor**.",
        ],
        note: "An order posts nothing to the ledger; it is a commitment. If the rest of an order will not arrive, choose **Close short**.",
        shots: [shot("inventory-po-new", "The New Purchase Order form", "Price, discount and tax per line, with the order total below.")],
      },
      {
        id: "receive-goods",
        title: "Receive goods",
        where: ["Inventory", "Operations", "Purchase Orders"],
        roles: BOOKS,
        steps: [
          "Open the issued order and choose **Receive goods**.",
          "The quantities start at what is outstanding. Change them if less arrived, and give a reason for anything you reject.",
          "Enter the lot and expiry date for tracked items.",
          "Choose **Save draft**, then **Post receipt**. The stock goes into the warehouse, and its value is accrued as goods received not invoiced.",
          "When the vendor's bill arrives, record it and link it to the goods receipt. That clears the accrual.",
        ],
        shots: [
          shot("inventory-po", "An issued purchase order", "Receive goods opens a receipt with the outstanding quantities filled in."),
          shot("inventory-grn", "A posted goods receipt", "Accepted and rejected quantities, lots and expiry dates, and the value accrued."),
        ],
      },
      {
        id: "stock-issues",
        title: "Request and issue stock",
        where: ["Inventory", "Operations", "Stock Issues"],
        roles: [...BOOKS, "department_manager"],
        steps: [
          "Choose a new stock issue. Enter the warehouse, department, purpose, items and quantities.",
          "Choose **Save draft**, then **Submit for approval** when approval is required. A Department Manager can request stock only for departments they head; inventory writers review and approve the request.",
          "After approval, an inventory writer chooses **Post issue**. If approval is not required by the settings, an eligible inventory writer can post the draft directly. The stock leaves the warehouse and its cost goes to the category's expense account.",
        ],
        note: "Department Managers can request stock, but they cannot approve or post issues, create transfers or manage other inventory operations.",
        shots: [shot("inventory-movements", "The Stock Movements ledger", "Every receipt, issue and transfer, append-only. Mistakes are reversed, never edited.")],
      },
      {
        id: "stock-transfers",
        title: "Transfer stock between warehouses",
        where: ["Inventory", "Operations", "Stock Transfers"],
        roles: BOOKS,
        steps: [
          "Create a transfer under **Stock Transfers**, choose the sending and receiving warehouses, and add the items and quantities.",
          "Submit it for approval if your inventory settings require approval. Once approved, choose **Dispatch**; the stock is then held in transit.",
          "At the destination, choose **Receive at** that warehouse and enter the quantities received.",
          "If fewer units arrive than were dispatched, give a reason. The shortfall is written off from transit as a loss.",
        ],
      },
      {
        id: "counts-and-adjustments",
        title: "Count stock and make adjustments",
        where: ["Inventory", "Stock Control", "Stocktakes"],
        roles: BOOKS,
        steps: [
          "Choose the warehouse and **Create stocktake**, then **Start count**. Plutus snapshots what it expects to find.",
          "Enter the counted quantities and save them, then choose **Submit**.",
          "After approval, choose **Post**. Differences post as gains or losses.",
          "For a one-off change, use **Stock Adjustments** with a reason: opening balance, found, damage, expiry, loss, write-off or correction.",
        ],
        note: "Write-offs, and gains above the limit you set, need approval before they post.",
      },
      {
        id: "stock-and-reports",
        title: "Check stock and run reports",
        where: ["Inventory", "Stock", "Stock on Hand"],
        roles: [...BOOKS, "auditor"],
        points: [
          "**Stock on Hand** shows each item by warehouse, flags anything at or below its reorder level, and lists lots by expiry. The **Show** filter starts at **All tracked items**, which includes items with no stock; choose **Items in stock only** to leave those out.",
          "**Inventory Reports** has valuation, movements, adjustments and variances, expiring stock, and orders outstanding. Each downloads as CSV or PDF.",
          "The valuation report puts the stock value beside the inventory account in the general ledger, with the difference.",
          "**Inventory Overview** reconciles the stock ledger with the general ledger for stock value and goods received not invoiced.",
        ],
        shots: [
          shot("inventory-stock", "The Stock on Hand page", "Quantity and value per item and warehouse, with low stock flagged."),
          shot("inventory-reports", "The stock valuation report", "Stock value and the inventory account agree, so the report shows Reconciled."),
          shot("inventory", "The Inventory Overview", "Headline figures and the ledger reconciliation."),
        ],
      },
    ],
  },
  {
    slug: "payroll",
    title: "Payroll",
    summary: "Statutory rules and Tax Settings, pay runs, payslips and how each figure is derived, reports and the calculator.",
    description:
      "How Plutus runs payroll in six countries: the statutory rules, Tax Settings, starting a pay run, reading payslips and their derivation, payroll reports and the PAYE calculator.",
    sections: [
      {
        id: "rules",
        title: "Nigeria's statutory rules",
        where: ["Accounts", "Payroll", "Compliance Engine"],
        roles: [...BOOKS, "auditor"],
        intro:
          "For a Nigerian organisation, the Compliance Engine lists the rules every pay run uses: PAYE, pension, NHF, NSITF, ITF and WHT, with each one's base, rate, authority and deadline, and the PAYE bands. They carry a rule version, such as NG-2026.1.",
        note: "The Compliance Engine, PAYE Calculator, Simulation and Contractors screens are for Nigerian organisations. Before your first pay run, make sure each employee has their pay components, state of residence, TIN and pension details. See People & HR.",
        shots: [shot("compliance", "The Compliance Engine page", "Statutory schemes and PAYE bands for the current rule version.")],
      },
      {
        id: "tax-settings",
        title: "Tax Settings, outside Nigeria",
        where: ["Accounts", "Payroll", "Tax Settings"],
        roles: ["admin"],
        intro:
          "Ghana, Kenya, Rwanda, The Gambia and Côte d'Ivoire run on rule sets Plutus Technologies approved on 27 October 2026 from published sources, before review by a local tax adviser. Where the sources disagree or say nothing, the rule set leaves the figure to your organisation, and pay runs are refused until every figure is entered.",
        steps: [
          "Open **Tax Settings**. The top panel names your country's rule set, the date it applies from, and who approved it.",
          "Under **Figures your organisation enters**, read why each figure is open, then choose a value. Each option names the source that gives it.",
          "Choose the date it **Takes effect from**, and add a note if you like, such as who advised it.",
          "Save. The button counts the figures you changed, such as **Save 3 figures**.",
        ],
        points: [
          "**The rules as they stand today** lists every line a pay run uses: the income tax bands, then each contribution, levy and relief, with who pays it, who it's paid to, when it's due and its source.",
          "**Sources** marks each source official (the law or the authority's own publication) or secondary, such as an accounting firm or payroll vendor.",
          "**History** keeps every figure ever entered and who entered it. Nothing is overwritten: a new value takes over from its date, and it can't take effect on or before the end of a locked pay run.",
          "When a new rule set is due, such as Rwanda's from 1 January 2027, the figures it adds appear under its start date, so you can enter them before the first pay run that needs them.",
        ],
        note: "Only a Super Admin can enter figures. Payroll Managers, Accountants and Auditors can read the page. Every country's rules and Tax Settings are listed in the Country tax rules guide.",
        shots: [
          shot(
            "tax-settings",
            "The Tax Settings page for a Kenyan organisation",
            "Kenya's rule set and its approval, and the figures a Kenyan company enters: whether NSSF is deducted before PAYE, and whether it pays the NITA levy and when.",
          ),
          shot(
            "tax-settings-rules",
            "The rules as they stand today, on Tax Settings",
            "The PAYE bands, then each contribution and levy with its payer, due date and source.",
          ),
        ],
      },
      {
        id: "start-a-pay-run",
        title: "Start a pay run",
        where: ["Accounts", "Payroll", "Payroll Runs"],
        roles: BOOKS,
        steps: [
          "Choose **New Pay Run**.",
          "Enter the period start and end, and the frequency: monthly, weekly or biweekly.",
          "Choose the run type: Regular, Bonus, 13th Month, Arrears or Off-cycle.",
          "Choose who is in it: all active employees, or specific employees.",
          "To pay one-off taxable amounts this time only, such as overtime or a bonus, tick **Add one-off amounts** and enter them.",
          "Choose **Create Pay Run**.",
        ],
        note: "The run is created as a draft, and its employees are fixed at that moment. Someone hired later can't join a run that nobody reviewed them against.",
        shots: [
          shot("payroll", "The Payroll Runs list", "Each run's period, employees, gross and net pay, and status."),
          shot("payroll-new", "The New Pay Run form", "Period, run type, the employees in scope and any one-off earnings."),
        ],
      },
      {
        id: "find-pay-runs",
        title: "Find and filter pay runs",
        where: ["Accounts", "Payroll", "Payroll Runs"],
        roles: [...BOOKS, "auditor"],
        points: [
          "The summary cards count **Draft runs**, **Ready to post** and **Awaiting payment**. Select a card to filter the register to that group; select it again to clear that filter.",
          "Use **Find a pay run** to search by frequency, period or status.",
          "Use **Run status** to show one status, including **Awaiting payment**, or choose **All statuses**. **Clear filters** resets both search and status.",
          "The register shows each run's period, frequency, employee count, gross and net totals, status and posting date. Gross and net are shown after the run is posted.",
        ],
      },
      {
        id: "pay-run-statuses",
        title: "Pay run statuses",
        intro: "The Payroll Runs list shows where each run is:",
        points: [
          "**Draft**: created, with its employees fixed. Nothing is posted yet.",
          "**Validated**: checked against the previous run, with unusual changes flagged.",
          "**Posted**: payslips are stored, the payroll journal is in the books, and payslips are emailed. A posted run can't be edited.",
          "**Paid**: net pay has gone out.",
          "**Reversed**: undone by a compensating journal.",
        ],
      },
      {
        id: "post-a-pay-run",
        title: "Check, post and pay a run",
        where: ["Accounts", "Payroll", "Payroll Runs"],
        roles: BOOKS,
        steps: [
          "Choose **Review & Post** on a draft run. The payslip preview shows the figures each employee would receive; previewing does not save payslips or post anything to the ledger.",
          "Check the readiness panel before validating. A missing TIN is a blocker and must be fixed on the employee record; a missing email means the payslip cannot be emailed, and a missing or unverified bank account leaves that employee out of the payment file. Email and bank-account issues are warnings, not validation blockers.",
          "Choose **Validate**. Plutus checks TINs and compares each employee with the previous posted run of the same frequency. It flags gross pay changes of 30% or more and employees who were active and paid in that previous run but are missing now. Review the flags, then choose **Validate Anyway** only to acknowledge and accept them.",
          "Choose **Post to Records**. This is the point where payslips are saved and payroll and employer costs are posted to the general ledger. Plutus then attempts to email payslips in the background; check each payslip's delivery status and use **Resend Payslip** if needed.",
          "Choose **Print** for the payroll register, and **Mark as Paid** only after net pay has gone out. This records payment in Plutus; it does not transfer money to employees.",
        ],
      },
      {
        id: "payment-outcomes",
        title: "Record who has been paid",
        where: ["Accounts", "Payroll", "Payroll Runs"],
        roles: BOOKS,
        intro:
          "A posted run has a **Payroll disbursement** panel that tracks each employee's net pay against what the bank confirms. It records outcomes only; it never sends money.",
        steps: [
          "Open the posted run. The panel counts **Employees**, **Settled**, **Failed** and **Awaiting outcome**, and totals the **Expected net pay** and how much of it is **Settled**, **Failed** and **Outstanding**: failed or still awaiting an outcome. Below, it lists each employee with their net pay.",
          "Choose **Record outcome** beside an employee, add the bank's reference and a note if you have them, then choose **Settled** or **Failed**.",
          "When a failed payment is sent again, choose **Record retry** and record how it went. To correct a settled one, choose **Add correction**.",
        ],
        note: "Each outcome is kept as a separate attempt, with the count and the date of the latest, so nothing recorded is overwritten. To tie the payments to the bank statement, use the **Payroll** tab of Bank Reconciliation, in the Accounting guide.",
        shots: [shot("payment-outcomes", "The Payroll disbursement panel on a posted run", "Eleven payments settled, one failed and one still awaiting the bank's outcome.")],
      },
      {
        id: "payslips",
        title: "Read payslips and their derivation",
        where: ["Accounts", "Payroll", "Payroll Runs"],
        roles: [...BOOKS, "auditor"],
        steps: [
          "Choose **View** on a run to see every payslip, with gross pay, income tax and net pay.",
          "Choose **Show working** on a payslip to see how each figure was worked out. Outside Nigeria, it lists each of your country's lines in turn, and the rule set it used.",
          "On a posted or reversed run, choose **Print** beside an employee's payslip to open its individual print-ready page. Use your browser's print dialog to print it or save it as a PDF.",
          "Choose **PDF** to download the payslip directly. Its delivery status shows beside the breakdown, with **Resend Payslip**.",
        ],
        note: "In Nigeria, PAYE is cumulative over the tax year. Plutus taxes the year-to-date chargeable income and subtracts the PAYE already withheld, so a pay rise or a missed month is handled properly.",
        shots: [
          shot("payroll-run", "A posted pay run", "Gross, net and statutory deductions, then what the run owes each authority and when it is due."),
          shot(
            "payroll-derivation",
            "A Nigerian payslip's derivation",
            "Gross pay, pension, NHF, rent relief and cumulative chargeable income, then PAYE, worked out band by band on the year so far, and net pay.",
          ),
          shot(
            "payroll-derivation-ke",
            "A Kenyan payslip's derivation",
            "NSSF, SHIF, the Affordable Housing Levy and the NITA levy, then PAYE and net pay, under rule set KE-2026.1.",
          ),
        ],
      },
      {
        id: "reverse",
        title: "Reverse a pay run",
        where: ["Accounts", "Payroll", "Payroll Runs"],
        roles: BOOKS,
        steps: [
          "Open the locked run and choose **Reverse Pay Run**.",
          "Plutus posts a compensating journal and marks the run **Reversed**.",
          "If the run's statutory liabilities have already been filed or remitted, Plutus warns you first. Choose **Reverse Anyway** only if you mean it.",
        ],
      },
      {
        id: "reports",
        title: "Payroll reports",
        where: ["Accounts", "Payroll", "Payroll Reports"],
        roles: [...BOOKS, "auditor"],
        points: [
          "**Payroll Register**: choose a pay run to see each employee's gross and net pay, Nigerian pension and NHF/PAYE columns or the country's statutory lines, plus loan, benefit and union-dues deductions.",
          "**PAYE by State**, in Nigeria: employees are grouped by state of residence, with the employee count and total PAYE withheld for each state.",
          "**Statutory Summary**, outside Nigeria: each statutory line across locked pay runs, including its kind, authority, employee count, calculation base and total amount.",
          "**Annual Tax Reconciliation**: choose a tax year to see each employee's tax ID, gross pay, Nigerian pension/NHF/PAYE or the country's statutory totals, and payslip count. Choose **Download PDF** to get that employee's tax certificate for the selected year.",
        ],
        shots: [shot("payroll-reports", "The Payroll Register", "Every deduction for every employee in the chosen run.")],
      },
      {
        id: "calculator",
        title: "Check a figure with the PAYE calculator, in Nigeria",
        where: ["Accounts", "Payroll", "PAYE Calculator"],
        roles: [...BOOKS, "auditor"],
        steps: ["Enter an annual gross pay and the annual rent paid.", "Choose **Calculate** to see each step, from the component split to tax by band."],
        note: "The calculator assumes a 50/30/20 basic, housing and transport split. A real payslip uses each employee's own pay components.",
        shots: [shot("calculator", "The PAYE Calculator", "Every figure shown step by step, from the same rules the engine uses.")],
      },
      {
        id: "countries",
        title: "Country compliance",
        where: ["Accounts", "Payroll", "Country Compliance"],
        roles: [...BOOKS, "auditor"],
        intro:
          "The catalogue lists every country Plutus supports, with its currency, tax authority and status. All six are active for payroll. Your organisation's country is chosen at sign-up, and can change under **Company Information** until the first pay run or posted journal.",
        points: [
          "**Active**: the rules are approved, and payroll runs on them.",
          "**Draft**: the rules are written up with their sources and wait for review.",
          "**Awaiting review**: they are being checked.",
          "**Setup required**: nothing is drafted yet.",
        ],
        note: "Nigeria runs on its own rule versions. The other five run on rule sets Plutus Technologies approved from published sources, without a local tax adviser's review, with the open figures entered under Tax Settings. Their VAT and withholding tax aren't approved yet, so Plutus doesn't calculate them.",
        shots: [shot("countries", "The Country Compliance catalogue", "All six countries are active for payroll.")],
      },
    ],
  },
  {
    slug: "tax-rules",
    title: "Country tax rules",
    summary: "Each country's payroll tax configuration: income tax bands, contributions and levies, Tax Settings and sources.",
    description:
      "The payroll rules Plutus applies in Nigeria, Ghana, Kenya, Rwanda, The Gambia and Côte d'Ivoire: income tax bands, every contribution and levy, the figures each company enters under Tax Settings, and the sources.",
    sections: [
      {
        id: "read-this-first",
        title: "How to read these tables",
        intro:
          "Each country's payroll rules exactly as Plutus holds them, taken from the app's own rule sets, not retyped. Nigeria runs on its own rule version. Ghana, Kenya, Rwanda, The Gambia and Côte d'Ivoire run on rule sets Plutus Technologies approved on 27 October 2026 from published sources, before review by a local tax adviser.",
        points: [
          "**†** marks a figure your company sets under **Tax Settings**. Where the sources offer figures, they are shown; otherwise your company enters its own.",
          "Outside Nigeria, income tax is worked out on each month's pay on its own, against monthly bands. Nigeria's PAYE is worked out cumulatively over the tax year, against annual bands.",
          "Each line cites a numbered source, marked **Official** (the law or the authority's own publication) or **Secondary** (such as an accounting firm, law firm or payroll vendor).",
          "VAT, withholding tax and corporate tax for the five newer countries aren't approved yet, so Plutus doesn't calculate them and they aren't listed here.",
        ],
        note: "These are the rules Plutus applies, not tax advice. Check them with a tax adviser in the country before you rely on them.",
        shots: [
          shot(
            "tax-settings-rules",
            "The rules as they stand today, on the Tax Settings screen",
            "In the app, Tax Settings shows the same rules, with your company's figures filled in.",
          ),
        ],
      },
      { id: "nigeria", title: "Nigeria", where: ["Accounts", "Payroll", "Compliance Engine"], rules: "NG" },
      { id: "ghana", title: "Ghana", where: ["Accounts", "Payroll", "Tax Settings"], rules: "GH" },
      { id: "kenya", title: "Kenya", where: ["Accounts", "Payroll", "Tax Settings"], rules: "KE" },
      {
        id: "rwanda",
        title: "Rwanda",
        where: ["Accounts", "Payroll", "Tax Settings"],
        intro:
          "Two rule sets: one for 2026, and one from 1 January 2027, when the RSSB pension rises to 14% in all and your company enters the employee's share. The 2026 settings carry over.",
        rules: "RW",
      },
      { id: "the-gambia", title: "The Gambia", where: ["Accounts", "Payroll", "Tax Settings"], rules: "GM" },
      { id: "cote-divoire", title: "Côte d'Ivoire", where: ["Accounts", "Payroll", "Tax Settings"], rules: "CI" },
    ],
  },
  {
    slug: "people",
    title: "People & HR",
    summary: "Employee records and the staff list, self-service logins, departments, the org chart, leave and expense claims.",
    description: "How to add employees, give them self-service access, organise departments, approve leave, and handle expense claims and their policy limits in Plutus.",
    sections: [
      {
        id: "add-employees",
        title: "Add employees",
        where: ["HR", "Workforce", "Employees"],
        roles: BOOKS,
        steps: [
          "Choose **New Employee**.",
          "Under **Identity & Employment**, enter the employee number, full name, marital status, phone and residential address, state or region of residence, employment type and date of joining. Add their job title, manager and work location (add locations under **Branches** first).",
          "Under **Pay Components**, choose the pay frequency, then enter the basic, housing and transport pay and any other earnings for one pay period: for someone paid monthly, their monthly amounts.",
          "Under **Statutory & Compliance**, enter their tax ID, and the annual rent they pay for rent relief (it isn't an allowance). In Nigeria, add their pension fund administrator, RSA PIN and NHF number, and pension rates if your scheme pays more than the 8% and 10% minimums. Elsewhere, record their **Family shares (in halves)** and **Expatriate status** if your country's rules use them.",
          "Choose **Create Employee**.",
          "To add many people at once, choose **Bulk Import**. Choose **Choose files** or drop CSV or TSV files on the drop area, or paste rows copied from a spreadsheet into **Paste CSV data**, then choose **Import selected**.",
        ],
        points: [
          "The first row of a file holds the column names, in any order. Every new employee needs employee_number, full_name, state_of_residence, employment_type, date_of_joining, and basic_minor, housing_minor and transport_minor: pay per period in minor units, so ₦300,000 is 30000000.",
          "**Optional columns** lists the rest, from email and TIN to pay frequency and department. Leave a cell blank, or the column out, when you don't have the value, and fill it in on the record later. **Download template** gives a file to start from.",
          "Each file is imported on its own and reported as imported, partial or failed, with each row that failed and why. A bad row doesn't stop the rest of its file, and a failed file doesn't stop the others. Save an Excel workbook as CSV first.",
        ],
        shots: [
          shot("employee-new", "The New Employee form", "Every field feeds TIN checks, PAYE, pension and NHF."),
          shot("employees", "The Employees directory", "Department, state, type, TIN status and pay per period for each employee."),
          shot("employee-import", "The Import Employees window", "The columns every new employee needs, the drop area for CSV or TSV files, and a box for pasted rows."),
        ],
      },
      {
        id: "employee-directory",
        title: "Find employees and export the list",
        where: ["HR", "Workforce", "Employees"],
        roles: [...BOOKS, "hr_manager", "manager", "department_manager", "auditor"],
        steps: [
          "Use **Search employees** to search by name, staff ID, job title, TIN or state, and **Employment status** to show one status. **Clear filters** resets both.",
          "Choose **Columns** to show or hide the department, job grade, shift, state, type, TIN and gross pay columns. Shift starts hidden.",
          "Choose a column heading to sort by it.",
          "Choose **Export CSV** to download the list, for Excel or another spreadsheet.",
        ],
        points: [
          "The file holds every employee who matches your search and status, on every page, and always the same columns whatever you have hidden.",
          "Pay and tax numbers are left out on purpose, since a file can be passed on: the TIN column says only Valid or Missing. For pay figures, use the **Payroll Register** under Payroll Reports.",
          "The cards at the top count all employees, active employees and those with a missing TIN, which would stop a pay run being validated.",
        ],
        note: "Managers see and export only the employees they can already open.",
        shots: [shot("employee-columns", "The Employees list with the Columns menu open", "Choose which columns to show. Export CSV, outlined, downloads the list.")],
      },
      {
        id: "employee-records",
        title: "Employee records and logins",
        where: ["HR", "Workforce", "Employees"],
        roles: BOOKS,
        steps: [
          "Choose **View** on an employee to open their record. Its tabs are Overview, History, Checklist, Probation and Documents.",
          "A **Super Admin** can choose **Create Login** to give them self-service access. Employees can sign in with their email or the login code on their record.",
          "On the record, use **Edit Details** for changes and **Offboard** when they leave.",
        ],
        points: [
          "The **⋯** button beside **View** on the Employees list holds **Bank Account**, **Mask Salary** and, for an active employee, **Offboard**.",
          "**Mask Salary** hides an employee's pay from their manager. Super Admins and Payroll Managers can toggle this; the action changes to **Unmask Salary** while masking is on.",
          "**Bank Account** stores the account their net pay goes to.",
          "With a login, employees see their payslips, leave balance and requests, expenses, loans, benefits, attendance and documents.",
        ],
        shots: [shot("employee-detail", "An employee record", "Employment details and compensation per period on the Overview tab.")],
      },
      {
        id: "structure",
        title: "Departments and the org chart",
        where: ["HR", "Workforce", "Departments"],
        points: [
          "**Departments** lists each department and its head. A Department Manager sees only the departments they head.",
          "**Org Chart** draws reporting lines from each employee's manager.",
          "**Branches** and **Job Grades** sit beside them under Workforce.",
        ],
        shots: [shot("org-chart", "The Org Chart", "Reporting lines built from each employee's manager.")],
      },
      {
        id: "leave",
        title: "Approve leave",
        where: ["HR", "Requests & Time", "Leave"],
        steps: [
          "Employees request annual, sick, maternity, paternity or unpaid leave from self-service.",
          "Requests appear here as **Pending**. Choose **Approve** or **Reject**.",
          "Choose **History** to see every decision on a request.",
        ],
        note: "Nobody approves or rejects their own request, except a Super Admin. When the person who would decide a request made it themselves, a Super Admin decides it instead. The same holds for expense claims, loans, benefit applications, overtime and leave encashment.",
        shots: [shot("leave", "The Leave & Attendance page", "Pending requests with Approve and Reject; approved ones keep their history.")],
      },
      {
        id: "expenses",
        title: "Expense claims and policy limits",
        where: ["HR", "Requests & Time", "Expenses"],
        roles: BOOKS,
        intro:
          "Employees claim back money they spent for the company. Once expenditure categories are set up in accounting, each claim is filed under one, and its cost goes to that category's expense account.",
        steps: [
          "The employee fills in **Submit an Expense Claim** in **My Workspace**, or the claim form on the **Expenses** page: the **Category**, a description, the amount, the expense date and, if they have one, a **Receipt URL (optional)**.",
          "The claim waits as pending. A Super Admin, Payroll Manager or Accountant chooses **Approve** or **Reject**. Nobody decides their own claim except a Super Admin, who also decides a claim made by its usual approver. Approving posts it on the expense date: Dr the category's expense account, Cr the amount owed to employees.",
          "When the money has gone out to the employee, choose **Reimburse**. Plutus posts the payment, dated today: Dr the amount owed to employees, Cr cash.",
        ],
        points: [
          "With expenditure categories set up, **Category** is a list of them. An organisation that has none types the category instead.",
          "A claim with no category is charged to the default employee expense account. Approval is refused if the category's account can't take postings, for example because it has been made inactive.",
          "**Expense policy limits** sets the most a single claim may be in a category; a claim over the limit is refused when it's submitted. Choose **Set a limit**, pick the **Category**, enter the **Limit per claim** and choose **Save limit**. **Edit** changes a limit and **Remove** drops it.",
          "A limit set before categories existed shows **Not linked to a category**, and one on a deactivated category shows **Inactive category**. Remove them once they no longer apply.",
          "Everyone who can see all claims can read the limits; only a Super Admin, Payroll Manager or Accountant can change them. The **Segregation of Duties** report flags a claim approved by the employee who made it.",
        ],
        shots: [shot("expenses", "Expense policy limits and the claims list", "Limits on two categories, and claims that are approved, reimbursed and pending.")],
      },
    ],
  },
  {
    slug: "analytics",
    title: "Analytics & Insights",
    summary: "Ten dashboards, filters you can share, drill-down to the records, and exports.",
    description:
      "How to use Plutus Analytics & Insights: the ten dashboards, filters, figure definitions, drill-down to source records and CSV, XLSX or PDF exports.",
    sections: [
      {
        id: "dashboards",
        title: "The dashboards",
        where: ["Analytics & Insights", "Executive Overview"],
        roles: ["admin", "payroll_manager", "accountant", "hr_manager", "department_manager", "auditor"],
        intro:
          "Ten pages: Executive Overview, Workforce, Payroll, Attendance, Leave, Recruitment, Performance, Tax & Compliance, Financial and Custom Reports. Tabs across the top move between them.",
        points: [
          "Every figure is computed on the server from the same records the rest of Plutus holds. Payroll figures use locked runs only.",
          "The (i) beside a figure shows its definition.",
          "A period with no records shows no figure, rather than zero.",
          "Each role sees the sections its access allows. Department Managers see only their departments.",
        ],
        shots: [shot("analytics-payroll", "The Payroll Analytics page", "Payroll cost, gross and net pay, deductions and contributions, with the filters outlined.")],
      },
      {
        id: "filters",
        title: "Filter and share a view",
        steps: [
          "Choose the period, and what to compare it with: the previous period or the same period last year.",
          "Narrow it by department, location, employment type, status, payroll status or country.",
          "Copy the address to share the view. Filters are kept in the address, and they carry across the tabs.",
        ],
      },
      {
        id: "drill-down",
        title: "Drill down to the records",
        steps: [
          "On any chart, switch between **Chart** and **Table**.",
          "Choose **Records** to open the rows behind a figure.",
          "Use **CSV**, **XLSX** or **PDF** at the top of the page to export the section.",
        ],
      },
      {
        id: "custom-reports",
        title: "Custom reports",
        where: ["Analytics & Insights", "Custom Reports"],
        roles: ["admin", "payroll_manager", "accountant", "hr_manager", "auditor"],
        intro:
          "Download any dashboard, or the records behind it, as CSV, XLSX or PDF. Each file uses the filters you set, and Plutus records who downloaded it.",
        shots: [shot("analytics-reports", "The Custom Reports page", "Summaries and record lists, each downloadable in three formats.")],
      },
    ],
  },
  {
    slug: "desktop",
    title: "Plutus Desktop",
    summary: "Install the offline edition on Windows, macOS or Linux, start it and update it.",
    description:
      "How to install Plutus Desktop on Windows, macOS or Linux, what happens on first start, how updates install, where your data is kept, and what build 70 includes.",
    sections: [
      {
        id: "install",
        title: "Install",
        steps: [
          "On this website's Cloud & Desktop page, choose the installer for your computer: Windows (.exe), macOS (.dmg) or Linux (.AppImage). A greyed-out button means that installer isn't being offered at the moment.",
          "Windows: run the installer. macOS: open the .dmg and drag Plutus Technologies to Applications. Linux: make the AppImage executable and open it.",
          "If Windows SmartScreen or macOS warns about the app the first time, confirm that you want to open it.",
        ],
        note: "The Linux AppImage uses a bundled runtime and opens on Ubuntu 22.04 and later. Download installers only from the Cloud & Desktop page: its buttons go through www.aqvessa.org to the official release on GitHub.",
      },
      {
        id: "first-start",
        title: "First start",
        steps: [
          "Plutus opens a startup window straight away and shows each step: starting the database, updating your data and opening the app.",
          "The first start after an install or update takes longer because the local database and services must be ready. On Windows, an antivirus scan of new files can add a few minutes.",
          "When the app opens, create your workspace and sign in as described in Getting started.",
        ],
        note: "If startup fails, Plutus shows an error message instead of silently closing. The message can open the folder containing diagnostic logs.",
      },
      {
        id: "updates",
        title: "Updates, backups and your data",
        points: [
          "The desktop edition runs PostgreSQL, the FastAPI backend and the Next.js app locally. They communicate through 127.0.0.1; the desktop services are not exposed to your local network.",
          "Your database, uploaded object files, generated local secrets and diagnostic logs are stored in Electron's user-data folder on this computer. Keep that folder private because it contains application data and credentials.",
          "Before an update or when making a backup, close Plutus completely and copy the entire user-data folder to secure storage. Do not copy only the PostgreSQL folder: the object-storage directory and local secrets are needed too.",
          "To update, download the newer installer from the Cloud & Desktop page and run it. The installer replaces the application files while retaining the separate user-data folder. On Windows, the installer stops Plutus processes before replacing files.",
          "The installers are currently unsigned. Windows SmartScreen and macOS Gatekeeper may therefore show an unfamiliar-developer warning. Check that you downloaded the installer from the Cloud & Desktop page before deciding whether to open it.",
          "The latest release checked for this guide is 0.1.0-build.70, built from the app as it stood on 27 December 2026. The Cloud & Desktop page always gives you the newest one.",
        ],
      },
      {
        id: "this-build",
        title: "What build 70 includes",
        intro:
          "Build 70 has the same screens, features and permissions as Plutus Cloud on 28 December 2026, so the other guides apply to Desktop as written. Compared with build 68, it adds:",
        points: [
          "A new look for every screen, with larger, bolder text.",
          "A sidebar that collapses to icons, an account menu at the top right, and a trail above each page showing where it sits in the menu.",
          "Sorting and paging on ten lists, and on Employees a choice of columns and a CSV export.",
          "A Contact us page with our phone numbers and email, which works offline.",
          "If one page fails to load, the menu and the rest of the app keep working.",
        ],
        note: "Calculations, permissions and your data are unchanged from build 68.",
      },
      {
        id: "troubleshoot",
        title: "Troubleshoot startup",
        points: [
          "If the startup window reports an error, use its option to open the diagnostic folder and share the relevant startup.log, backend.log or frontend.log when requesting support. **Contact us** in the app has our phone numbers and email.",
          "If a service stops unexpectedly after the window opens, the app reports the process and offers to relaunch. On Windows, antivirus software may quarantine an unsigned bundled executable; review the security alert before adding any exclusion.",
          "If Plutus reports that one of its local ports is already in use, close another Plutus process and restart the app. The desktop edition uses local ports 47820, 47821 and 47822.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string): DocGuide | undefined {
  return DOC_GUIDES.find((g) => g.slug === slug);
}

/** The screenshot on a guide's card on /docs: its cover, or else its first screenshot. */
export function guideCover(guide: DocGuide): DocShot | undefined {
  const shots = guide.sections.flatMap((s) => s.shots ?? []);
  return shots.find((s) => s.src === `/docs/screens/${guide.cover}.webp`) ?? shots[0];
}
