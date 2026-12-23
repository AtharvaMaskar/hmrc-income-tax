// Expected by AI, not confirmed by a person.
import { calculateEmployerNationalInsurance } from "./nationalInsurance";

// Rules:
// "Like employee NI, employer NI is worked out per pay period, so `payFrequency` makes a small difference here too."
// "Upper secondary threshold (under 21) | £967 per week £4,189 per month £50,270 per year"
test("employer NI for Category M, monthly pay, just under the annual upper secondary threshold (25/26)", () => {
  expect(
    calculateEmployerNationalInsurance({
      taxYear: "2025/26",
      grossAnnualIncome: 50269,
      niCategory: "M",
      payFrequency: "monthly",
    })
  ).toBeCloseTo(0.15, 2);
});
