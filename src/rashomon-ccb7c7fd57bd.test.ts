// Expected by AI, not confirmed by a person.
import { calculateEmployeeNationalInsurance } from "./nationalInsurance";

test("monthly-paid employee NI on £50,270 in 2025/26", () => {
  // Rules:
  // "| Upper earnings limit | £967 per week £4,189 per month £50,270 per year |"
  // "| Upper earnings limit | £967 per week £4,189 per month £50,270 per year |"
  // "Primary threshold | £242 per week £1,048 per month £12,570 per year"
  const result = calculateEmployeeNationalInsurance({
    grossAnnualIncome: 50270,
    taxYear: "2025/26",
    payFrequency: "monthly",
  });

  expect(result).toBeCloseTo(3015.4, 2);
});
