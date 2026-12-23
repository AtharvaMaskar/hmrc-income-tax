// Expected by AI, not confirmed by a person.
import { calculateClass4NationalInsurance } from "./nationalInsurance";

describe("calculateClass4NationalInsurance (24/25)", () => {
  test("£50,271 (£1 above upper profits limit)", () => {
    // Rule: "| Rate between Lower Profits Limit to the Upper Profits Limit | 6% | 6% | 6% | 9% |"
    expect(
      calculateClass4NationalInsurance({
        taxYear: "2024/25",
        grossAnnualProfit: 50271,
      })
    ).toBeCloseTo(2262.02, 2);
  });
});
