// Expected by AI, not confirmed by a person.
import { calculatePersonalAllowance } from "./personalAllowance";

// Rule: "Above £100,000 the allowance is reduced by £1 for every £2 of income, and a result that isn't a whole number of pounds is rounded up to the next £1"
test("£125,139.999 in 2025/26 → £1", () => {
  const result = calculatePersonalAllowance({
    taxYear: "2025/26",
    taxableAnnualIncome: 125139.999,
  });

  expect(result).toBeCloseTo(1, 2);
});
