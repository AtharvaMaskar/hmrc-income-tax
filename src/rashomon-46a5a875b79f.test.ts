// Expected by AI, not confirmed by a person.
import { calculateStudentLoanRepayments } from "./studentLoan";

// Rule: "Employee earnings threshold for student loan plan 2 | £28,470 per year"
test("2025/26 Plan 2 income of £25,376 is below the threshold, so nothing is repaid", () => {
  expect(
    calculateStudentLoanRepayments({
      taxYear: "2025/26",
      grossAnnualIncome: 25376,
      studentLoanPlanNo: 2,
    })
  ).toBeCloseTo(0, 2);
});
