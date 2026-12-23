import { calculatePersonalAllowance } from "./personalAllowance";

test("calculatePersonalAllowance: 2024/25 Scotland, £100,001.999999", () => {
  // Rule: "Above £100,000 the allowance is reduced by £1 for every £2 of income, and a result that isn't a whole number of pounds is rounded up to the next £1"
  const result = calculatePersonalAllowance({
    taxYear: "2024/25",
    country: "Scotland",
    taxableAnnualIncome: 100001.999999,
  });

  expect(result).toBeCloseTo(12570, 2);
});
