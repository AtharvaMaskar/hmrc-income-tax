// Expected by AI, not confirmed by a person.
import { calculateApprenticeshipLevy } from "./apprenticeshipLevy";

describe("calculateApprenticeshipLevy", () => {
  test("a zero pay bill has no levy to pay", () => {
    // Rule: "Only employers with a pay bill over £3,000,000 will have a levy to pay."
    const result = calculateApprenticeshipLevy({
      taxYear: "2024/25",
      annualPayBill: 0,
    });

    expect(result).toBeCloseTo(0, 2);
  });
});
