// Expected by AI, not confirmed by a person.
import { calculateApprenticeshipLevy } from "./apprenticeshipLevy";

describe("calculateApprenticeshipLevy", () => {
  test("pay bill just under £3,000,000 has no levy", () => {
    // Rule: "Only employers with a pay bill over £3,000,000 will have a levy to pay."
    expect(
      calculateApprenticeshipLevy({
        taxYear: "2024/25",
        annualPayBill: 2999999.999,
      })
    ).toBeCloseTo(0, 2);
  });
});
