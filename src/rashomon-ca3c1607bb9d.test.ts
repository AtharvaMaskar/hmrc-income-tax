// Expected by AI, not confirmed by a person.
import { calculateClass2NationalInsurance } from "./nationalInsurance";

// Rule: "From 2024/25 onwards, Class 2 is treated as automatically paid for those
// with profits above the small profits threshold — so this returns `0` for 2024/25
// and later."
test("calculateClass2NationalInsurance returns 0 for 2025/26", () => {
  expect(calculateClass2NationalInsurance({ taxYear: "2025/26" })).toBeCloseTo(
    0,
    2
  );
});
