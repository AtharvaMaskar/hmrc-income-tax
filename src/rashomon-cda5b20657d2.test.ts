// Expected by AI, not confirmed by a person.
import { calculateEmployerNationalInsurance } from "./nationalInsurance";

describe("calculateEmployerNationalInsurance — Category Z (24/25, annual)", () => {
  test("Scotland, £50,284, blended rate basis", () => {
    // Rule: "| Z (under 21 — deferment) | 0% | 0% | 0% | 13.8% |"
    const result = calculateEmployerNationalInsurance({
      taxYear: "2024/25",
      country: "Scotland",
      grossAnnualIncome: 50284,
      niCategory: "Z",
      payFrequency: "annual",
      rateBasis: "blended",
    });

    expect(result).toBeCloseTo(1.932, 2);
  });
});
