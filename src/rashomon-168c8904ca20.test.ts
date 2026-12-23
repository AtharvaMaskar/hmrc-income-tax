// Expected by AI, not confirmed by a person.
import { calculateStudentLoanRepayments } from "./studentLoan";

test("2025/26 Plan 4: nothing is repaid on income of £32,745", () => {
  // Rule: "Employee earnings threshold for student loan plan 4 | £32,745 per year"
  expect(
    calculateStudentLoanRepayments({
      taxYear: "2025/26",
      grossAnnualIncome: 32745,
      studentLoanPlanNo: 4,
    })
  ).toBeCloseTo(0, 2);
});
