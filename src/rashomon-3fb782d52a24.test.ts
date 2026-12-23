// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

// Rule:
// | Starter tax rate | 19% | Up to £2,306 |
// | Basic tax rate | 20% | From £2,307 to £13,991 |
test("Scotland 2024/25: £12,570 with no personal allowance is taxed", () => {
  const result = calculateIncomeTax({
    taxYear: "2024/25",
    country: "Scotland",
    taxableAnnualIncome: 12570,
    personalAllowance: 0,
  });

  expect(result.total).toBeCloseTo(2490.94, 2);
});
