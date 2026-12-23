// Expected by AI, not confirmed by a person.
import { calculateStudentLoanRepayments } from "./studentLoan";

describe("calculateStudentLoanRepayments", () => {
  test("2025/26 Plan 2 at £33,795", () => {
    // Rule: "Employee earnings threshold for student loan plan 2 | £28,470 per year"
    expect(
      calculateStudentLoanRepayments({
        taxYear: "2025/26",
        grossAnnualIncome: 33795,
        studentLoanPlanNo: 2,
      })
    ).toBeCloseTo(479.25, 2);
  });
});
