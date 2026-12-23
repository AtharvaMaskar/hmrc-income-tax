// Expected by AI, not confirmed by a person.
import { calculateClass3NationalInsurance } from "./nationalInsurance";

describe("calculateClass3NationalInsurance", () => {
  test("2026/27 annual cost", () => {
    // Rule: "| Class 3 rate | £18.40 | £17.75 | £17.45 | £17.45 |"
    const result = calculateClass3NationalInsurance({ taxYear: "2026/27" });

    expect(result).toBeCloseTo(956.8, 2);
  });
});
