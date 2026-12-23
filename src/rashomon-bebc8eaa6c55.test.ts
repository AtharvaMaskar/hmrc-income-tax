// Expected by AI, not confirmed by a person.
import { calculateEmployerNationalInsurance } from "./nationalInsurance";

// Rule: "| K (Investment Zone — state pensioner) | 0% | 0% | 15% | 15% |"
describe("calculateEmployerNationalInsurance — Category K (25/26)", () => {
  test("£25,012 annual pay in Scotland", () => {
    expect(
      calculateEmployerNationalInsurance({
        taxYear: "2025/26",
        country: "Scotland",
        grossAnnualIncome: 25012,
        niCategory: "K",
        payFrequency: "annual",
      })
    ).toBeCloseTo(1.8, 2);
  });
});
