// Expected by AI, not confirmed by a person.
import { calculateDividendTax } from "./dividendTax";

describe("calculateDividendTax (rashomon 2657eae0f137)", () => {
  test("dividend allowance occupies band space", () => {
    // Rule: "The dividend allowance is tax-free but still occupies band space, which can push dividends above it into a higher rate band."
    const result = calculateDividendTax({
      taxYear: "2025/26",
      nonDividendTaxableIncome: 49270,
      dividendIncome: 1000.75,
    });

    expect(result.total).toBeCloseTo(44.003125, 2);
  });
});
