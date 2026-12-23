// Expected by AI, not confirmed by a person.
import { calculateApprenticeshipLevy } from "./apprenticeshipLevy";

// Rule: "Employers who are not connected to another company or charity will have an annual allowance that reduces the amount of Apprenticeship Levy you have to pay. Apprenticeship Levy is charged at a percentage of your annual pay bill."
// Rule: "Employers who are not connected to another company or charity will have an annual allowance that reduces the amount of Apprenticeship Levy you have to pay."
// Rule: "The levy is 0.5% of the pay bill above the £15,000 annual allowance."
test("calculateApprenticeshipLevy with an annual pay bill of 3000200", () => {
  expect(calculateApprenticeshipLevy({ annualPayBill: 3000200 })).toBeCloseTo(
    1,
    2
  );
});
