// Expected by AI, not confirmed by a person.
import { calculateIncomeTax } from "./incomeTax";

// Rule quoted from the brief:
// "| Higher rate | 40% | £37,701 to £125,140 | £37,701 to £125,140 | £37,701 to £125,140 | £37,701 to £125,140 |"
// "| Higher rate | 40% | £37,701 to £125,140 | £37,701 to £125,140 | £37,701 to £125,140 | £37,701 to £125,140 |"
// "Higher rate | 40% | £37,701 to £125,140"
test("calculateIncomeTax 2023/24 on 150000 with no personal allowance", () => {
  const result = calculateIncomeTax({
    taxYear: "2023/24",
    country: "England/NI/Wales",
    taxableAnnualIncome: 150000,
    personalAllowance: 0,
  });

  expect(result.total).toBeCloseTo(53703, 2);
});
