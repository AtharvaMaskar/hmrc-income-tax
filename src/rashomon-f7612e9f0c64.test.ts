// Expected by AI, not confirmed by a person.
import { calculateDividendTax } from "./dividendTax";

describe("calculateDividendTax (23/24) dividends just above the allowance", () => {
  test("dividend allowance occupies band space", () => {
    // Rules:
    // "The dividend allowance is tax-free but still occupies band space, which can push dividends above it into a higher rate band."
    // "| Dividend allowance | £500 | £500 | £500 | £1,000 |"
    const result = calculateDividendTax({
      taxYear: "2023/24",
      nonDividendTaxableIncome: 50270,
      dividendIncome: 1000.5,
    });
    expect(result.total).toBeCloseTo(0.16875, 2);
  });
});
