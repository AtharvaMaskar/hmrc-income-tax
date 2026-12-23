import { calculateEmployerNationalInsurance } from "./nationalInsurance";

// Rule: "from April 2025 the secondary threshold is £96 a week (£4,992 a year),
// £417 a month (£5,004 a year) or £5,000 a year."
test("2025/26 blended employer NI on £30,000", () => {
  const result = calculateEmployerNationalInsurance({
    taxYear: "2025/26",
    grossAnnualIncome: 30000,
    rateBasis: "blended",
  });

  expect(result).toBeCloseTo(3751.2, 2);
});
