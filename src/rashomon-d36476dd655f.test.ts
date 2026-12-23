// Expected by AI, not confirmed by a person.
import { calculateEmployerNationalInsurance } from "./nationalInsurance";

describe("calculateEmployerNationalInsurance (25/26), default payFrequency", () => {
  test("£5,003 is charged above the weekly secondary threshold", () => {
    // Rules (README.md):
    // "from April 2025 the secondary threshold is £96 a week (£4,992 a year), £417 a month (£5,004 a year) or £5,000 a year."
    // "payFrequency?: PayFrequency, // "weekly" (default), "monthly" or "annual", see calculateEmployeeNationalInsurance"
    // "from April 2025 the secondary threshold is £96 a week (£4,992 a year)"
    expect(
      calculateEmployerNationalInsurance({
        taxYear: "2025/26",
        grossAnnualIncome: 5003,
      })
    ).toBeCloseTo(1.65, 2);
  });
});
