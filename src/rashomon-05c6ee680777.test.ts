// Expected by AI, not confirmed by a person.
import { calculateStudentLoanRepayments } from "./studentLoan";

describe("calculateStudentLoanRepayments", () => {
  test("2024/25 Plan 2 at £40,000", () => {
    // Rule: "Employee earnings threshold for student loan plan 2 | £27,295 per year £2,274.58 per month £524.90 per week"
    expect(
      calculateStudentLoanRepayments({
        taxYear: "2024/25",
        grossAnnualIncome: 40000,
        studentLoanPlanNo: 2,
      })
    ).toBeCloseTo(1143.45, 2);
  });
});
