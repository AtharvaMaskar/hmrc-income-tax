import { calculateStudentLoanRepayments } from "./studentLoan";

// Rule: "Employee earnings threshold for student loan plan 2 | £28,470 per year"
// "| Employee earnings threshold for student loan plan 2 | £28,470 per year £2,372.50 per month £547.50 per week |"
test("2025/26 Plan 2 repays nothing on £26,065", () => {
  expect(
    calculateStudentLoanRepayments({
      taxYear: "2025/26",
      grossAnnualIncome: 26_065,
      studentLoanPlanNo: 2,
    })
  ).toBeCloseTo(0, 2);
});
