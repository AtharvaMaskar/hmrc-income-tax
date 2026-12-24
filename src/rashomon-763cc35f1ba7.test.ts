// Expected by AI, not confirmed by a person.
import { calculateEmployeeNationalInsurance } from "./nationalInsurance";

test("2023/24 category J pays the deferment rate above the primary threshold", () => {
  // Rule: "Rate for employees deferring National Insurance | 2% | 2% | 2% | 2% | 2% | 2% |"
  expect(
    calculateEmployeeNationalInsurance({
      taxYear: "2023/24",
      grossAnnualIncome: 60_000,
      niCategory: "J",
      payFrequency: "monthly",
      rateBasis: { date: "2024-01-05" },
    })
  ).toBeCloseTo(948.48, 2);
});
