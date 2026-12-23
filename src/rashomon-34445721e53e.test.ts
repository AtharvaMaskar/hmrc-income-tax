import { calculateIncomeTax } from "./incomeTax";

describe("rashomon-34445721e53e", () => {
  test("no income tax when income equals the Personal Allowance", () => {
    // "The Personal Allowance is the amount of income a person can get before they pay tax."
    const result = calculateIncomeTax({
      taxYear: "2025/26",
      taxableAnnualIncome: 12570,
      personalAllowance: 12570,
    });

    expect(result.total).toBeCloseTo(0, 2);
  });
});
