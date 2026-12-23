import { calculateIncomeTax } from "./incomeTax";

describe("calculateIncomeTax for Scotland with no personal allowance", () => {
  it("taxes income up to the default allowance when the allowance is 0", () => {
    // Rule: "Annual earnings the rate applies to (above the PAYE threshold)"
    // | Starter tax rate | 19% | Up to £3,967 |
    // | Basic tax rate | 20% | From £3,968 to £16,956 |
    const result = calculateIncomeTax({
      country: "Scotland",
      taxableAnnualIncome: 12570,
      personalAllowance: 0,
    });

    expect(result.total).toBeCloseTo(2474.33, 2);
  });
});
