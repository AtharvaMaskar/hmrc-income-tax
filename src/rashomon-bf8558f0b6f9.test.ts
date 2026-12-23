// Expected by AI, not confirmed by a person.
import { calculateStudentLoanRepayments } from "./studentLoan";

// Rule:
// "| Employee earnings threshold for postgraduate loan | £21,000 per year £1,750 per month £403.84 per week |
//  | Postgraduate loan deductions | 6% |"
// "Employee earnings threshold for postgraduate loan | £21,000 per year"
test("2025/26 Scotland postgrad loan repayment on £500,000,000", () => {
  expect(
    calculateStudentLoanRepayments({
      taxYear: "2025/26",
      country: "Scotland",
      grossAnnualIncome: 500_000_000,
      studentLoanPlanNo: "postgrad",
    })
  ).toBeCloseTo(29998740, 2);
});
