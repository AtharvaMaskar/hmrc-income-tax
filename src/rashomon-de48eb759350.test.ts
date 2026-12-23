// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

describe("calculateIncomeTax - cumulative PAYE above the additional rate threshold", () => {
  test("returns the tax due for month 6 with £125,141 cumulative gross income", () => {
    // Rules:
    // "the function returns the **tax due for that specific month only**, not the total cumulative tax"
    // "| Additional tax rate | 45% | Above £125,140 |"
    // "In cumulative PAYE mode, the function returns the **tax due for that specific month only**, not the total cumulative tax."
    const result = calculateIncomeTax({
      taxYear: "2025/26",
      cumulativePaye: {
        monthNumber: 6,
        cumulativeGrossIncome: 125141,
        cumulativeTaxPaid: 1000,
      },
    });

    expect(result.total).toBeCloseTo(41516.45, 2);
  });
});
