// Expected by AI, not confirmed by a person.
import { calculateClass2NationalInsurance } from "./nationalInsurance";

describe("calculateClass2NationalInsurance", () => {
  test("default tax year, profit of £12,570.01 returns 0", () => {
    // Rule: "From 2024/25 onwards, Class 2 is treated as automatically paid for
    // those with profits above the small profits threshold — so this returns `0`
    // for 2024/25 and later."
    expect(
      calculateClass2NationalInsurance({ grossAnnualProfit: 12570.01 })
    ).toBeCloseTo(0, 2);
  });
});
