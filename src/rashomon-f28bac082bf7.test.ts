// Expected by AI, not confirmed by a person.
import { calculatePersonalAllowance } from "./personalAllowance";

// Rule, as quoted:
// "| Personal Allowance | £12,570 | £12,570 | £12,570 | £12,570 |"
// "The standard employee personal allowance for the 2025 to 2026 tax year is:
//
// - £242 per week
// - £1,048 per month
// - £12,570 per year"
// "£12,570 per year"
test("calculatePersonalAllowance gives the standard allowance for 0.005 income in 2025/26", () => {
  const result = calculatePersonalAllowance({
    taxYear: "2025/26",
    taxableAnnualIncome: 0.005,
  });

  expect(result).toBeCloseTo(12570, 2);
});
