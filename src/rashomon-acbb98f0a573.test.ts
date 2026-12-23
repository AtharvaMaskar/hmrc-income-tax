// Expected by AI, not confirmed by a person.
import { calculateEmployerNationalInsurance } from "./nationalInsurance";

describe("calculateEmployerNationalInsurance: Category F freeport threshold", () => {
  test("£25,006 weekly-paid in 2025/26 (Scotland)", () => {
    // Rule: "| Freeport upper secondary threshold | £481 per week £2,083 per month £25,000 per year |"
    const result = calculateEmployerNationalInsurance({
      taxYear: "2025/26",
      country: "Scotland",
      grossAnnualIncome: 25006,
      niCategory: "F",
      payFrequency: "weekly",
    });

    expect(result).toBeCloseTo(0, 2);
  });
});
