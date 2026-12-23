// Expected by AI, not confirmed by a person.
import { calculateEmployeeNationalInsurance } from "./nationalInsurance";

describe("rashomon a928df915ad6", () => {
  test("2023/24 category B, monthly pay, rate basis 2024-01-05", () => {
    // Rule: "| Married women’s reduced rate between primary threshold and upper earnings limit | 1.85% | 1.85% | 1.85% | 3.85% | 5.85% | 5.85% |"
    const result = calculateEmployeeNationalInsurance({
      taxYear: "2023/24",
      grossAnnualIncome: 12584,
      niCategory: "B",
      payFrequency: "monthly",
      rateBasis: {
        date: "2024-01-05",
      },
    });

    expect(result).toBeCloseTo(0.468, 2);
  });
});
