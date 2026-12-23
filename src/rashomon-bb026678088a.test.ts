// Expected by AI, not confirmed by a person.
import { calculateClass4NationalInsurance } from "./nationalInsurance";

describe("calculateClass4NationalInsurance (23/24)", () => {
  test("£50,270 (at upper profits limit)", () => {
    // Rule:
    // "| Rate between Lower Profits Limit to the Upper Profits Limit | 6% | 6% | 6% | 9% |"
    const result = calculateClass4NationalInsurance({
      taxYear: "2023/24",
      grossAnnualProfit: 50270,
    });

    expect(result).toBeCloseTo(3393, 2);
  });
});
