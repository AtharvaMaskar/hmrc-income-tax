// Expected by AI, not confirmed by a person.
import { calculateEmployeeNationalInsurance } from "./nationalInsurance";

// Rules:
// "| A | 0% | 8% | 2% |"
// "payFrequency?: PayFrequency, // "weekly" (default), "monthly" or "annual", see below"
// "NI is charged separately on each payslip, using thresholds for that pay period."
test("calculateEmployeeNationalInsurance on 50,284 gross annual income", () => {
  expect(
    calculateEmployeeNationalInsurance({ grossAnnualIncome: 50284 })
  ).toBeCloseTo(3016, 2);
});
