import { calculateEmployerNationalInsurance } from "./nationalInsurance";

// Rule: "from April 2025 the secondary threshold is £96 a week (£4,992 a year),
// £417 a month (£5,004 a year) or £5,000 a year."
test("calculateEmployerNationalInsurance (25/26) on £5,000", () => {
  expect(
    calculateEmployerNationalInsurance({
      taxYear: "2025/26",
      grossAnnualIncome: 5000,
    })
  ).toBeCloseTo(1.2, 2);
});
