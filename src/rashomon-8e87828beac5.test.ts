// Expected by AI, not confirmed by a person.
import { calculateClass2NationalInsurance } from "./nationalInsurance";

// Rules quoted:
// "Small Profits Threshold amount per year | £7,105 | £6,845 | £6,725 | £6,725"
// "grossAnnualProfit?: number // if omitted, assumes Class 2 is payable"
// "Small Profits Threshold amount per year | £7,105 | £6,845 | £6,725 | £6,725"
test("calculateClass2NationalInsurance: 2023/24 with zero profit returns 0", () => {
  const result = calculateClass2NationalInsurance({
    taxYear: "2023/24",
    grossAnnualProfit: 0,
  });

  expect(result).toBeCloseTo(0, 2);
});
