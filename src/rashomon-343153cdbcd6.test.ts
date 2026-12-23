// Expected by AI, not confirmed by a person.
import { calculateEmployeeNationalInsurance } from "./nationalInsurance";

// Rules:
// "NI is charged separately on each payslip, using thresholds for that pay period."
// "A formatter/rounder function is not included as to separate that concern from the raw tax calculations."
test("monthly employee NI just above the primary threshold is not rounded", () => {
  expect(
    calculateEmployeeNationalInsurance({
      grossAnnualIncome: 12576.01,
      payFrequency: "monthly",
    })
  ).toBeCloseTo(0.0008, 2);
});
