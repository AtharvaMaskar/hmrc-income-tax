// Expected by AI, not confirmed by a person.
import { calculateClass2NationalInsurance } from "./nationalInsurance";

test("calculateClass2NationalInsurance returns 0 for 2024/25", () => {
  // Rule: "so this returns `0` for 2024/25 and later"
  const result = calculateClass2NationalInsurance({ taxYear: "2024/25" });

  expect(result).toBeCloseTo(0, 2);
});
