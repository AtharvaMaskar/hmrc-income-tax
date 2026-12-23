// Expected by AI, not confirmed by a person.
import { calculateStudentLoanRepayments } from "./studentLoan";

describe("calculateStudentLoanRepayments", () => {
  test("2025/26 Plan 2 at £25,000 repays nothing", () => {
    // Rule: "Employee earnings threshold for student loan plan 2 | £28,470 per year"
    expect(
      calculateStudentLoanRepayments({
        taxYear: "2025/26",
        grossAnnualIncome: 25000,
        studentLoanPlanNo: 2,
      })
    ).toBeCloseTo(0, 2);
  });
});
