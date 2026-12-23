// Expected by AI, not confirmed by a person.
import { calculateStudentLoanRepayments } from "./studentLoan";

describe("calculateStudentLoanRepayments", () => {
  test("plan 1 income just over the 2025/26 threshold", () => {
    // Rule: "Employee earnings threshold for student loan plan 1 | £26,065 per year"
    // Rule: "£26,065 per year £2,172.08 per month £501.25 per week"
    const result = calculateStudentLoanRepayments({
      taxYear: "2025/26",
      grossAnnualIncome: 26065.004,
      studentLoanPlanNo: 1,
    });

    expect(result).toBeCloseTo(0.00036, 2);
  });
});
