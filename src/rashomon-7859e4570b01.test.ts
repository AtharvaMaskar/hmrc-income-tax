// Expected by AI, not confirmed by a person.
import { calculateStudentLoanRepayments } from "./studentLoan";

// Rules:
// "If your employees’ earnings are above the earnings threshold, record their student loan and postgraduate loan deductions in your payroll software."
// "If your employees’ earnings are above the earnings threshold, record their student loan and postgraduate loan deductions in your payroll software."
// "Employee earnings threshold for student loan plan 2 | £28,470 per year"
test("2025/26 Plan 2 with negative income repays nothing", () => {
  expect(
    calculateStudentLoanRepayments({
      taxYear: "2025/26",
      grossAnnualIncome: -250000000,
      studentLoanPlanNo: 2,
    })
  ).toBeCloseTo(0, 2);
});
