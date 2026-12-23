// Expected by AI, not confirmed by a person.
import { calculateDividendTax } from "./dividendTax";

// Rules quoted:
// "The dividend allowance is tax-free but still occupies band space, which can push dividends above it into a higher rate band."
// "| Additional tax rate | 45% | Above £125,140 |"
test("calculateDividendTax total (2024/25, dividends crossing the additional rate threshold)", () => {
  const result = calculateDividendTax({
    taxYear: "2024/25",
    nonDividendTaxableIncome: 124000,
    dividendIncome: 1140.6,
  });

  expect(result.total).toBeCloseTo(216.2361, 2);
});
