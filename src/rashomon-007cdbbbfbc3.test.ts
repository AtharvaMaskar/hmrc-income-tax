// Expected by AI, not confirmed by a person.
import { calculateDividendTax } from "./dividendTax";

describe("calculateDividendTax", () => {
  test("additional rate dividend tax above the dividend allowance", () => {
    // "You only pay tax on any dividend income above the dividend allowance."
    // "| Additional rate | 39.35% | 39.35% | 39.35% | 39.35% |"
    // "You only pay tax on any dividend income above the dividend allowance."
    const result = calculateDividendTax({
      taxYear: "2025/26",
      nonDividendTaxableIncome: 149999,
      dividendIncome: 5000,
    });
    expect(result.total).toBeCloseTo(1770.75, 2);
  });
});
