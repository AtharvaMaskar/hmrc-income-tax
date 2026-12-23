// Expected by AI, not confirmed by a person.
import { calculateApprenticeshipLevy } from "./apprenticeshipLevy";

describe("calculateApprenticeshipLevy (25/26)", () => {
  test("pay bill just over £3,000,000", () => {
    // Rule: "The levy is 0.5% of the pay bill above the £15,000 annual allowance.
    // Only employers with a pay bill over £3,000,000 will have a levy to pay."
    // Rule: "Employers who are not connected to another company or charity will
    // have an annual allowance that reduces the amount of Apprenticeship Levy
    // you have to pay."
    expect(
      calculateApprenticeshipLevy({
        taxYear: "2025/26",
        annualPayBill: 3000000.01,
      })
    ).toBeCloseTo(0.00005, 2);
  });
});
