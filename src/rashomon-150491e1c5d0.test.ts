// Expected by AI, not confirmed by a person.
import { calculateClass3NationalInsurance } from "./nationalInsurance";

test("calculateClass3NationalInsurance with no tax year", () => {
  // Rule: "| Class 3 rate | £18.40 | £17.75 | £17.45 | £17.45 |"
  expect(calculateClass3NationalInsurance({})).toBeCloseTo(956.8, 2);
});
