// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

describe("calculateIncomeTax (25/26)", () => {
  test("total tax just above the Personal Allowance", () => {
    // Rules:
    // "| Basic tax rate | 20% | Up to £37,700 |"
    // "The Personal Allowance is the amount of income a person can get before they pay tax."
    // "Basic rate | 20% | Up to £37,700"
    const result = calculateIncomeTax({
      taxYear: "2025/26",
      taxableAnnualIncome: 16537,
      personalAllowance: 12570,
    });

    expect(result.total).toBeCloseTo(793.4, 2);
  });
});
