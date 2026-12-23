// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

// Quoted rules:
// | Basic tax rate | 20% | Up to £37,700 |
// | Higher tax rate | 40% | From £37,701 to £125,140 |
//
// | Basic rate | 20% | Up to £37,700 | Up to £37,700 |
//
// | Basic tax rate | 20% | Up to £37,700 |
test("calculateIncomeTax total just above the basic rate band (2025/26)", () => {
  const result = calculateIncomeTax({
    taxYear: "2025/26",
    country: "England/NI/Wales",
    taxableAnnualIncome: 50270.01,
    personalAllowance: 12570,
  });

  expect(result.total).toBeCloseTo(7540.004, 2);
});
