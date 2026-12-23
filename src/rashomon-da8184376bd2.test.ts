// Expected by AI, not confirmed by a person.
import { calculateCorporationTax } from "./corporationTax";

// "If your company made a profit of £50,000 or less, you’ll pay the ‘small profits rate’, which is 19%."
test("calculateCorporationTax applies the small profits rate to 0.99 profit (2025/26)", () => {
  expect(
    calculateCorporationTax({
      taxYear: "2025/26",
      profits: 0.99,
    })
  ).toBeCloseTo(0.1881, 2);
});
