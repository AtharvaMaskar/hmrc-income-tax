// Expected by AI, not confirmed by a person.
import { calculateEmployeeNationalInsurance } from "./nationalInsurance";

// Rules quoted:
// "| Married women’s reduced rate between primary threshold and upper earnings limit | 1.85% | 1.85% | 1.85% | 3.85% | 5.85% | 5.85% |"
// "// 2741.60 (default: 10% all year)"
// "Married women’s reduced rate between primary threshold and upper earnings limit | 1.85% | 1.85% | 1.85% | 3.85% | 5.85% | 5.85%"
test("calculateEmployeeNationalInsurance: 2023/24, category B, £60,000", () => {
  expect(
    calculateEmployeeNationalInsurance({
      taxYear: "2023/24",
      niCategory: "B",
      grossAnnualIncome: 60000,
    })
  ).toBeCloseTo(1645.77, 2);
});
