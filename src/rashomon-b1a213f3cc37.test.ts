// Expected by AI, not confirmed by a person.
import { calculateDividendTax } from "./dividendTax";

describe("calculateDividendTax (rashomon b1a213f3cc37)", () => {
  test("dividend allowance occupies band space", () => {
    // Rule: "The dividend allowance is tax-free but still occupies band space, which can push dividends above it into a higher rate band."
    const result = calculateDividendTax({
      taxYear: "2025/26",
      nonDividendTaxableIncome: 50269,
      dividendIncome: 5000,
    });
    expect(result.total).toBeCloseTo(1518.75, 2);
  });
});
