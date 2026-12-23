// Expected by AI, not confirmed by a person.
import { calculateEmployeeNationalInsurance } from "./nationalInsurance";

describe("calculateEmployeeNationalInsurance", () => {
  test("category B, 2025/26, monthly pay, very high income", () => {
    // Rule: "| B | 0% | 1.85% | 2% |"
    // Rule: "A formatter/rounder function is not included as to separate that concern from the raw tax calculations."
    const result = calculateEmployeeNationalInsurance({
      taxYear: "2025/26",
      grossAnnualIncome: 500000000.005,
      niCategory: "B",
      payFrequency: "monthly",
    });

    expect(result).toBeCloseTo(9999691.9421, 2);
  });
});
