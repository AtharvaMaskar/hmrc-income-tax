// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

describe("calculateIncomeTax - supplied personalAllowance in cumulative PAYE mode", () => {
  test("uses the supplied personal allowance instead of tapering it", () => {
    // Rule: "Optional: if provided, uses this value; otherwise auto-calculates with tapering"
    const result = calculateIncomeTax({
      taxYear: "2025/26",
      personalAllowance: 12570,
      cumulativePaye: {
        monthNumber: 12,
        cumulativeGrossIncome: 150000,
        cumulativeTaxPaid: 0,
      },
    });

    expect(result.total).toBeCloseTo(48046.5, 2);
  });
});
