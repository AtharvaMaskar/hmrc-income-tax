// Expected by AI, not confirmed by a person.
import { calculateClass2NationalInsurance } from "./nationalInsurance";

describe("calculateClass2NationalInsurance", () => {
  test("2023/24 — profit of £12,570.004 returns the annual flat-rate amount", () => {
    // Rule: "For 2022/23 and 2023/24, it returns the annual flat-rate amount only for profits above the lower profits limit (£11,908 for 2022/23, £12,570 for 2023/24)."
    const result = calculateClass2NationalInsurance({
      taxYear: "2023/24",
      grossAnnualProfit: 12570.004,
    });

    expect(result).toBeCloseTo(179.4, 2);
  });
});
