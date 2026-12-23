// Expected by AI, not confirmed by a person.
import { calculateEmployerNationalInsurance } from "./nationalInsurance";

// Rule: "from April 2025 the secondary threshold is £96 a week (£4,992 a year), £417 a month (£5,004 a year) or £5,000 a year."
test("calculateEmployerNationalInsurance 2025/26 on £9,101", () => {
  expect(
    calculateEmployerNationalInsurance({
      taxYear: "2025/26",
      grossAnnualIncome: 9101,
    })
  ).toBeCloseTo(616.35, 2);
});
