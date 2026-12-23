// Expected by AI, not confirmed by a person.
import { calculateClass3NationalInsurance } from "./nationalInsurance";

test("calculateClass3NationalInsurance for 2024/25", () => {
  // Rule: "| Class 3 rate | £18.40 | £17.75 | £17.45 | £17.45 |"
  expect(calculateClass3NationalInsurance({ taxYear: "2024/25" })).toBeCloseTo(
    907.4,
    2
  );
});
