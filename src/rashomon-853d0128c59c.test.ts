// Expected by AI, not confirmed by a person.
import { calculateEmployerNationalInsurance } from "./nationalInsurance";

describe("calculateEmployerNationalInsurance — Category H, negative income", () => {
  it("returns 0", () => {
    // Rule: "categories `H`, `M`, `V`, and `Z` attract 0% employer NI up to the upper earnings limit (£50,270/year)"
    const result = calculateEmployerNationalInsurance({
      taxYear: "2026/27",
      grossAnnualIncome: -1000000000,
      niCategory: "H",
      payFrequency: "monthly",
      rateBasis: "blended",
    });

    expect(result).toBeCloseTo(0, 2);
  });
});
