// Expected by AI, not confirmed by a person.
import { calculateApprenticeshipLevy } from "./apprenticeshipLevy";

// Rule: "Only employers with a pay bill over £3,000,000 will have a levy to pay."
test("no Apprenticeship Levy on a pay bill of exactly £3,000,000", () => {
  expect(calculateApprenticeshipLevy({ annualPayBill: 3_000_000 })).toBeCloseTo(
    0,
    2
  );
});
