// Expected by AI, not confirmed by a person.
import { calculateApprenticeshipLevy } from "./apprenticeshipLevy";

describe("calculateApprenticeshipLevy (25/26)", () => {
  test("negative annual pay bill has no levy to pay", () => {
    // Rule: "Only employers with a pay bill over £3,000,000 will have a levy to pay."
    expect(
      calculateApprenticeshipLevy({
        taxYear: "2025/26",
        annualPayBill: -500000000,
      })
    ).toBeCloseTo(0, 2);
  });
});
