// Expected by AI, not confirmed by a person.
import { calculateStudentLoanRepayments } from "./studentLoan";

// Quoted rules:
// "Employee earnings threshold for postgraduate loan | £21,000 per year"
// "If your employees’ earnings are above the earnings threshold, record their student loan and postgraduate loan deductions in your payroll software."
// "Employee earnings threshold for postgraduate loan | £21,000 per year"
test("2025/26 postgrad loan: nothing is repaid on £21,000", () => {
  expect(
    calculateStudentLoanRepayments({
      taxYear: "2025/26",
      grossAnnualIncome: 21000,
      studentLoanPlanNo: "postgrad",
    })
  ).toBeCloseTo(0, 2);
});
