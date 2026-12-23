// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

// Rules quoted:
// "| Higher rate | 40% | £37,701 to £125,140 | £37,701 to £125,140 | £37,701 to £125,140 | £37,701 to £125,140 |"
// "The Personal Allowance is the amount of income a person can get before they pay tax."
// "Higher tax rate | 40% | From £37,701 to £125,140"
describe("calculateIncomeTax (24/25) - top of the higher rate band", () => {
  test("125,140.01 income with 0.01 personal allowance", () => {
    const result = calculateIncomeTax({
      taxYear: "2024/25",
      country: "England/NI/Wales",
      taxableAnnualIncome: 125140.01,
      personalAllowance: 0.01,
    });

    expect(result.total).toBeCloseTo(42516, 2);
  });
});
