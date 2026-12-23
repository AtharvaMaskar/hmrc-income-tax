import { calculatePersonalAllowance } from "./personalAllowance";

// Rule (quoted): "Above £100,000 the allowance is reduced by £1 for every £2 of income, and a
// result that isn't a whole number of pounds is rounded up to the next £1"
test("calculatePersonalAllowance for £125,139.99", () => {
  expect(
    calculatePersonalAllowance({ taxableAnnualIncome: 125139.99 })
  ).toBeCloseTo(1, 2);
});
