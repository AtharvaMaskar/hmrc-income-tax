// Expected by AI, not confirmed by a person.
import { calculatePersonalAllowance } from "./personalAllowance";

// Rules:
// "The Personal Allowance goes down by £1 for every £2 of income above the £100,000 limit."
// "The standard employee personal allowance for the 2026 to 2027 tax year is:
//
// - £242 per week
// - £1,048 per month
// - £12,570 per year"
test("calculatePersonalAllowance: Scotland, negative income", () => {
  expect(
    calculatePersonalAllowance({
      country: "Scotland",
      taxableAnnualIncome: -250000000,
    })
  ).toBeCloseTo(12570, 2);
});
