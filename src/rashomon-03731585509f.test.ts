// Expected by AI, not confirmed by a person.
import { calculateEmployerNationalInsurance } from "./nationalInsurance";

test("employer NI is zero at £9,100 in 2023/24", () => {
  // Rule: "| Secondary Threshold (ST) Employers start paying National Insurance | £96 | £96 | £175 | £175 | £175 |"
  const result = calculateEmployerNationalInsurance({
    taxYear: "2023/24",
    grossAnnualIncome: 9100,
    rateBasis: {
      date: "2023-04-06",
    },
  });

  expect(result).toBeCloseTo(0, 2);
});
