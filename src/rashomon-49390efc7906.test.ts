// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

test("Scottish tax applies to income above a reduced personal allowance", () => {
  // Rule: "| Starter tax rate | 19% | Up to £2,827 |"
  const result = calculateIncomeTax({
    taxYear: "2025/26",
    country: "Scotland",
    taxableAnnualIncome: 12570,
    personalAllowance: 6285,
  });

  expect(result.total).toBeCloseTo(1228.73, 2);
});
