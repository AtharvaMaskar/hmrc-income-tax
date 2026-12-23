// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

describe("calculateIncomeTax - cumulative PAYE pro-rated allowance", () => {
  test("Month 6 of 2025/26: total tax due", () => {
    // Rule: "This cumulative mode implements HMRC PAYE rules where personal allowances are pro-rated monthly and handles high earner tapering"
    const result = calculateIncomeTax({
      taxYear: "2025/26",
      cumulativePaye: {
        monthNumber: 6,
        cumulativeGrossIncome: 43662,
        cumulativeTaxPaid: 1000,
      },
    });

    expect(result.total).toBeCloseTo(6475.4, 2);
  });
});
