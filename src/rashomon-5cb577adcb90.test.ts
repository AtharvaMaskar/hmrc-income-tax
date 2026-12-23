import { calculateIncomeTax } from "./incomeTax";

// Rules:
// "| Basic tax rate | 20% | Up to £37,700 |"
// "The Personal Allowance is the amount of income a person can get before they pay tax."
// "Basic rate | 20% | Up to £37,700"
describe("calculateIncomeTax (25/26)", () => {
  test("£14,877 with a £12,570 personal allowance", () => {
    const result = calculateIncomeTax({
      taxYear: "2025/26",
      taxableAnnualIncome: 14877,
      personalAllowance: 12570,
    });

    expect(result.total).toBeCloseTo(461.4, 2);
  });
});
