// Expected by AI, not confirmed by a person.
import { calculateClass4NationalInsurance } from "./nationalInsurance";

// Rule quoted from the brief:
// "| Rate between Lower Profits Limit to the Upper Profits Limit | 6% | 6% | 6% | 9% |"
describe("calculateClass4NationalInsurance (24/25)", () => {
  test("£50,269.99 (just below upper profits limit)", () => {
    expect(
      calculateClass4NationalInsurance({
        taxYear: "2024/25",
        grossAnnualProfit: 50269.99,
      })
    ).toBeCloseTo(2261.9994, 2);
  });
});
