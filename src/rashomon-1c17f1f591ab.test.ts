// Expected by AI, not confirmed by a person.
import { calculateDividendTax } from "./dividendTax";

describe("calculateDividendTax", () => {
  test("applies unused personal allowance to dividend income", () => {
    // Rule: "The personal allowance is applied to non-dividend income first. Any unused
    // allowance then applies to dividend income. The dividend allowance is tax-free but
    // still occupies band space"
    const result = calculateDividendTax({
      taxYear: "2025/26",
      nonDividendTaxableIncome: 12569.5,
      dividendIncome: 501,
    });

    expect(result.total).toBeCloseTo(0.04375, 2);
  });
});
