// Expected by AI, not confirmed by a person.
import { calculateClass4NationalInsurance } from "./nationalInsurance";

// Rules:
// "| Rate between Lower Profits Limit to the Upper Profits Limit | 6% | 6% | 6% | 9% |"
// "Self-employed people pay Class 4 National Insurance on profits above the Lower Profits Limit"
describe("calculateClass4NationalInsurance (23/24)", () => {
  test("£12,571 (£1 above lower profits limit)", () => {
    const result = calculateClass4NationalInsurance({
      taxYear: "2023/24",
      grossAnnualProfit: 12571,
    });

    expect(result).toBeCloseTo(0.09, 2);
  });
});
