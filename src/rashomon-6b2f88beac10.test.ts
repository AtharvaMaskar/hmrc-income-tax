// Expected by AI, not confirmed by a person.
import { calculateClass4NationalInsurance } from "./nationalInsurance";

test("calculateClass4NationalInsurance with a very large profit is not rounded", () => {
  // Rules:
  // "| Rate above Upper Profits Limit | 2% | 2% | 2% | 2% |"
  // "A formatter/rounder function is not included as to separate that concern from the raw tax calculations."
  expect(
    calculateClass4NationalInsurance({
      grossAnnualProfit: 500000000.005,
    })
  ).toBeCloseTo(10001256.6001, 2);
});
