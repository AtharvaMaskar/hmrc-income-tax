// Expected by AI, not confirmed by a person.
import { calculateEmployerNationalInsurance } from "./nationalInsurance";

describe("calculateEmployerNationalInsurance (rashomon-9899d3969ffb)", () => {
  test("2023/24, £5,001, rateBasis date 2023-04-06", () => {
    // Rule: "| Secondary Threshold (ST) Employers start paying National Insurance | £96 | £96 | £175 | £175 | £175 |"
    expect(
      calculateEmployerNationalInsurance({
        taxYear: "2023/24",
        grossAnnualIncome: 5001,
        rateBasis: {
          date: "2023-04-06",
        },
      })
    ).toBeCloseTo(0, 2);
  });
});
