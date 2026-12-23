// Expected by AI, not confirmed by a person.
import { calculateClass2NationalInsurance } from "./nationalInsurance";

describe("calculateClass2NationalInsurance", () => {
  test("2023/24 — profit £6,844 returns 0", () => {
    // "Profits between the small profits threshold and the lower profits limit are treated as paid, so this returns `0`."
    // "For 2022/23 and 2023/24, it returns the annual flat-rate amount only for profits above the lower profits limit (£11,908 for 2022/23, £12,570 for 2023/24)."
    expect(
      calculateClass2NationalInsurance({
        taxYear: "2023/24",
        grossAnnualProfit: 6844,
      })
    ).toBeCloseTo(0, 2);
  });
});
