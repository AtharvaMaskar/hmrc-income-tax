// Expected by AI, not confirmed by a person.
import { calculateClass4NationalInsurance } from "./nationalInsurance";

describe("calculateClass4NationalInsurance (rashomon f7f0acaf8990)", () => {
  test("negative profit in 2023/24 returns 0", () => {
    // Rule: "Self-employed people pay Class 4 National Insurance on profits above the Lower Profits Limit"
    expect(
      calculateClass4NationalInsurance({
        taxYear: "2023/24",
        grossAnnualProfit: -50270,
      })
    ).toBeCloseTo(0, 2);
  });
});
