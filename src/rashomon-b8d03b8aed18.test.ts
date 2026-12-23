// Expected by AI, not confirmed by a person.
import { calculateEmployerNationalInsurance } from "./nationalInsurance";

describe("calculateEmployerNationalInsurance — Category Z just above the UEL (23/24)", () => {
  test("charges employer NI only on pay above the upper earnings limit", () => {
    // Rule: "categories `H`, `M`, `V`, and `Z` attract 0% employer NI up to the upper earnings limit (£50,270/year)"
    const result = calculateEmployerNationalInsurance({
      taxYear: "2023/24",
      grossAnnualIncome: 50270.01,
      niCategory: "Z",
      payFrequency: "annual",
      rateBasis: {
        date: "2024-01-06",
      },
    });

    expect(result).toBeCloseTo(0.00138, 2);
  });
});
