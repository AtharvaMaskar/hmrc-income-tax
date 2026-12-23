// Expected by AI, not confirmed by a person.
import { calculateEmployerNationalInsurance } from "./nationalInsurance";

test("2025/26 category S, £25,000 paid monthly", () => {
  // Rule: "Freeport upper secondary threshold | £481 per week £2,083 per month £25,000 per year"
  const result = calculateEmployerNationalInsurance({
    taxYear: "2025/26",
    grossAnnualIncome: 25000,
    niCategory: "S",
    payFrequency: "monthly",
  });

  expect(result).toBeCloseTo(0.6, 2);
});
