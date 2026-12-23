// Expected by AI, not confirmed by a person.
import { calculateClass2NationalInsurance } from "./nationalInsurance";

describe("calculateClass2NationalInsurance", () => {
  test("empty input returns 0", () => {
    // Rule: "so this returns `0` for 2024/25 and later"
    expect(calculateClass2NationalInsurance({})).toBeCloseTo(0, 2);
  });
});
