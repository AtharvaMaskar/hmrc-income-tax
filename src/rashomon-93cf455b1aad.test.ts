import { calculateIncomeTax } from "./incomeTax";

describe("rashomon 93cf455b1aad", () => {
  test("calculateIncomeTax total", () => {
    // Rule: "Returns: { total: 0, ... } - deduct £0 from month 2 payslip (no tax due this month)"
    const result = calculateIncomeTax({
      taxYear: "2024/25",
      country: "Scotland",
      cumulativePaye: {
        monthNumber: 8,
        cumulativeGrossIncome: 20000,
        cumulativeTaxPaid: 4000,
      },
    });

    expect(result.total).toBeCloseTo(0, 2);
  });
});
