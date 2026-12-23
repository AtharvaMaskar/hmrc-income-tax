// Expected by AI, not confirmed by a person.
import { calculateClass4NationalInsurance } from "./nationalInsurance";

describe("calculateClass4NationalInsurance (23/24)", () => {
  test("£50,270.01 (just above upper profits limit)", () => {
    // Rule: "| Rate between Lower Profits Limit to the Upper Profits Limit | 6% | 6% | 6% | 9% |"
    expect(
      calculateClass4NationalInsurance({
        taxYear: "2023/24",
        grossAnnualProfit: 50270.01,
      })
    ).toBeCloseTo(3393.0002, 2);
  });
});
