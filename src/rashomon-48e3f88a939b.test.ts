// Expected by AI, not confirmed by a person.
import { calculateClass4NationalInsurance } from "./nationalInsurance";

describe("calculateClass4NationalInsurance (23/24)", () => {
  test("£12,200 (below lower profits limit) — returns 0", () => {
    // Rule: "Self-employed people pay Class 4 National Insurance on profits above the Lower Profits Limit | £12,570 | £12,570 | £12,570 | £12,570 |"
    expect(
      calculateClass4NationalInsurance({
        taxYear: "2023/24",
        grossAnnualProfit: 12_200,
      })
    ).toBeCloseTo(0, 2);
  });
});
