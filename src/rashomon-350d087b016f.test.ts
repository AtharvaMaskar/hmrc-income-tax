// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

// Rule quotes:
// "| Basic rate | 20% | Up to £37,700 | Up to £37,700 | Up to £37,700 | Up to £37,700 |"
// "| Basic tax rate | 20% | Up to £37,700 |
//  | Higher tax rate | 40% | From £37,701 to £125,140 |"
// "Basic rate | 20% | Up to £37,700"
describe("calculateIncomeTax with a zero personal allowance", () => {
  test("taxable income of £50,270 totals £12,568", () => {
    const result = calculateIncomeTax({
      taxableAnnualIncome: 50270,
      personalAllowance: 0,
    });

    expect(result.total).toBeCloseTo(12568, 2);
  });
});
