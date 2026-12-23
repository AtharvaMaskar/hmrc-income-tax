// Expected by AI, not confirmed by a person.
import { calculateEmployerNationalInsurance } from "./nationalInsurance";

// Rule: "| Investment Zone upper secondary threshold | £481 per week £2,083 per month £25,000 per year |"
// Rule: "£481 per week £2,083 per month £25,000 per year"
test("employer NI, Category E, £25,012 paid monthly (2025/26)", () => {
  const result = calculateEmployerNationalInsurance({
    taxYear: "2025/26",
    grossAnnualIncome: 25012,
    niCategory: "E",
    payFrequency: "monthly",
    rateBasis: "blended",
  });

  expect(result).toBeCloseTo(2.4, 2);
});
