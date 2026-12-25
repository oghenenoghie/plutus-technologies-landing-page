import { describe, expect, it } from "vitest";
import { annualPaye, monthlyPayslip } from "./compliance/pay-run";
import { LEDGER_EVENTS } from "./ledger-events";

describe("PAYE on NG-2026.1", () => {
  it("matches the statutory reference's worked example", () => {
    expect(annualPaye(3_162_000)).toBeCloseTo(359_160, 2);
  });
  it("gives the reference payslip for ₦6m a year and ₦1.2m rent", () => {
    expect(annualPaye(5_205_000)).toBeCloseTo(726_900, 2);
    const p = monthlyPayslip(500_000, 1_200_000);
    expect(p.paye).toBe(6_057_500);
    expect(p.net).toBe(50_000_000 - 4_000_000 - 625_000 - 6_057_500);
  });
});

describe("hero journals", () => {
  it.each(LEDGER_EVENTS.map((e) => [e.id, e] as const))("%s balances", (_, e) => {
    const sum = (side: "Dr" | "Cr") => e.lines.filter((l) => l.side === side).reduce((n, l) => n + l.amount * 100, 0);
    expect(sum("Dr")).toBeGreaterThan(0);
    expect(sum("Dr")).toBe(sum("Cr"));
  });
});
