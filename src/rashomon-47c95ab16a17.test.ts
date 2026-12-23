// Expected by AI, not confirmed by a person.
import { calculateEmployeeNationalInsurance } from "./nationalInsurance";

test("category B weekly employee NI for 2023/24 at the rate on 2024-01-05", () => {
  // Rule: "| Married women’s reduced rate between primary threshold and upper earnings limit | 1.85% | 1.85% | 1.85% | 3.85% | 5.85% | 5.85% |"
  const result = calculateEmployeeNationalInsurance({
    taxYear: "2023/24",
    grossAnnualIncome: 50284,
    niCategory: "B",
    payFrequency: "weekly",
    rateBasis: {
      date: "2024-01-05",
    },
  });

  expect(result).toBeCloseTo(2205.45, 2);
});
