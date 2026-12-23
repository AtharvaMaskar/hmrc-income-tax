// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

describe("calculateIncomeTax (25/26) - top of the higher rate band", () => {
  test("total for £125,140 taxable income with no personal allowance", () => {
    // Rules:
    // "| Higher rate | 40% | £37,701 to £125,140 | £37,701 to £125,140 | £37,701 to £125,140 | £37,701 to £125,140 |"
    // "| Higher tax rate | 40% | From £37,701 to £125,140 |"
    // "Higher rate | 40% | £37,701 to £125,140"
    const result = calculateIncomeTax({
      taxYear: "2025/26",
      country: "England/NI/Wales",
      taxableAnnualIncome: 125140,
      personalAllowance: 0,
    });

    expect(result.total).toBeCloseTo(42516, 2);
  });
});
