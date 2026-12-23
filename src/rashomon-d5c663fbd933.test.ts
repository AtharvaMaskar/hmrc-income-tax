// Expected by AI, not confirmed by a person.
import { calculateEmployeeNationalInsurance } from "./nationalInsurance";

test("2023/24 blended, category B, £60,000", () => {
  // Rule: "`\"blended\"`: HMRC's whole-year rates (as published for company directors). These give the correct annual total for pay spread evenly across the year, e.g. 11.5% for 2023/24 (39 weeks at 12% and 13 weeks at 10%)."
  expect(
    calculateEmployeeNationalInsurance({
      grossAnnualIncome: 60000,
      taxYear: "2023/24",
      niCategory: "B",
      rateBasis: "blended",
    })
  ).toBeCloseTo(2211.27, 2);
});
