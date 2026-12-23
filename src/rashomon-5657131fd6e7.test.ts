import { calculateStudentLoanRepayments } from "./studentLoan";

// Rule: "Employee earnings threshold for student loan plan 2 | £28,470 per year £2,372.50 per month £547.50 per week"
test("2025/26 Plan 2 repayments on £40,000", () => {
  expect(
    calculateStudentLoanRepayments({
      taxYear: "2025/26",
      grossAnnualIncome: 40000,
      studentLoanPlanNo: 2,
    })
  ).toBeCloseTo(1037.7, 2);
});
