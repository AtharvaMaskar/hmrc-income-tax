import { calculateIncomeTax } from "./incomeTax";

describe("calculateIncomeTax - cumulative PAYE", () => {
  test("no tax is due when tax already paid exceeds cumulative tax due", () => {
    // Rule: "Returns: { total: 0, ... } - deduct £0 from month 2 payslip (no tax due this month)"
    const result = calculateIncomeTax({
      taxYear: "2025/26",
      cumulativePaye: {
        monthNumber: 6,
        cumulativeGrossIncome: 15000,
        cumulativeTaxPaid: 2500,
      },
    });

    expect(result.total).toBeCloseTo(0, 2);
  });
});
