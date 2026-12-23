// Expected by AI, not confirmed by a person.
import { calculateClass4NationalInsurance } from "./nationalInsurance";

// Rule: "Self-employed people pay Class 4 National Insurance on profits above the Lower Profits Limit | £12,570"
describe("calculateClass4NationalInsurance (26/27)", () => {
  test("£12,569 (below lower profits limit) — returns 0", () => {
    expect(
      calculateClass4NationalInsurance({
        taxYear: "2026/27",
        grossAnnualProfit: 12_569,
      })
    ).toBeCloseTo(0, 2);
  });
});
