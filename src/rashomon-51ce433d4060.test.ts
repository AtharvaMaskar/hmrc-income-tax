// Expected by AI, not confirmed by a person.
import { calculateEmployerNationalInsurance } from "./nationalInsurance";

describe("calculateEmployerNationalInsurance — Category M (25/26)", () => {
  test("£30,000 (below UEL) — employer pays 0", () => {
    // Rule: "categories `H`, `M`, `V`, and `Z` attract 0% employer NI up to the
    // upper earnings limit (£50,270/year)"
    // Rule: "| M (under 21) | 0% | 0% | 0% | 15% |"
    expect(
      calculateEmployerNationalInsurance({
        taxYear: "2025/26",
        grossAnnualIncome: 30000,
        niCategory: "M",
      })
    ).toBeCloseTo(0, 2);
  });
});
