// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

// Rule, as quoted:
// "| Basic tax rate | 20% | Up to £37,700 |"
// "| Basic rate | 20% | Up to £37,700 | Up to £37,700 |"
// "Basic tax rate | 20% | Up to £37,700"
describe("calculateIncomeTax (25/26) - basic rate", () => {
  test("£16,536 with a £12,570 personal allowance", () => {
    const result = calculateIncomeTax({
      taxYear: "2025/26",
      taxableAnnualIncome: 16536,
      personalAllowance: 12570,
    });

    expect(result.total).toBeCloseTo(793.2, 2);
  });
});
