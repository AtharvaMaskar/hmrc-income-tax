// Expected by AI, not confirmed by a person.
import { calculateClass4NationalInsurance } from "./nationalInsurance";

// Rules quoted:
// "Self-employed people pay Class 4 National Insurance on profits above the Lower Profits Limit"
// "| Rate between Lower Profits Limit to the Upper Profits Limit | 6% | 6% | 6% | 9% |"
// "Rate between Lower Profits Limit to the Upper Profits Limit | 6% | 6% | 6% | 9% |"
describe("calculateClass4NationalInsurance", () => {
  test("2025/26 profit of £12,570.005, just above the Lower Profits Limit", () => {
    const result = calculateClass4NationalInsurance({
      taxYear: "2025/26",
      grossAnnualProfit: 12570.005,
    });

    expect(result).toBeCloseTo(0.0003, 2);
  });
});
