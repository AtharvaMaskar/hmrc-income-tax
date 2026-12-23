// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

describe("calculateIncomeTax - Scotland cumulative PAYE with supplied personal allowance", () => {
  // Rules:
  // "This cumulative mode implements HMRC PAYE rules where personal allowances are pro-rated monthly"
  // "personalAllowance?: number, // Optional: if provided, uses this value; otherwise auto-calculates with tapering"
  test("total is the tax on income above the pro-rated supplied allowance", () => {
    const result = calculateIncomeTax({
      taxYear: "2024/25",
      country: "Scotland",
      personalAllowance: 150000,
      cumulativePaye: {
        monthNumber: 10,
        cumulativeGrossIncome: 125000.005,
        cumulativeTaxPaid: 0,
      },
    });

    expect(result.total).toBeCloseTo(0.00095, 2);
  });
});
