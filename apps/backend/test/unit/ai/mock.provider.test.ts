import { MockCategorizationProvider } from "../../../src/modules/ai/providers/mock.provider";

const candidateCategories = [
  { id: "cat-food", name: "Food" },
  { id: "cat-transport", name: "Transport" },
  { id: "cat-misc", name: "Miscellaneous" },
];

describe("MockCategorizationProvider", () => {
  const provider = new MockCategorizationProvider();

  it("matches known merchant keywords to their category", async () => {
    const result = await provider.categorize({ merchant: "Uber", candidateCategories });
    expect(result.categoryId).toBe("cat-transport");
    expect(result.provider).toBe("mock");
  });

  it("is case-insensitive", async () => {
    const result = await provider.categorize({ merchant: "CHICKEN REPUBLIC", candidateCategories });
    expect(result.categoryId).toBe("cat-food");
  });

  it("falls back to Miscellaneous for unrecognized merchants", async () => {
    const result = await provider.categorize({ merchant: "Some Random Shop", candidateCategories });
    expect(result.categoryId).toBe("cat-misc");
    expect(result.confidence).toBeLessThan(0.5);
  });
});
