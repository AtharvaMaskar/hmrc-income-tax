// Expected by AI, not confirmed by a person.
import { calculateClass4NationalInsurance } from "./nationalInsurance";

// Rule: "| Rate between Lower Profits Limit to the Upper Profits Limit | 6% | 6% | 6% | 9% |"
test("calculateClass4NationalInsurance 2024/25 with £50,270 profit", () => {
  expect(
    calculateClass4NationalInsurance({
      taxYear: "2024/25",
      grossAnnualProfit: 50270,
    })
  ).toBeCloseTo(2262, 2);
});
