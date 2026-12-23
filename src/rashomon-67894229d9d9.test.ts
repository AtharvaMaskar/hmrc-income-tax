import { calculatePersonalAllowance } from "./personalAllowance";

// Rules:
// "The Personal Allowance goes down by £1 for every £2 of income above the £100,000 limit."
// "The standard employee personal allowance for the 2024 to 2025 tax year is:
//
// - £242 per week
// - £1,048 per month
// - £12,570 per year"
// "£12,570 per year"
test("calculatePersonalAllowance: Scotland 2024/25, income -25000.5", () => {
  const result = calculatePersonalAllowance({
    taxableAnnualIncome: -25000.5,
    taxYear: "2024/25",
    country: "Scotland",
  });

  expect(result).toBeCloseTo(12570, 2);
});
