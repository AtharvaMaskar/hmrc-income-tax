// Expected by AI, not confirmed by a person.
import { calculateEmployeeNationalInsurance } from "./nationalInsurance";

// Quoted rules:
// "| A | 0% | 8% | 2% |"
// "| Primary threshold | £242 per week £1,048 per month £12,570 per year |"
// "Primary threshold | £242 per week £1,048 per month £12,570 per year"
test("no employee NI below the primary threshold (2025/26)", () => {
  expect(
    calculateEmployeeNationalInsurance({
      taxYear: "2025/26",
      grossAnnualIncome: 11908,
    })
  ).toBeCloseTo(0, 2);
});
