// Expected by AI, not confirmed by a person.
import { calculateApprenticeshipLevy } from "./apprenticeshipLevy";

describe("calculateApprenticeshipLevy (rashomon 2f46464ef10c)", () => {
  test("levy on a 500,000,000.005 pay bill in 2026/27", () => {
    // Rules:
    // "Employers who are not connected to another company or charity will have an annual allowance that reduces the amount of Apprenticeship Levy you have to pay. Apprenticeship Levy is charged at a percentage of your annual pay bill."
    // "Employers who are not connected to another company or charity will have an annual allowance that reduces the amount of Apprenticeship Levy you have to pay."
    // "The levy is 0.5% of the pay bill above the £15,000 annual allowance."
    expect(
      calculateApprenticeshipLevy({
        taxYear: "2026/27",
        annualPayBill: 500000000.005,
      })
    ).toBeCloseTo(2485000.000025, 2);
  });
});
