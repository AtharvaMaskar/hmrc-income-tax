// Expected by AI, not confirmed by a person.
import { calculateClass4NationalInsurance } from "./nationalInsurance";

// Rules:
// "| Rate between Lower Profits Limit to the Upper Profits Limit | 6% | 6% | 6% | 9% |"
// "| Rate above Upper Profits Limit | 2% | 2% | 2% | 2% |"
// "Self-employed people pay a lower rate of Class 4 National Insurance on profits above the Upper Profits Limit"
test("calculateClass4NationalInsurance just above the Upper Profits Limit", () => {
  expect(
    calculateClass4NationalInsurance({ grossAnnualProfit: 50271 })
  ).toBeCloseTo(2262.02, 2);
});
