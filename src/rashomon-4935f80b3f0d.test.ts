// Expected by AI, not confirmed by a person.
import { calculateEmployeeNationalInsurance } from "./nationalInsurance";

// Rules quoted:
// "| A | 0% | 8% | 2% |"
// "A formatter/rounder function is not included as to separate that concern from the raw tax calculations."
// "| A | 0% | 8% | 2% |"
test("employee NI, annual pay frequency, 1p above £50,270", () => {
  const result = calculateEmployeeNationalInsurance({
    grossAnnualIncome: 50270.01,
    payFrequency: "annual",
  });

  expect(result).toBeCloseTo(3016.0002, 2);
});
