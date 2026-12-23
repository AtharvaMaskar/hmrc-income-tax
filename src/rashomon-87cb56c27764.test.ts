// Expected by AI, not confirmed by a person.
import { calculatePersonalAllowance } from "./personalAllowance";

// Rule: "Above £100,000 the allowance is reduced by £1 for every £2 of income, and a result
// that isn't a whole number of pounds is rounded up to the next £1"
test("calculatePersonalAllowance: 2026/27, income £100,002.000001", () => {
  expect(
    calculatePersonalAllowance({
      taxYear: "2026/27",
      taxableAnnualIncome: 100002.000001,
    })
  ).toBeCloseTo(12569, 2);
});
