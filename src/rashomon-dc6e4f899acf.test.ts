import { calculatePersonalAllowance } from "./personalAllowance";

describe("calculatePersonalAllowance", () => {
  // Rule: "£12,570 per year"
  test("negative taxable income gets the full personal allowance", () => {
    expect(
      calculatePersonalAllowance({
        taxYear: "2025/26",
        taxableAnnualIncome: -50000,
      })
    ).toBeCloseTo(12570, 2);
  });
});
