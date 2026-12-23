// Expected by AI, not confirmed by a person.
import { calculateEmployeeNationalInsurance } from "./nationalInsurance";

describe("calculateEmployeeNationalInsurance", () => {
  test("£30,000 with the default pay frequency", () => {
    // Rules quoted from the README:
    // "| Weekly        | £242 a week                 | £12,584             |"
    // "payFrequency?: PayFrequency, // "weekly" (default), "monthly" or "annual", see below"
    expect(
      calculateEmployeeNationalInsurance({ grossAnnualIncome: 30000 })
    ).toBeCloseTo(1393.28, 2);
  });
});
