// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

describe("calculateIncomeTax - Scottish cumulative PAYE, high earner", () => {
  test("£130,000 cumulative at month 3", () => {
    // Rules:
    // "This means your allowance is zero if your income is £125,140 or above."
    // "This cumulative mode implements HMRC PAYE rules where personal allowances are pro-rated monthly and handles high earner tapering"
    // "| Top tax rate | 48% | Above £125,140 |"
    const result = calculateIncomeTax({
      country: "Scotland",
      cumulativePaye: {
        monthNumber: 3,
        cumulativeGrossIncome: 130000,
        cumulativeTaxPaid: 0,
      },
    });

    expect(result.total).toBeCloseTo(50034.35, 2);
  });
});
