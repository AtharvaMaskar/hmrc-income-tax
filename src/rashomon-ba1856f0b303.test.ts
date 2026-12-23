// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

describe("calculateIncomeTax - supplied personalAllowance of 0 in cumulative PAYE mode", () => {
  test("uses the supplied value instead of auto-calculating", () => {
    // Rule: "personalAllowance?: number, // Optional: if provided, uses this value; otherwise auto-calculates with tapering"
    const result = calculateIncomeTax({
      personalAllowance: 0,
      cumulativePaye: {
        monthNumber: 1,
        cumulativeGrossIncome: 3000,
        cumulativeTaxPaid: 0,
      },
    });

    expect(result.total).toBeCloseTo(600, 2);
  });
});
