// Expected by AI, not confirmed by a person.
import { calculateEmployerNationalInsurance } from "./nationalInsurance";

test("calculateEmployerNationalInsurance: 2023/24, category B, monthly, just above the Secondary Threshold", () => {
  // Rules quoted:
  // "Rate above the Secondary Threshold | 15% | 15% | 13.8% | 13.8% | 13.8%"
  // "| Secondary Threshold (ST) Employers start paying National Insurance | £417 | £417 | £758 | £758 | £758 |"
  // "Secondary Threshold (ST) Employers start paying National Insurance | £417 | £417 | £758 | £758 | £758"
  const result = calculateEmployerNationalInsurance({
    taxYear: "2023/24",
    grossAnnualIncome: 9096.012,
    niCategory: "B",
    payFrequency: "monthly",
    rateBasis: {
      date: "2024-01-06",
    },
  });

  expect(result).toBeCloseTo(0.001656, 2);
});
